from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
from PIL import Image
import io
import os
import numpy as np
import pandas as pd
import xgboost as xgb
from sklearn.cluster import KMeans

app = FastAPI(title="AgriSync AI - ML Microservice", version="2.5.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
XGB_PATH = os.path.join(BASE_DIR, "models", "xgboost_mandi.json")
xgb_model = xgb.XGBRegressor()
xgb_model.load_model(XGB_PATH)

CROP_MAP = {
    "Tomato": 0,
    "Green Chilli": 1,
    "Onion": 2,
    "Banana (Robusta)": 3,
    "Potato": 4
}

class ProfitRequest(BaseModel):
    crop: str
    quantity_kg: float
    current_mandi_price: float          # Certified Grade-adjusted price
    base_local_price: float = 0.0       # Local middleman price (e.g. ₹5 or ₹28)
    remote_market_price: float = 0.0    # Distant hub / direct buyer price (e.g. ₹10 or ₹38)
    forecast_price_3d: float = 0.0
    grade: str = "Grade A"
    shelf_life_days: int = 6
    decay_rate_3d: float = 0.08
    storage_cost_per_kg: float = 1.2
    logistics_cost_per_kg: float = 1.5

class FarmOrderPoint(BaseModel):
    order_id: str
    farmer_name: str
    lat: float
    lng: float
    weight_kg: float

class PoolingRequest(BaseModel):
    orders: List[FarmOrderPoint]
    num_vehicles: int = 3

@app.get("/")
def health_check():
    return {
        "status": "AgriSync ML Microservice Online",
        "models_loaded": ["HSV_Texture_Rot_Detector_v2.5", "Market_Arbitrage_Engine", "xgboost_mandi.json", "kmeans_spatial"]
    }

@app.post("/predict-quality")
async def predict_quality(
    crop: str = Form(...),
    file: UploadFile = File(...)
):
    contents = await file.read()
    rgb_img = Image.open(io.BytesIO(contents)).convert("RGB").resize((224, 224))
    hsv_img = rgb_img.convert("HSV")

    rgb = np.array(rgb_img, dtype=np.float32) / 255.0
    hsv = np.array(hsv_img, dtype=np.float32) / 255.0

    r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]
    h, s, v = hsv[:, :, 0], hsv[:, :, 1], hsv[:, :, 2]

    fg_mask = ~((v > 0.88) & (s < 0.14))
    if np.sum(fg_mask) < 500:
        fg_mask = np.ones_like(v, dtype=bool)

    fg_h, fg_s, fg_v = h[fg_mask], s[fg_mask], v[fg_mask]

    mold_mask = (
        ((fg_s < 0.36) & (fg_v > 0.18) & (fg_v < 0.84)) |
        ((fg_h > 0.06) & (fg_h < 0.35) & (fg_s < 0.62) & (fg_v < 0.58)) |
        (fg_v < 0.16)
    )
    mold_ratio = float(np.mean(mold_mask))

    gray = 0.299 * r + 0.587 * g + 0.114 * b
    grad_x = np.abs(np.diff(gray, axis=1))
    fg_grad = grad_x[:, :-1][fg_mask[:, :-2]] if fg_mask.shape[1] > 2 else grad_x
    roughness = float(np.mean(fg_grad > 0.08))

    defect_index = (mold_ratio * 0.75) + (roughness * 0.35)

    if defect_index < 0.13 and mold_ratio < 0.08:
        grade = "Grade A"
        defect_pct = round(max(1.5, defect_index * 32), 1)
        shelf_life = 6
        confidence = 0.94
    elif defect_index < 0.22 and mold_ratio < 0.15:
        grade = "Grade B"
        defect_pct = round(min(18.0, 7.0 + defect_index * 45), 1)
        shelf_life = 3
        confidence = 0.90
    else:
        grade = "Grade C"
        defect_pct = round(min(48.0, max(22.0, defect_index * 95)), 1)
        shelf_life = 1
        confidence = 0.93

    return {
        "crop": crop,
        "grade": grade,
        "defect_percentage": defect_pct,
        "estimated_shelf_life_days": shelf_life,
        "confidence": confidence,
        "certificate_id": f"CERT-{crop[:3].upper()}-{int((1 - min(0.9, defect_index)) * 9000 + 1000)}"
    }

@app.post("/predict-profit")
def predict_profit(req: ProfitRequest):
    crop_code = CROP_MAP.get(req.crop, 0)
    X_in = pd.DataFrame([{
        "crop_code": crop_code,
        "current_price": req.current_mandi_price,
        "arrival_tonnes": 95.0,
        "temp_c": 31.0,
        "humidity_pct": 68.0
    }])
    xgb_predicted_price = float(xgb_model.predict(X_in)[0])
    effective_forecast = req.forecast_price_3d if req.forecast_price_3d > 0 else round(xgb_predicted_price, 2)

    is_grade_c = str(req.grade).strip().upper() == "GRADE C" or req.shelf_life_days < 3
    is_grade_b = str(req.grade).strip().upper() == "GRADE B"

    if is_grade_c:
        effective_decay = 0.65
    elif is_grade_b:
        effective_decay = 0.22
    else:
        effective_decay = req.decay_rate_3d

    # --- 1. Temporal Hold vs Sell Math ---
    sell_today_net_per_kg = req.current_mandi_price - req.logistics_cost_per_kg
    hold_3d_net_per_kg = (
        effective_forecast * (1 - effective_decay)
        - req.storage_cost_per_kg
        - req.logistics_cost_per_kg
    )

    total_today = round(sell_today_net_per_kg * req.quantity_kg, 2)
    total_hold = round(max(0.0, hold_3d_net_per_kg * req.quantity_kg), 2)
    diff = round(total_hold - total_today, 2)

    # --- 2. Spatial Market Arbitrage Math (Local ₹5 vs Remote ₹10 with Shared Truck) ---
    local_rate = req.base_local_price if req.base_local_price > 0 else req.current_mandi_price
    remote_base = req.remote_market_price if req.remote_market_price > 0 else round(local_rate * 1.45, 2)

    # Apply quality multiplier on remote hub rate
    if is_grade_c:
        remote_certified_rate = round(remote_base * 0.70, 2)
    elif is_grade_b:
        remote_certified_rate = round(remote_base * 0.95, 2)
    else:
        remote_certified_rate = round(remote_base * 1.10, 2)

    # Option A: Local Village Buyer (₹0 transport, low local price)
    local_net_total = round(local_rate * req.quantity_kg, 2)

    # Option B: Solo Transport to Remote Market (high individual lorry fare ₹5.5/kg)
    solo_transport_per_kg = 5.5
    solo_remote_net_total = round(max(0.0, (remote_certified_rate - solo_transport_per_kg) * req.quantity_kg), 2)

    # Option C: AgriSync Milk-Run Pooled Truck to Remote Direct Buyer (₹1.5/kg shared fare)
    pooled_transport_per_kg = 1.5
    pooled_remote_net_total = round(max(0.0, (remote_certified_rate - pooled_transport_per_kg) * req.quantity_kg), 2)

    extra_gain_vs_local = round(pooled_remote_net_total - local_net_total, 2)

    if pooled_remote_net_total > local_net_total and not is_grade_c:
        best_channel = "POOLED_DIRECT_BUYER"
        best_channel_label = "AgriSync Pooled Direct Buyer"
    elif is_grade_c:
        best_channel = "LOCAL_FAST_SALE"
        best_channel_label = "Immediate Local Sale (Prevent Spoilage)"
    else:
        best_channel = "LOCAL_MANDI"
        best_channel_label = "Local Village Mandi"

    if is_grade_c:
        action = "SELL_TODAY"
        telugu_prompt = f"గ్రేడ్ C పంట నిల్వ ఉంచితే పాడైపోతుంది. ఈరోజే స్థానిక మార్కెట్‌లో అమ్మడం ఉత్తమం (₹{int(local_net_total)})."
    elif extra_gain_vs_local > 200:
        action = "HOLD_3_DAYS" if diff > 150 else "SELL_TODAY"
        telugu_prompt = f"స్థానిక మార్కెట్ కంటే పూల్ ట్రక్కు ద్వారా డైరెక్ట్ బయ్యర్‌కు అమ్మితే మీకు ₹{int(extra_gain_vs_local)} అదనపు లాభం వస్తుంది."
    elif diff > 150:
        action = "HOLD_3_DAYS"
        telugu_prompt = f"3 రోజులు నిల్వ ఉంచితే మీకు అదనంగా ₹{int(diff)} లాభం వస్తుంది."
    else:
        action = "SELL_TODAY"
        telugu_prompt = f"ఈరోజే అమ్మడం మంచిది. నికర ఆదాయం ₹{int(total_today)}."

    return {
        "crop": req.crop,
        "xgboost_3d_price": round(xgb_predicted_price, 2),
        "recommendation": action,
        "sell_today_net_total": total_today,
        "hold_3d_net_total": total_hold,
        "net_profit_difference": diff,
        "telugu_voice_text": telugu_prompt,
        "market_comparison": {
            "local_rate": local_rate,
            "local_net_total": local_net_total,
            "remote_certified_rate": remote_certified_rate,
            "solo_remote_net_total": solo_remote_net_total,
            "pooled_remote_net_total": pooled_remote_net_total,
            "extra_gain_vs_local": extra_gain_vs_local,
            "best_channel": best_channel,
            "best_channel_label": best_channel_label
        }
    }

@app.post("/pool-orders")
def pool_orders(req: PoolingRequest):
    if len(req.orders) == 0:
        return {"clusters": []}

    k = min(req.num_vehicles, len(req.orders))
    coords = np.array([[o.lat, o.lng] for o in req.orders])
    kmeans = KMeans(n_clusters=k, random_state=42, n_init=10)
    labels = kmeans.fit_predict(coords)

    clusters = []
    for cluster_id in range(k):
        group = [
            req.orders[i].model_dump()
            for i in range(len(req.orders))
            if labels[i] == cluster_id
        ]
        group.sort(key=lambda x: (x["lat"], x["lng"]))
        total_weight = sum(item["weight_kg"] for item in group)
        clusters.append({
            "vehicle_cluster_id": f"POOL-{cluster_id + 1}",
            "total_weight_kg": total_weight,
            "pickup_sequence": group
        })

    return {"clusters": clusters}