import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import {
  Sprout, Camera, Mic, ShieldCheck, Truck, TrendingUp,
  PackageCheck, LogOut, Bell, Search, User, Globe, ChevronDown,
  Check, X, Send, MessageSquare, Image as ImageIcon, FileText,
  Layers, CheckCircle2, XCircle, CreditCard, Navigation,
  ArrowUpRight, MapPin, Award, Clock, Wallet, CheckCheck,
  AlertCircle, RefreshCw, BarChart3, ArrowUp, Loader2, Route, Gauge, Map as MapIcon
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts';
import { QRCodeSVG } from 'qrcode.react';
import LoginPage from './LoginPage';

const API_URL = import.meta.env.VITE_API_URL || 'https://rythu-vardhi.onrender.com';
const LANGUAGES = [
  { code: 'en', label: 'English', native: 'English', speech: 'en-IN' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు', speech: 'te-IN' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी', speech: 'hi-IN' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்', speech: 'ta-IN' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ', speech: 'kn-IN' },
  { code: 'mr', label: 'Marathi', native: 'मराठी', speech: 'mr-IN' },
];

const UI_TEXT = {
  en: {
    brandName: 'Rythu Varadhi',
    liveAnalytics: 'Live Analytics',
    producerWorkspace: 'Producer Workspace',
    enterpriseProcurement: 'Enterprise Procurement',
    fleetTelemetry: 'Regional Cluster Fleet & GPS Telemetry',
    searchPlaceholder: 'Search produce, growers, hubs, or orders...',
    regionalBenchmarks: 'Regional Price Benchmarks:',
    tabScanner: 'Quality Grading & Listing',
    tabPrices: 'Price Outlook & Trends',
    tabBuyers: 'Buyers & Shared Pool',
    tabOrders: 'Orders',
    tabEarnings: 'Settlements',
    tabProfile: 'Farm Profile',
    buyerMarketplace: 'Verified Produce',
    buyerOrders: 'Purchase Orders',
    buyerBulk: 'Bulk Cluster Sourcing',
    buyerPayments: 'Escrow Ledger',
    producerAccount: 'Producer Account',
    avgDirectUplift: 'Avg. Direct Pool Uplift',
    topMomentumCrop: 'Top Momentum Crop',
    activeLots: 'Active Marketplace Lots',
    aiVisionVerified: 'AI Vision Verified',
    cropVariety: 'Crop Variety',
    quantityKg: 'Quantity (kg)',
    mandiRate: 'Mandi Rate (₹)',
    directRate: 'Direct Rate (₹)',
    uploadPhotoReq: 'Upload Harvest Photo (Required)',
    uploadPhotoSub: 'Crop variety & freshness verified before listing',
    changePhoto: 'Change Photo',
    verifyingBtn: 'Verifying Crop & Quality...',
    uploadToCertifyBtn: 'Upload Photo to Certify',
    certifyPublishBtn: 'Certify & Publish to Marketplace',
    harvestCertTitle: 'Harvest Quality Certification',
    harvestCertDesc: 'Upload a real harvest photo matching your selected crop variety to verify authenticity, freshness grade, and publish to enterprise buyers.',
    netComparison: 'Net Realization Comparison',
    recSharedPool: 'Recommended: Shared Pool',
    localMandi: 'Local Mandi',
    soloTransport: 'Solo Transport',
    sharedPoolTruck: 'Shared Pool Truck',
    priceOutlookTitle: '7-Day Price Outlook & Direct Margin',
    activeBuyersTitle: 'Active Enterprise Buyers & Shared Transport',
    reservePickup: 'Reserve Shared Pickup',
    pickupReserved: '✓ Shared Pickup Reserved',
    allOrders: 'All Orders',
    activeOrders: 'Active Orders',
    completed: 'Completed',
    rejected: 'Rejected',
    cancelled: 'Cancelled',
    resetDemo: 'Reset Demo',
    noOrdersFound: 'No orders found',
    escrowSettlements: 'Escrow Settlements',
    producerProfile: 'Producer Profile',
    fullName: 'Full Name',
    villageDistrict: 'Village & District',
    cultivatedArea: 'Cultivated Area',
    settlementUpi: 'Settlement UPI ID',
    saveChanges: 'Save Changes',
    verifiedLots: 'Verified Harvest Lots',
    supplyHubs: 'Regional Supply Hubs',
    createPurchaseOrder: 'Create Purchase Order',
    voiceAssistant: 'Voice Market Assistant',
    tapToSpeak: 'Tap to Speak',
    listening: 'Listening...',
    notifications: 'Notifications',
    noAlerts: 'No new alerts right now.',
  },
  te: {
    brandName: 'రైతు వారధి',
    liveAnalytics: 'లైవ్ మార్కెట్ విశ్లేషణ',
    producerWorkspace: 'రైతు పోర్టల్',
    enterpriseProcurement: 'కొనుగోలుదారు పోర్టల్',
    fleetTelemetry: 'షేర్డ్ ట్రక్ & లైవ్ GPS రూట్',
    searchPlaceholder: 'పంటలు, రైతులు, మార్కెట్లు లేదా ఆర్డర్లు వెతకండి...',
    regionalBenchmarks: 'నేటి మార్కెట్ ధరలు:',
    tabScanner: 'పంట నాణ్యత & లిస్టింగ్',
    tabPrices: 'ధరల అంచనా & ట్రెండ్స్',
    tabBuyers: 'కొనుగోలుదారులు & షేర్డ్ లారీ',
    tabOrders: 'ఆర్డర్లు',
    tabEarnings: 'చెల్లింపులు (Escrow)',
    tabProfile: 'రైతు ప్రొఫైల్',
    buyerMarketplace: 'ధృవీకరించిన పంటలు',
    buyerOrders: 'కొనుగోలు ఆర్డర్లు',
    buyerBulk: 'బల్క్ క్లస్టర్ కొనుగోలు',
    buyerPayments: 'ఎస్క్రో ఖాతా',
    producerAccount: 'రైతు ఖాతా',
    avgDirectUplift: 'డైరెక్ట్ అమ్మకపు అదనపు లాభం',
    topMomentumCrop: 'అధిక డిమాండ్ ఉన్న పంట',
    activeLots: 'మార్కెట్‌లో ఉన్న లాట్లు',
    aiVisionVerified: 'AI ఫోటో ధృవీకరణ',
    cropVariety: 'పంట రకం ఎంచుకోండి',
    quantityKg: 'పరిమాణం (కిలోలు)',
    mandiRate: 'మండీ ధర (₹)',
    directRate: 'డైరెక్ట్ ధర (₹)',
    uploadPhotoReq: 'పంట ఫోటో అప్‌లోడ్ చేయండి (తప్పనిసరి)',
    uploadPhotoSub: 'లిస్టింగ్ ముందు పంట రకం & తాజాదనం తనిఖీ చేయబడుతుంది',
    changePhoto: 'ఫోటో మార్చండి',
    verifyingBtn: 'పంట నాణ్యత తనిఖీ జరుగుతోంది...',
    uploadToCertifyBtn: 'ధృవీకరణ కోసం ఫోటో అప్‌లోడ్ చేయండి',
    certifyPublishBtn: 'నాణ్యత ధృవీకరించి మార్కెట్‌లో పెట్టండి',
    harvestCertTitle: 'పంట నాణ్యత ధృవీకరణ పత్రం',
    harvestCertDesc: 'మీ పంట తాజాదనం మరియు గ్రేడ్ నిర్ధారించి నేరుగా కొనుగోలుదారులకు అమ్మడానికి పంట ఫోటోను అప్‌లోడ్ చేయండి.',
    netComparison: 'నికర ఆదాయ పోలిక',
    recSharedPool: 'సిఫార్సు: షేర్డ్ ట్రక్ పూల్',
    localMandi: 'స్థానిక మండీ',
    soloTransport: 'సొంత రవాణా ఖర్చు',
    sharedPoolTruck: 'షేర్డ్ పూల్ లారీ',
    priceOutlookTitle: '7-రోజుల ధరల అంచనా & డైరెక్ట్ లాభం',
    activeBuyersTitle: 'కొనుగోలుదారులు & షేర్డ్ రవాణా సదుపాయం',
    reservePickup: 'షేర్డ్ పికప్ బుక్ చేయండి',
    pickupReserved: '✓ షేర్డ్ పికప్ బుక్ అయింది',
    allOrders: 'అన్ని ఆర్డర్లు',
    activeOrders: 'యాక్టివ్ ఆర్డర్లు',
    completed: 'పూర్తయినవి',
    rejected: 'తిరస్కరించినవి',
    cancelled: 'రద్దయినవి',
    resetDemo: 'డెమో రీసెట్',
    noOrdersFound: 'ఆర్డర్లు ఏవీ లేవు',
    escrowSettlements: 'సురక్షిత చెల్లింపులు (Escrow)',
    producerProfile: 'రైతు వివరాలు',
    fullName: 'పూర్తి పేరు',
    villageDistrict: 'గ్రామం & జిల్లా',
    cultivatedArea: 'సాగు విస్తీర్ణం',
    settlementUpi: 'UPI ఐడి (డబ్బు జమ కోసం)',
    saveChanges: 'వివరాలు సేవ్ చేయండి',
    verifiedLots: 'ధృవీకరించిన పంట లాట్లు',
    supplyHubs: 'ప్రాంతీయ సరఫరా కేంద్రాలు',
    createPurchaseOrder: 'కొనుగోలు ఆఫర్ పంపండి',
    voiceAssistant: 'AI వాయిస్ సహాయకుడు',
    tapToSpeak: 'మాట్లాడటానికి నొక్కండి',
    listening: 'వింటోంది...',
    notifications: 'సూచనలు (Alerts)',
    noAlerts: 'ప్రస్తుతం కొత్త అలర్ట్‌లు లేవు.',
  },
  hi: {
    brandName: 'रैतु वारधि (Rythu Varadhi)',
    liveAnalytics: 'लाइव मार्केट विश्लेषण',
    producerWorkspace: 'किसान पोर्टल',
    enterpriseProcurement: 'खरीदार पोर्टल',
    fleetTelemetry: 'शेयर्ड ट्रक और लाइव GPS रूट',
    searchPlaceholder: 'फसल, किसान, मंडी या ऑर्डर खोजें...',
    regionalBenchmarks: 'आज के मंडी भाव:',
    tabScanner: 'गुणवत्ता जांच और लिस्टिंग',
    tabPrices: 'भाव पूर्वानुमान और रुझान',
    tabBuyers: 'खरीदार और शेयर्ड ट्रक',
    tabOrders: 'ऑर्डर',
    tabEarnings: 'भुगतान (Escrow)',
    tabProfile: 'किसान प्रोफ़ाइल',
    buyerMarketplace: 'प्रमाणित फसलें',
    buyerOrders: 'खरीद ऑर्डर',
    buyerBulk: 'थोक क्लस्टर खरीद',
    buyerPayments: 'एस्क्रो खाता',
    producerAccount: 'किसान खाता',
    avgDirectUplift: 'सीधी बिक्री से अतिरिक्त लाभ',
    topMomentumCrop: 'सर्वाधिक मांग वाली फसल',
    activeLots: 'सक्रिय मार्केट लॉट',
    aiVisionVerified: 'AI फोटो सत्यापित',
    cropVariety: 'फसल चुनें',
    quantityKg: 'मात्रा (किलो)',
    mandiRate: 'मंडी भाव (₹)',
    directRate: 'सीधा भाव (₹)',
    uploadPhotoReq: 'फसल की फोटो अपलोड करें (अनिवार्य)',
    uploadPhotoSub: 'लिस्टिंग से पहले फसल और ताज़गी की जांच की जाएगी',
    changePhoto: 'फोटो बदलें',
    verifyingBtn: 'फसल की गुणवत्ता जांची जा रही है...',
    uploadToCertifyBtn: 'सत्यापन के लिए फोटो अपलोड करें',
    certifyPublishBtn: 'प्रमाणित करें और मार्केट में डालें',
    harvestCertTitle: 'फसल गुणवत्ता प्रमाणन',
    harvestCertDesc: 'ताज़गी ग्रेड सत्यापित करने और सीधे खरीदारों को बेचने के लिए अपनी फसल की फोटो अपलोड करें।',
    netComparison: 'शुद्ध आय तुलना',
    recSharedPool: 'सुझाव: शेयर्ड ट्रक पूल',
    localMandi: 'स्थानीय मंडी',
    soloTransport: 'अकेले परिवहन खर्च',
    sharedPoolTruck: 'शेयर्ड पूल ट्रक',
    priceOutlookTitle: '7-दिन का भाव पूर्वानुमान',
    activeBuyersTitle: 'सक्रिय खरीदार और शेयर्ड परिवहन',
    reservePickup: 'शेयर्ड पिकअप बुक करें',
    pickupReserved: '✓ शेयर्ड पिकअप बुक हो गया',
    allOrders: 'सभी ऑर्डर',
    activeOrders: 'सक्रिय ऑर्डर',
    completed: 'पूर्ण',
    rejected: 'अस्वीकृत',
    cancelled: 'रद्द',
    resetDemo: 'डेमो रीसेट',
    noOrdersFound: 'कोई ऑर्डर नहीं मिला',
    escrowSettlements: 'एस्क्रो भुगतान',
    producerProfile: 'किसान प्रोफ़ाइल',
    fullName: 'पूरा नाम',
    villageDistrict: 'गांव और जिला',
    cultivatedArea: 'खेती का क्षेत्र',
    settlementUpi: 'UPI आईडी',
    saveChanges: 'बदलाव सहेजें',
    verifiedLots: 'प्रमाणित फसल लॉट',
    supplyHubs: 'क्षेत्रीय आपूर्ति केंद्र',
    createPurchaseOrder: 'खरीद प्रस्ताव भेजें',
    voiceAssistant: 'AI वॉयस सहायक',
    tapToSpeak: 'बोलने के लिए दबाएं',
    listening: 'सुन रहा है...',
    notifications: 'सूचनाएं',
    noAlerts: 'अभी कोई नई सूचना नहीं है।',
  },
  ta: {
    brandName: 'ரைத்து வாரதி (Rythu Varadhi)',
    liveAnalytics: 'நேரடி சந்தை பகுப்பாய்வு',
    producerWorkspace: 'விவசாயி தளம்',
    enterpriseProcurement: 'கொள்முதல் தளம்',
    fleetTelemetry: 'பகிர்ந்த லாரி & GPS வழித்தடம்',
    searchPlaceholder: 'பயிர்கள், விவசாயிகள் அல்லது ஆர்டர்களைத் தேடுங்கள்...',
    regionalBenchmarks: 'இன்றைய சந்தை விலைகள்:',
    tabScanner: 'தரச் சான்றிதழ் & பட்டியல்',
    tabPrices: 'விலை முன்னறிவிப்பு',
    tabBuyers: 'கொள்முதலாளர்கள் & பகிர்ந்த லாரி',
    tabOrders: 'ஆர்டர்கள்',
    tabEarnings: 'கொடுப்பனவுகள்',
    tabProfile: 'விவசாயி சுயவிவரம்',
    buyerMarketplace: 'சான்றளிக்கப்பட்ட பயிர்கள்',
    buyerOrders: 'கொள்முதல் ஆர்டர்கள்',
    buyerBulk: 'மொத்த கொள்முதல்',
    buyerPayments: 'எஸ்க்ரோ கணக்கு',
    producerAccount: 'விவசாயி கணக்கு',
    avgDirectUplift: 'நேரடி விற்பனை கூடுதல் லாபம்',
    topMomentumCrop: 'அதிக தேவை உள்ள பயிர்',
    activeLots: 'சந்தையில் உள்ள பயிர்கள்',
    aiVisionVerified: 'AI புகைப்பட சரிபார்ப்பு',
    cropVariety: 'பயிர் வகை',
    quantityKg: 'அளவு (கிலோ)',
    mandiRate: 'மண்டி விலை (₹)',
    directRate: 'நேரடி விலை (₹)',
    uploadPhotoReq: 'பயிர் புகைப்படத்தை பதிவேற்றவும்',
    uploadPhotoSub: 'பட்டியலிடும் முன் பயிர் தரம் சரிபார்க்கப்படும்',
    changePhoto: 'புகைப்படத்தை மாற்று',
    verifyingBtn: 'தரம் சரிபார்க்கப்படுகிறது...',
    uploadToCertifyBtn: 'சரிபார்க்க புகைப்படம் பதிவேற்றவும்',
    certifyPublishBtn: 'சான்றளித்து சந்தையில் வெளியிடு',
    harvestCertTitle: 'பயிர் தரச் சான்றிதழ்',
    harvestCertDesc: 'நேரடியாக விற்பனை செய்ய உங்கள் பயிரின் புகைப்படத்தை பதிவேற்றவும்.',
    netComparison: 'நிகர வருமான ஒப்பீடு',
    recSharedPool: 'பரிந்துரை: பகிர்ந்த லாரி',
    localMandi: 'உள்ளூர் மண்டி',
    soloTransport: 'தனி போக்குவரத்து',
    sharedPoolTruck: 'பகிர்ந்த பூல் லாரி',
    priceOutlookTitle: '7-நாள் விலை முன்னறிவிப்பு',
    activeBuyersTitle: 'கொள்முதலாளர்கள் & பகிர்ந்த போக்குவரத்து',
    reservePickup: 'பகிர்ந்த பிக்கப் முன்பதிவு',
    pickupReserved: '✓ முன்பதிவு செய்யப்பட்டது',
    allOrders: 'அனைத்து ஆர்டர்கள்',
    activeOrders: 'செயலில் உள்ளவை',
    completed: 'முடிந்தவை',
    rejected: 'நிராகரிக்கப்பட்டவை',
    cancelled: 'ரத்து செய்யப்பட்டவை',
    resetDemo: 'டெமோ மீட்டமை',
    noOrdersFound: 'ஆர்டர்கள் எதுவும் இல்லை',
    escrowSettlements: 'எஸ்க்ரோ கொடுப்பனவுகள்',
    producerProfile: 'விவசாயி விவரங்கள்',
    fullName: 'முழு பெயர்',
    villageDistrict: 'கிராமம் & மாவட்டம்',
    cultivatedArea: 'சாகுபடி பரப்பளவு',
    settlementUpi: 'UPI ஐடி',
    saveChanges: 'சேமிக்கவும்',
    verifiedLots: 'சான்றளிக்கப்பட்ட பயிர்கள்',
    supplyHubs: 'விநியோக மையங்கள்',
    createPurchaseOrder: 'கொள்முதல் ஆர்டர் அனுப்பு',
    voiceAssistant: 'AI குரல் உதவியாளர்',
    tapToSpeak: 'பேச அழுத்தவும்',
    listening: 'கேட்கிறது...',
    notifications: 'அறிவிப்புகள்',
    noAlerts: 'புதிய அறிவிப்புகள் இல்லை.',
  },
  kn: {
    brandName: 'ರೈತು ವಾರಧಿ (Rythu Varadhi)',
    liveAnalytics: 'ಲೈವ್ ಮಾರುಕಟ್ಟೆ ವಿಶ್ಲೇಷಣೆ',
    producerWorkspace: 'ರೈತ ಪೋರ್ಟಲ್',
    enterpriseProcurement: 'ಖರೀದಿದಾರ ಪೋರ್ಟಲ್',
    fleetTelemetry: 'ಹಂಚಿದ ಟ್ರಕ್ & ಲೈವ್ GPS ಮಾರ್ಗ',
    searchPlaceholder: 'ಬೆಳೆಗಳು, ರೈತರು ಅಥವಾ ಆರ್ಡರ್‌ಗಳನ್ನು ಹುಡುಕಿ...',
    regionalBenchmarks: 'ಇಂದಿನ ಮಾರುಕಟ್ಟೆ ದರಗಳು:',
    tabScanner: 'ಗುಣಮಟ್ಟ ಪರೀಕ್ಷೆ & ಪಟ್ಟಿ',
    tabPrices: 'ಬೆಲೆ ಮುನ್ಸೂಚನೆ',
    tabBuyers: 'ಖರೀದಿದಾರರು & ಹಂಚಿದ ಲಾರಿ',
    tabOrders: 'ಆರ್ಡರ್‌ಗಳು',
    tabEarnings: 'ಪಾವತಿಗಳು',
    tabProfile: 'ರೈತ ಪ್ರೊಫೈಲ್',
    buyerMarketplace: 'ಪ್ರಮಾಣೀಕೃತ ಬೆಳೆಗಳು',
    buyerOrders: 'ಖರೀದಿ ಆರ್ಡರ್‌ಗಳು',
    buyerBulk: 'ಬೃಹತ್ ಖರೀದಿ',
    buyerPayments: 'ಎಸ್ಕ್ರೋ ಖಾತೆ',
    producerAccount: 'ರೈತ ಖಾತೆ',
    avgDirectUplift: 'ನೇರ ಮಾರಾಟದ ಹೆಚ್ಚುವರಿ ಲಾಭ',
    topMomentumCrop: 'ಹೆಚ್ಚು ಬೇಡಿಕೆಯ ಬೆಳೆ',
    activeLots: 'ಸಕ್ರಿಯ ಮಾರುಕಟ್ಟೆ ಲಾಟ್‌ಗಳು',
    aiVisionVerified: 'AI ಫೋಟೋ ಪರಿಶೀಲನೆ',
    cropVariety: 'ಬೆಳೆ ವಿಧ',
    quantityKg: 'ಪ್ರಮಾಣ (ಕೆಜಿ)',
    mandiRate: 'ಮಂಡಿ ದರ (₹)',
    directRate: 'ನೇರ ದರ (₹)',
    uploadPhotoReq: 'ಬೆಳೆ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
    uploadPhotoSub: 'ಪಟ್ಟಿ ಮಾಡುವ ಮೊದಲು ಗುಣಮಟ್ಟ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ',
    changePhoto: 'ಫೋಟೋ ಬದಲಾಯಿಸಿ',
    verifyingBtn: 'ಗುಣಮಟ್ಟ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...',
    uploadToCertifyBtn: 'ಪರಿಶೀಲಿಸಲು ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
    certifyPublishBtn: 'ಪ್ರಮಾಣೀಕರಿಸಿ ಮಾರುಕಟ್ಟೆಗೆ ಪ್ರಕಟಿಸಿ',
    harvestCertTitle: 'ಬೆಳೆ ಗುಣಮಟ್ಟ ಪ್ರಮಾಣಪತ್ರ',
    harvestCertDesc: 'ನೇರವಾಗಿ ಖರೀದಿದಾರರಿಗೆ ಮಾರಾಟ ಮಾಡಲು ನಿಮ್ಮ ಬೆಳೆಯ ಫೋಟೋವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
    netComparison: 'ನಿವ್ವಳ ಆದಾಯ ಹೋಲಿಕೆ',
    recSharedPool: 'ಶಿಫಾರಸು: ಹಂಚಿದ ಟ್ರಕ್',
    localMandi: 'ಸ್ಥಳೀಯ ಮಂಡಿ',
    soloTransport: 'ಪ್ರತ್ಯೇಕ ಸಾರಿಗೆ ವೆಚ್ಚ',
    sharedPoolTruck: 'ಹಂಚಿದ ಪೂಲ್ ಲಾರಿ',
    priceOutlookTitle: '7-ದಿನಗಳ ಬೆಲೆ ಮುನ್ಸೂಚನೆ',
    activeBuyersTitle: 'ಖರೀದಿದಾರರು & ಹಂಚಿದ ಸಾರಿಗೆ',
    reservePickup: 'ಹಂಚಿದ ಪಿಕಪ್ ಬುಕ್ ಮಾಡಿ',
    pickupReserved: '✓ ಪಿಕಪ್ ಬುಕ್ ಆಗಿದೆ',
    allOrders: 'ಎಲ್ಲಾ ಆರ್ಡರ್‌ಗಳು',
    activeOrders: 'ಸಕ್ರಿಯ ಆರ್ಡರ್‌ಗಳು',
    completed: 'ಪೂರ್ಣಗೊಂಡಿದೆ',
    rejected: 'ತಿರಸ್ಕರಿಸಲಾಗಿದೆ',
    cancelled: 'ರದ್ದಾಗಿದೆ',
    resetDemo: 'ಡೆಮೊ ಮರುಹೊಂದಿಸಿ',
    noOrdersFound: 'ಯಾವುದೇ ಆರ್ಡರ್‌ಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
    escrowSettlements: 'ಎಸ್ಕ್ರೋ ಪಾವತಿಗಳು',
    producerProfile: 'ರೈತ ವಿವರಗಳು',
    fullName: 'ಪೂರ್ಣ ಹೆಸರು',
    villageDistrict: 'ಗ್ರಾಮ ಮತ್ತು ಜಿಲ್ಲೆ',
    cultivatedArea: 'ಸಾಗುವಳಿ ಪ್ರದೇಶ',
    settlementUpi: 'UPI ಐಡಿ',
    saveChanges: 'ಉಳಿಸಿ',
    verifiedLots: 'ಪ್ರಮಾಣೀಕೃತ ಬೆಳೆಗಳು',
    supplyHubs: 'ಪೂರೈಕೆ ಕೇಂದ್ರಗಳು',
    createPurchaseOrder: 'ಖರೀದಿ ಆಫರ್ ಕಳುಹಿಸಿ',
    voiceAssistant: 'AI ಧ್ವನಿ ಸಹಾಯಕ',
    tapToSpeak: 'ಮಾತನಾಡಲು ಒತ್ತಿರಿ',
    listening: 'ಕೇಳುತ್ತಿದೆ...',
    notifications: 'ಸೂಚನೆಗಳು',
    noAlerts: 'ಹೊಸ ಸೂಚನೆಗಳಿಲ್ಲ.',
  },
  mr: {
    brandName: 'रैतू वारधी (Rythu Varadhi)',
    liveAnalytics: 'थेट बाजार विश्लेषण',
    producerWorkspace: 'शेतकरी पोर्टल',
    enterpriseProcurement: 'खरेदीदार पोर्टल',
    fleetTelemetry: 'शेअर्ड ट्रक आणि थेट GPS मार्ग',
    searchPlaceholder: 'पिके, शेतकरी किंवा ऑर्डर शोधा...',
    regionalBenchmarks: 'आजचे बाजारभाव:',
    tabScanner: 'गुणवत्ता तपासणी आणि यादी',
    tabPrices: 'भाव अंदाज आणि कल',
    tabBuyers: 'खरेदीदार आणि शेअर्ड ट्रक',
    tabOrders: 'ऑर्डर्स',
    tabEarnings: 'पेमेंट्स (Escrow)',
    tabProfile: 'शेतकरी प्रोफाइल',
    buyerMarketplace: 'प्रमाणित पिके',
    buyerOrders: 'खरेदी ऑर्डर्स',
    buyerBulk: 'मोठी खरेदी',
    buyerPayments: 'एस्क्रो खाते',
    producerAccount: 'शेतकरी खाते',
    avgDirectUplift: 'थेट विक्रीचा अतिरिक्त नफा',
    topMomentumCrop: 'सर्वाधिक मागणी असलेले पीक',
    activeLots: 'सक्रिय बाजार लॉट्स',
    aiVisionVerified: 'AI फोटो प्रमाणित',
    cropVariety: 'पिकाचा प्रकार',
    quantityKg: 'प्रमाण (किलो)',
    mandiRate: 'मंडी भाव (₹)',
    directRate: 'थेट भाव (₹)',
    uploadPhotoReq: 'पिकाचा फोटो अपलोड करा (आवश्यक)',
    uploadPhotoSub: 'यादीपूर्वी पिकाची गुणवत्ता तपासली जाईल',
    changePhoto: 'फोटो बदला',
    verifyingBtn: 'गुणवत्ता तपासली जात आहे...',
    uploadToCertifyBtn: 'तपासणीसाठी फोटो अपलोड करा',
    certifyPublishBtn: 'प्रमाणित करा आणि बाजारात टाका',
    harvestCertTitle: 'पीक गुणवत्ता प्रमाणपत्र',
    harvestCertDesc: 'थेट खरेदीदारांना विक्री करण्यासाठी तुमच्या पिकाचा फोटो अपलोड करा.',
    netComparison: 'निव्वळ उत्पन्न तुलना',
    recSharedPool: 'शिफारस: शेअर्ड ट्रक पूल',
    localMandi: 'स्थानिक मंडी',
    soloTransport: 'स्वतंत्र वाहतूक खर्च',
    sharedPoolTruck: 'शेअर्ड पूल ट्रक',
    priceOutlookTitle: '7-दिवसांचा भाव अंदाज',
    activeBuyersTitle: 'सक्रिय खरेदीदार आणि शेअर्ड वाहतूक',
    reservePickup: 'शेअर्ड पिकअप बुक करा',
    pickupReserved: '✓ पिकअप बुक झाले',
    allOrders: 'सर्व ऑर्डर्स',
    activeOrders: 'सक्रिय ऑर्डर्स',
    completed: 'पूर्ण झालेले',
    rejected: 'नाकारलेले',
    cancelled: 'रद्द केलेले',
    resetDemo: 'डेमो रीसेट करा',
    noOrdersFound: 'कोणत्याही ऑर्डर्स सापडल्या नाहीत',
    escrowSettlements: 'एस्क्रो पेमेंट्स',
    producerProfile: 'शेतकरी माहिती',
    fullName: 'पूर्ण नाव',
    villageDistrict: 'गाव आणि जिल्हा',
    cultivatedArea: 'शेतीचे क्षेत्र',
    settlementUpi: 'UPI आयडी',
    saveChanges: 'जतन करा',
    verifiedLots: 'प्रमाणित पीक लॉट्स',
    supplyHubs: 'प्रादेशिक पुरवठा केंद्रे',
    createPurchaseOrder: 'खरेदी प्रस्ताव पाठवा',
    voiceAssistant: 'AI व्हॉइस सहाय्यक',
    tapToSpeak: 'बोलण्यासाठी दाबा',
    listening: 'ऐकत आहे...',
    notifications: 'सूचना',
    noAlerts: 'सध्या कोणत्याही नवीन सूचना नाहीत.',
  },
};

const TE_PROFILE_NAMES = {
  'Ramesh Naidu': 'రమేష్ నాయుడు',
  'Rama Rao': 'రామారావు',
  'Suresh Reddy': 'సురేష్ రెడ్డి',
  'Venkat Rao': 'వెంకట్ రావు',
  'Lakshmi Narayana': 'లక్ష్మీ నారాయణ',
  'Tenali, Guntur': 'తెనాలి, గుంటూరు',
  'Agiripalli, Vijayawada': 'ఆగిరిపల్లి, విజయవాడ',
  'Guntur, AP': 'గుంటూరు, ఆంధ్రప్రదేశ్',
  'Tenali, AP': 'తెనాలి, ఆంధ్రప్రదేశ్',
  'Agiripalli, AP': 'ఆగిరిపల్లి, ఆంధ్రప్రదేశ్',
};

const localizeText = (val, lang) => (lang === 'te' && TE_PROFILE_NAMES[val] ? TE_PROFILE_NAMES[val] : val);

const CROP_VISUALS = {
  Tomato: {
    emoji: '🍅',
    accent: 'bg-rose-50 text-rose-700 border-rose-200/80',
    keywords: ['tomato', 'tomatoes', 'టమాటా', 'టమాట', 'टमाटर', 'தக்காளி', 'ಟೊಮೆಟೊ', 'टोमॅटो'],
    names: { en: 'Tomato', te: 'టమాటా', hi: 'टमाटर', ta: 'தக்காளி', kn: 'ಟೊಮೆಟೊ', mr: 'टोमॅटो' },
  },
  Onion: {
    emoji: '🧅',
    accent: 'bg-violet-50 text-violet-700 border-violet-200/80',
    keywords: ['onion', 'onions', 'ఉల్లి', 'ఉల్లిపాయ', 'प्याज', 'வெங்காயம்', 'ಈರುಳ್ಳಿ', 'कांदा'],
    names: { en: 'Onion', te: 'ఉల్లి', hi: 'प्याज', ta: 'வெங்காயம்', kn: 'ಈರುಳ್ಳಿ', mr: 'कांदा' },
  },
  'Green Chilli': {
    emoji: '🌶️',
    accent: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    keywords: ['chilli', 'chillies', 'chili', 'మిర్చి', 'మిరప', 'मिर्च', 'மிளகாய்', 'ಮೆಣಸಿನಕಾಯಿ', 'मिरची'],
    names: { en: 'Green Chilli', te: 'మిర్చి', hi: 'हरी मिर्च', ta: 'பச்சை மிளகாய்', kn: 'ಹಸಿ ಮೆಣಸಿನಕಾಯಿ', mr: 'हिरवी मिरची' },
  },
  'Banana (Robusta)': {
    emoji: '🍌',
    accent: 'bg-amber-50 text-amber-700 border-amber-200/80',
    keywords: ['banana', 'bananas', 'అరటి', 'అరటిపండు', 'केला', 'வாழைப்பழம்', 'ಬಾಳೆಹಣ್ಣು', 'केळी'],
    names: { en: 'Banana (Robusta)', te: 'అరటి', hi: 'केला', ta: 'வாழைப்பழம்', kn: 'ಬಾಳೆಹಣ್ಣು', mr: 'केळी' },
  },
  Potato: {
    emoji: '🥔',
    accent: 'bg-orange-50 text-orange-700 border-orange-200/80',
    keywords: ['potato', 'potatoes', 'ఆలూ', 'బంగాళాదుంప', 'आलू', 'உருளைக்கிழங்கு', 'ಆಲೂಗಡ್ಡೆ', 'बटाटा'],
    names: { en: 'Potato', te: 'ఆలూ (బంగాళాదుంప)', hi: 'आलू', ta: 'உருளைக்கிழங்கு', kn: 'ಆಲೂಗಡ್ಡೆ', mr: 'बटाटा' },
  },
};

const REGIONAL_CLUSTERS = {
  vijayawada: {
    id: 'vijayawada',
    name: 'Vijayawada – Agiripalli Cluster',
    district: 'NTR & Krishna District',
    truckNo: 'AP-16-TC-4829',
    vehicleModel: 'Eicher Pro 2049 Reefer',
    capacityKg: 2500,
    corridorLabel: 'Agiripalli → Gannavaram → Vijayawada Hub',
    distanceKm: 64,
    duration: '1h 45m',
    center: [16.59, 80.74],
    zoom: 11,
    destination: {
      lat: 16.5062,
      lng: 80.6480,
      label: 'Vijayawada Central Mandi & Cold Hub',
      eta: '09:40 AM',
    },
    defaultStops: [
      {
        id: 'vja-1',
        orderRef: '#1041',
        farmer: 'Rama Rao',
        village: 'Agiripalli, Vijayawada',
        crop: 'Tomato',
        qty: 500,
        stage: 'Confirmed',
        buyer: 'Reliance Fresh Collection',
        buyerCity: 'Vijayawada',
        lat: 16.6667,
        lng: 80.7833,
        eta: '07:00 AM',
        km: 0,
      },
      {
        id: 'vja-2',
        orderRef: '#1042',
        farmer: 'Venkat Rao',
        village: 'Gannavaram, Krishna',
        crop: 'Green Chilli',
        qty: 400,
        stage: 'Pickup Scheduled',
        buyer: 'Reliance Fresh Collection',
        buyerCity: 'Vijayawada',
        lat: 16.5408,
        lng: 80.8050,
        eta: '07:50 AM',
        km: 22,
      },
      {
        id: 'vja-3',
        orderRef: '#1043',
        farmer: 'Prasad Naidu',
        village: 'Kankipadu, Krishna',
        crop: 'Banana (Robusta)',
        qty: 650,
        stage: 'In Transit',
        buyer: 'Reliance Fresh Collection',
        buyerCity: 'Vijayawada',
        lat: 16.4333,
        lng: 80.7667,
        eta: '08:45 AM',
        km: 45,
      },
    ],
  },
  nuzvid: {
    id: 'nuzvid',
    name: 'Nuzvid – Hanuman Junction Cluster',
    district: 'Eluru District',
    truckNo: 'AP-37-TC-2915',
    vehicleModel: 'Tata 709g LPT Insulated',
    capacityKg: 2200,
    corridorLabel: 'Nuzvid → Hanuman Junction → Eluru Hub',
    distanceKm: 58,
    duration: '1h 35m',
    center: [16.72, 80.95],
    zoom: 11,
    destination: {
      lat: 16.7107,
      lng: 81.0952,
      label: 'Eluru Agro Cold Storage & Hub',
      eta: '09:15 AM',
    },
    defaultStops: [
      {
        id: 'nuz-1',
        orderRef: '#2011',
        farmer: 'Suresh Reddy',
        village: 'Nuzvid, Eluru',
        crop: 'Tomato',
        qty: 600,
        stage: 'Confirmed',
        buyer: 'FreshMart Regional Hub',
        buyerCity: 'Eluru',
        lat: 16.7885,
        lng: 80.8464,
        eta: '07:10 AM',
        km: 0,
      },
      {
        id: 'nuz-2',
        orderRef: '#2012',
        farmer: 'Kiran Kumar',
        village: 'Hanuman Junction, Eluru',
        crop: 'Banana (Robusta)',
        qty: 550,
        stage: 'In Transit',
        buyer: 'FreshMart Regional Hub',
        buyerCity: 'Eluru',
        lat: 16.6333,
        lng: 80.9667,
        eta: '08:05 AM',
        km: 26,
      },
    ],
  },
  guntur: {
    id: 'guntur',
    name: 'Guntur – Tenali Chilli & Veg Cluster',
    district: 'Guntur District',
    truckNo: 'AP-07-TC-7104',
    vehicleModel: 'BharatBenz 1015R Reefer',
    capacityKg: 3000,
    corridorLabel: 'Tenali → Mangalagiri → Guntur Spice & Cold Hub',
    distanceKm: 52,
    duration: '1h 25m',
    center: [16.32, 80.54],
    zoom: 11,
    destination: {
      lat: 16.3067,
      lng: 80.4365,
      label: 'Guntur GGH Cold Hub & Market',
      eta: '09:00 AM',
    },
    defaultStops: [
      {
        id: 'gnt-1',
        orderRef: '#3014',
        farmer: 'Ramesh Naidu',
        village: 'Tenali, Guntur',
        crop: 'Green Chilli',
        qty: 850,
        stage: 'In Transit',
        buyer: 'BigBasket Agri Center',
        buyerCity: 'Guntur',
        lat: 16.2428,
        lng: 80.6400,
        eta: '07:15 AM',
        km: 0,
      },
      {
        id: 'gnt-2',
        orderRef: '#3015',
        farmer: 'Murali Krishna',
        village: 'Mangalagiri, Guntur',
        crop: 'Onion',
        qty: 700,
        stage: 'Confirmed',
        buyer: 'BigBasket Agri Center',
        buyerCity: 'Guntur',
        lat: 16.4307,
        lng: 80.5681,
        eta: '08:10 AM',
        km: 29,
      },
    ],
  },
  rajahmundry: {
    id: 'rajahmundry',
    name: 'Rajahmundry – Kovvur Godavari Cluster',
    district: 'East Godavari District',
    truckNo: 'AP-05-TC-8340',
    vehicleModel: 'Mahindra Furio 11 Reefer',
    capacityKg: 2500,
    corridorLabel: 'Kovvur → Ravulapalem → Rajahmundry Hub',
    distanceKm: 49,
    duration: '1h 20m',
    center: [16.95, 81.78],
    zoom: 11,
    destination: {
      lat: 17.0005,
      lng: 81.8040,
      label: 'Rajahmundry Godavari Cold Hub',
      eta: '08:50 AM',
    },
    defaultStops: [
      {
        id: 'rjy-1',
        orderRef: '#4018',
        farmer: 'Satyanarayana',
        village: 'Kovvur, East Godavari',
        crop: 'Banana (Robusta)',
        qty: 900,
        stage: 'In Transit',
        buyer: 'Spencer Retail Hub',
        buyerCity: 'Rajahmundry',
        lat: 17.0156,
        lng: 81.7282,
        eta: '07:15 AM',
        km: 0,
      },
      {
        id: 'rjy-2',
        orderRef: '#4019',
        farmer: 'Lakshmi Narayana',
        village: 'Ravulapalem, Konaseema',
        crop: 'Potato',
        qty: 500,
        stage: 'Pickup Scheduled',
        buyer: 'Spencer Retail Hub',
        buyerCity: 'Rajahmundry',
        lat: 16.7628,
        lng: 81.8414,
        eta: '08:00 AM',
        km: 32,
      },
    ],
  },
};

const ORDER_STAGES = [
  'Requested',
  'Accepted',
  'Payment Pending',
  'Confirmed',
  'Pickup Scheduled',
  'In Transit',
  'Delivered',
  'Completed',
];

const normalizeOrder = (raw) => ({
  ...raw,
  id: raw.id ?? Date.now(),
  crop: raw.crop || 'Tomato',
  quantity_kg: Number(raw.quantity_kg) || 100,
  offered_price: Number(raw.offered_price ?? raw.agreed_price ?? 40),
  agreed_price: Number(raw.agreed_price ?? raw.offered_price ?? 40),
  delivery_date: raw.delivery_date || '2026-12-08',
  farmer_name: raw.farmer_name || 'Rama Rao',
  farmer_village: raw.farmer_village || 'Agiripalli, Vijayawada',
  buyer_name: raw.buyer_name || 'FreshMart Retail Hub',
  buyer_city: raw.buyer_city || 'Vijayawada',
  stage: raw.stage || 'Requested',
  history_category: raw.history_category || 'ACTIVE',
  last_offer_by: raw.last_offer_by || 'buyer',
  payment_status: raw.payment_status || 'UNPAID',
  messages: Array.isArray(raw.messages) ? raw.messages : [],
});

// ==================== REAL LEAFLET GPS MAP COMPONENT ====================
function RealCorridorLeafletMap({ cluster, routeStops, destinationNode, activeStopDetail, onSelectStop }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const tileLayerRef = useRef(null);
  const markersLayerRef = useRef(null);
  const [mapStyle, setMapStyle] = useState('street');
  const [leafletReady, setLeafletReady] = useState(!!window.L);

  useEffect(() => {
    if (window.L) {
      setLeafletReady(true);
      return;
    }

    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    if (!document.getElementById('leaflet-js')) {
      const script = document.createElement('script');
      script.id = 'leaflet-js';
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.async = true;
      script.onload = () => setLeafletReady(true);
      document.body.appendChild(script);
    } else {
      const check = setInterval(() => {
        if (window.L) {
          setLeafletReady(true);
          clearInterval(check);
        }
      }, 200);
      return () => clearInterval(check);
    }
  }, []);

  useEffect(() => {
    if (!leafletReady || !mapContainerRef.current || mapInstanceRef.current) return;
    const L = window.L;

    const map = L.map(mapContainerRef.current, {
      center: cluster.center,
      zoom: cluster.zoom,
      zoomControl: true,
    });

    const streetTiles = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    });

    streetTiles.addTo(map);
    tileLayerRef.current = streetTiles;
    markersLayerRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [leafletReady]);

  useEffect(() => {
    if (!mapInstanceRef.current || !window.L) return;
    const L = window.L;
    if (tileLayerRef.current) {
      tileLayerRef.current.remove();
    }
    const nextUrl =
      mapStyle === 'satellite'
        ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
        : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
    const nextAttr =
      mapStyle === 'satellite' ? 'Tiles &copy; Esri Satellite' : '&copy; OpenStreetMap contributors';

    tileLayerRef.current = L.tileLayer(nextUrl, { attribution: nextAttr, maxZoom: 18 }).addTo(
      mapInstanceRef.current
    );
  }, [mapStyle]);

  useEffect(() => {
    if (!leafletReady || !mapInstanceRef.current || !markersLayerRef.current) return;
    const L = window.L;
    const layerGroup = markersLayerRef.current;
    layerGroup.clearLayers();

    const latLngs = [
      ...routeStops.map((s) => [s.lat, s.lng]),
      [destinationNode.lat, destinationNode.lng],
    ];

    L.polyline(latLngs, {
      color: '#064e3b',
      weight: 7,
      opacity: 0.22,
    }).addTo(layerGroup);

    const routeLine = L.polyline(latLngs, {
      color: '#059669',
      weight: 4.5,
      opacity: 0.95,
      dashArray: '10, 6',
    }).addTo(layerGroup);

    routeStops.forEach((stop, idx) => {
      const isSelected = activeStopDetail?.id === stop.id;
      const stopIcon = L.divIcon({
        className: 'custom-farm-pin',
        html: `
          <div style="
            display:flex;align-items:center;justify-content:center;
            width:${isSelected ? '34px' : '28px'};height:${isSelected ? '34px' : '28px'};
            border-radius:9999px;background:${isSelected ? '#047857' : '#10b981'};
            color:#fff;font-weight:800;font-size:12px;
            border:3px solid #fff;box-shadow:0 4px 12px rgba(0,0,0,0.28);
            cursor:pointer;
          ">${idx + 1}</div>
        `,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
      });

      const marker = L.marker([stop.lat, stop.lng], { icon: stopIcon }).addTo(layerGroup);
      marker.bindPopup(`
        <div style="font-family:system-ui,sans-serif;min-width:175px;">
          <div style="font-size:11px;font-weight:700;color:#059669;">STOP #${idx + 1} • ${stop.stage}</div>
          <div style="font-size:13px;font-weight:800;color:#0f172a;margin-top:2px;">${stop.farmer}</div>
          <div style="font-size:11px;color:#475569;">${stop.village}</div>
          <div style="margin-top:6px;padding-top:5px;border-top:1px solid #e2e8f0;font-size:11px;font-weight:700;">
            Cargo: ${stop.qty} kg ${stop.crop} • ETA ${stop.eta}
          </div>
        </div>
      `);
      marker.on('click', () => onSelectStop(stop.id));
    });

    const lastStop = routeStops[routeStops.length - 1];
    const truckLat = lastStop ? (lastStop.lat + destinationNode.lat) / 2 : cluster.center[0];
    const truckLng = lastStop ? (lastStop.lng + destinationNode.lng) / 2 : cluster.center[1];

    const truckIcon = L.divIcon({
      className: 'custom-truck-pin',
      html: `
        <div style="
          background:#d97706;color:#fff;font-weight:800;font-size:10px;
          padding:4px 9px;border-radius:9999px;border:2.5px solid #fff;
          box-shadow:0 6px 16px rgba(217,119,6,0.45);white-space:nowrap;
        ">🚛 ${cluster.truckNo}</div>
      `,
      iconSize: [115, 26],
      iconAnchor: [57, 13],
    });

    L.marker([truckLat, truckLng], { icon: truckIcon })
      .addTo(layerGroup)
      .bindPopup(
        `<b>${cluster.truckNo} (${cluster.vehicleModel})</b><br/>Cluster: ${cluster.name}<br/>Reefer Temp: 13.5°C • Next: ${destinationNode.label}`
      );

    const hubIcon = L.divIcon({
      className: 'custom-hub-pin',
      html: `
        <div style="
          display:flex;align-items:center;justify-content:center;
          width:36px;height:36px;border-radius:9999px;
          background:#0f172a;color:#34d399;font-weight:800;font-size:10px;
          border:3px solid #fff;box-shadow:0 4px 14px rgba(0,0,0,0.35);
        ">HUB</div>
      `,
      iconSize: [36, 36],
      iconAnchor: [18, 18],
    });

    L.marker([destinationNode.lat, destinationNode.lng], { icon: hubIcon })
      .addTo(layerGroup)
      .bindPopup(
        `<b>${destinationNode.label}</b><br/>Cluster Unloading Bay • ETA ${destinationNode.eta}`
      );

    const bounds = routeLine.getBounds();
    if (bounds.isValid()) {
      mapInstanceRef.current.fitBounds(bounds, { padding: [55, 55], maxZoom: 12 });
    }
  }, [leafletReady, cluster, routeStops, destinationNode, activeStopDetail, onSelectStop]);

  useEffect(() => {
    if (!mapInstanceRef.current || !activeStopDetail) return;
    mapInstanceRef.current.panTo([activeStopDetail.lat, activeStopDetail.lng], { animate: true });
  }, [activeStopDetail]);

  return (
    <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-slate-100 relative overflow-hidden min-h-[380px] flex flex-col">
      <div className="px-4 py-2.5 bg-white/95 backdrop-blur-xs border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-2 z-[500]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-extrabold text-slate-900">
            Live GPS Telemetry ({cluster.corridorLabel})
          </span>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setMapStyle('street')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
              mapStyle === 'street' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600'
            }`}
          >
            Road Map
          </button>
          <button
            type="button"
            onClick={() => setMapStyle('satellite')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
              mapStyle === 'satellite' ? 'bg-slate-900 text-white shadow-2xs' : 'text-slate-600'
            }`}
          >
            Satellite View
          </button>
        </div>
      </div>

      <div className="relative flex-1 w-full min-h-[330px]">
        {!leafletReady && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-100 text-slate-500 text-xs gap-2 z-10">
            <Loader2 className="w-5 h-5 animate-spin text-emerald-600" />
            <span>Loading live satellite & road map tiles...</span>
          </div>
        )}
        <div ref={mapContainerRef} className="w-full h-full min-h-[330px] z-0" />
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('agrisync_lang') || 'en');
  const [currentUser, setCurrentUser] = useState(null);
  const t = UI_TEXT[lang] || UI_TEXT.en;

  const [farmerTab, setFarmerTab] = useState('scanner');
  const [buyerTab, setBuyerTab] = useState('marketplace');
  const [logisticsTab, setLogisticsTab] = useState('deliveries');
  const [selectedClusterId, setSelectedClusterId] = useState('vijayawada');
  const [selectedRouteStopId, setSelectedRouteStopId] = useState(null);

  const [historyFilter, setHistoryFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Processed Market Insights from Backend
  const [marketInsights, setMarketInsights] = useState([]);
  const [marketSummary, setMarketSummary] = useState(null);
  const [lastSyncedTime, setLastSyncedTime] = useState('');
  const [isLoadingInsights, setIsLoadingInsights] = useState(true);
  const [apiError, setApiError] = useState(null);
  const [selectedForecastCrop, setSelectedForecastCrop] = useState('Tomato');

  // Synchronized Listings & Orders
  const [listings, setListings] = useState(() => {
    try {
      const saved = localStorage.getItem('agrisync_shared_listings');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('agrisync_shared_orders');
      return saved ? JSON.parse(saved).map(normalizeOrder) : [];
    } catch {
      return [];
    }
  });

  const [notifications, setNotifications] = useState([]);
  const [bookedTrucks, setBookedTrucks] = useState([]);
  const [publishBanner, setPublishBanner] = useState('');

  const getCropVisual = (cropName) =>
    CROP_VISUALS[cropName] || {
      emoji: '🌾',
      accent: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
      keywords: [],
      names: { en: cropName },
    };

  const getCropInsight = (cropName) =>
    marketInsights.find((c) => c.crop.toLowerCase() === (cropName || '').toLowerCase()) ||
    marketInsights[0] ||
    null;

  const broadcastSync = (type, payload) => {
    try {
      const bc = new BroadcastChannel('agrisync_live_sync');
      bc.postMessage({ type, payload });
      bc.close();
    } catch {}
  };

  const updateSharedListings = (updater, shouldBroadcast = true) => {
    setListings((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      try {
        localStorage.setItem('agrisync_shared_listings', JSON.stringify(next));
      } catch {}
      if (shouldBroadcast) broadcastSync('LISTINGS_UPDATED', next);
      return next;
    });
  };

  const updateSharedOrders = (updater, shouldBroadcast = true) => {
    setOrders((prev) => {
      const rawNext = typeof updater === 'function' ? updater(prev) : updater;
      const next = rawNext.map(normalizeOrder);
      try {
        localStorage.setItem('agrisync_shared_orders', JSON.stringify(next));
      } catch {}
      if (shouldBroadcast) broadcastSync('ORDERS_UPDATED', next);
      return next;
    });
  };

  // Load Processed Market Insights from Backend
  const fetchMarketInsights = async (showSpinner = false) => {
    if (showSpinner) setIsLoadingInsights(true);
    try {
      const res = await axios.get(`${API_URL}/api/market/insights`, { timeout: 5000 });
      const crops = res.data?.crops || [];
      setMarketInsights(crops);
      setMarketSummary(res.data?.summary || null);
      setLastSyncedTime(res.data?.updatedAt || '');
      setApiError(null);

      if (crops.length > 0) {
        const primary = crops.find((c) => c.crop === 'Tomato') || crops[0];
        setLocalRate((prev) => prev || primary.mandiRate);
        setDirectRate((prev) => prev || primary.directRate);
        setBulkOfferPrice((prev) => prev || primary.directRate);

        updateSharedListings((prev) => {
          if (prev.length > 0) return prev;
          const growers = [
            { name: 'Ramesh Naidu', qty: 500, code: 'RV-9012' },
            { name: 'Suresh Reddy', qty: 800, code: 'RV-4410' },
            { name: 'Lakshmi Narayana', qty: 400, code: 'RV-7721' },
            { name: 'Venkat Rao', qty: 600, code: 'RV-3190' },
          ];
          return crops.slice(0, 4).map((c, idx) => ({
            id: idx + 1,
            farmer_name: growers[idx].name,
            village: `${c.market}, Andhra Pradesh`,
            crop: c.crop,
            quantity_kg: growers[idx].qty,
            grade: 'Grade A',
            price_per_kg: c.directRate,
            certificate_id: growers[idx].code,
            status: 'AVAILABLE',
          }));
        }, false);
      }
    } catch (err) {
      setApiError(
        err.response?.data?.error ||
          'Unable to connect to the market analytics backend. Ensure the server is running on port 5000.'
      );
    } finally {
      setIsLoadingInsights(false);
    }
  };

  useEffect(() => {
    fetchMarketInsights(true);
    const refreshTimer = setInterval(() => fetchMarketInsights(false), 30000);
    return () => clearInterval(refreshTimer);
  }, []);

  // Instant Cross-Tab & Cross-Window Sync via BroadcastChannel + LocalStorage
  useEffect(() => {
    const readFromLocal = () => {
      try {
        const savedListings = localStorage.getItem('agrisync_shared_listings');
        if (savedListings) {
          const parsed = JSON.parse(savedListings);
          setListings((prev) => (JSON.stringify(prev) !== savedListings ? parsed : prev));
        }
        const savedOrders = localStorage.getItem('agrisync_shared_orders');
        if (savedOrders) {
          const parsedOrders = JSON.parse(savedOrders).map(normalizeOrder);
          setOrders((prev) => (JSON.stringify(prev) !== JSON.stringify(parsedOrders) ? parsedOrders : prev));
        }
      } catch {}
    };

    let bc;
    try {
      bc = new BroadcastChannel('agrisync_live_sync');
      bc.onmessage = (event) => {
        if (event.data?.type === 'ORDERS_UPDATED' && Array.isArray(event.data.payload)) {
          setOrders(event.data.payload.map(normalizeOrder));
        }
        if (event.data?.type === 'LISTINGS_UPDATED' && Array.isArray(event.data.payload)) {
          setListings(event.data.payload);
        }
      };
    } catch {}

    const interval = setInterval(readFromLocal, 800);
    window.addEventListener('storage', readFromLocal);
    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', readFromLocal);
      if (bc) bc.close();
    };
  }, []);

  // Backend State Sync
  const syncBackend = async () => {
    if (!currentUser) return;
    try {
      const res = await axios.get(`${API_URL}/api/connect/state`, {
        params: { role: currentUser.role || 'farmer' },
        timeout: 2500,
      });

      if (Array.isArray(res.data?.listings) && res.data.listings.length > 0) {
        updateSharedListings((prev) => {
          const seen = new Set();
          const merged = [];
          for (const item of [...prev, ...res.data.listings]) {
            const key = item.certificate_id || String(item.id);
            if (!seen.has(key)) {
              seen.add(key);
              merged.push(item);
            }
          }
          return merged;
        }, false);
      }

      if (Array.isArray(res.data?.orders) && res.data.orders.length > 0) {
        updateSharedOrders((prev) => {
          const map = new Map();
          for (const o of res.data.orders) {
            const norm = normalizeOrder(o);
            map.set(String(norm.id), norm);
          }
          for (const o of prev) {
            const norm = normalizeOrder(o);
            map.set(String(norm.id), norm);
          }
          return Array.from(map.values());
        }, false);
      }

      if (res.data?.notifications) {
        setNotifications(res.data.notifications);
      }
    } catch {}
  };

  useEffect(() => {
    if (!currentUser) return;
    syncBackend();
    const timer = setInterval(syncBackend, 3000);
    return () => clearInterval(timer);
  }, [currentUser]);

  // Menus & Modals
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [selectedOrderForChat, setSelectedOrderForChat] = useState(null);
  const [chatText, setChatText] = useState('');
  const [chatImage, setChatImage] = useState(null);
  const [receiptOrder, setReceiptOrder] = useState(null);

  // Farmer Profile State
  const [farmProfile, setFarmProfile] = useState({
    name: 'Rama Rao',
    location: 'Agiripalli, Vijayawada',
    acres: '4.5 Acres',
    upiId: 'ramarao.farm@ybl',
    primaryCrops: 'Tomato, Onion, Green Chilli',
  });
  const [profileSavedToast, setProfileSavedToast] = useState(false);

  // Farmer Scanner State
  const [scanCrop, setScanCrop] = useState('Tomato');
  const [scanQty, setScanQty] = useState(100);
  const [localRate, setLocalRate] = useState(0);
  const [directRate, setDirectRate] = useState(0);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [scanError, setScanError] = useState('');

  // Voice & Text AI Assistant State
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [aiQueryInput, setAiQueryInput] = useState('');
  const [aiTranscript, setAiTranscript] = useState('');
  const [aiReply, setAiReply] = useState('');

  // Buyer Request & Negotiation State
  const [requestModalListing, setRequestModalListing] = useState(null);
  const [reqQty, setReqQty] = useState(100);
  const [reqPrice, setReqPrice] = useState(0);
  const [reqDate, setReqDate] = useState('2026-12-08');
  const [reqNote, setReqNote] = useState('');
  const [counterPrices, setCounterPrices] = useState({});

  // Buyer Bulk Order State
  const [bulkCrop, setBulkCrop] = useState('Tomato');
  const [bulkTotalQty] = useState(1000);
  const [bulkOfferPrice, setBulkOfferPrice] = useState(0);
  const [bulkBroadcasted, setBulkBroadcasted] = useState(false);
  const [bulkShares] = useState([
    { farmer_name: 'Ramesh Naidu', village: 'Guntur, AP', allocated_kg: 400 },
    { farmer_name: 'Suresh Reddy', village: 'Tenali, AP', allocated_kg: 350 },
    { farmer_name: 'Venkat Rao', village: 'Agiripalli, AP', allocated_kg: 250 },
  ]);

  const langRef = useRef(null);
  const notifRef = useRef(null);
  const activeLangObj = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  useEffect(() => {
    localStorage.setItem('agrisync_lang', lang);
  }, [lang]);

  useEffect(() => {
    if (currentUser) {
      if (currentUser.role === 'farmer') {
        setFarmProfile((prev) => ({
          ...prev,
          name: currentUser.name || prev.name,
          location: currentUser.location || prev.location,
        }));
        setFarmerTab('scanner');
      } else if (currentUser.role === 'buyer') {
        setBuyerTab('marketplace');
      } else if (currentUser.role === 'logistics') {
        setLogisticsTab('deliveries');
      }
    }
  }, [currentUser]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) setLangMenuOpen(false);
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const activeForecastInsight = getCropInsight(selectedForecastCrop);
  const forecastChartData = activeForecastInsight?.forecastSeries || [];

  const nearbyBuyersList = marketInsights.slice(0, 3).map((item, idx) => {
    const enterprises = [
      { name: 'FreshMart Retail Hub', city: 'Vijayawada', distance: '12 km pickup', tag: 'High Demand' },
      { name: 'Reliance Fresh Collection', city: 'Eluru', distance: '18 km pickup', tag: 'Instant UPI' },
      { name: 'BigBasket Agri Center', city: 'Guntur', distance: '6 km pickup', tag: 'Daily Pool' },
    ];
    const ent = enterprises[idx];
    return {
      id: idx + 1,
      name: ent.name,
      city: ent.city,
      crop: `${getCropVisual(item.crop).names[lang] || item.crop} • ${item.market} Hub`,
      rate: `₹${item.directRate}/kg`,
      distance: ent.distance,
      tag: ent.tag,
    };
  });

  // ==================== VOICE & TEXT AI ASSISTANT ====================
  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = activeLangObj.speech;
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  };

  const generateSmartAiReply = (spokenQuery) => {
    if (marketInsights.length === 0) {
      return 'Market insights are currently loading from the analytics service. Please try again shortly.';
    }

    const q = (spokenQuery || '').toLowerCase().trim();
    const matchedCropKey = Object.keys(CROP_VISUALS).find((key) =>
      CROP_VISUALS[key].keywords.some((kw) => q.includes(kw.toLowerCase()))
    );

    if (matchedCropKey) {
      const insight = getCropInsight(matchedCropKey);
      const visual = getCropVisual(matchedCropKey);
      const cropLabel = visual.names[lang] || matchedCropKey;
      if (lang === 'te') {
        return `నేటి ${cropLabel} (${insight.market}) స్థానిక మార్కెట్ ధర ₹${insight.mandiRate}/కిలో. డైరెక్ట్ బయ్యర్ పూల్ ద్వారా అమ్మితే ₹${insight.directRate}/కిలో వస్తుంది — ప్రతి 100 కిలోలకు ₹${insight.netGainPerQuintal} అదనపు లాభం!`;
      }
      if (lang === 'hi') {
        return `आज ${cropLabel} (${insight.market}) का मंडी भाव ₹${insight.mandiRate}/किलो है। सीधे खरीदार को बेचने पर ₹${insight.directRate}/किलो मिलेगा — प्रति 100 किलो ₹${insight.netGainPerQuintal} अतिरिक्त लाभ!`;
      }
      return `Today's ${cropLabel} (${insight.market}) benchmark is ₹${insight.mandiRate}/kg. Selling via direct buyer pool yields ₹${insight.directRate}/kg — ₹${insight.netGainPerQuintal} net gain per quintal.`;
    }

    const summary = marketInsights
      .map((c) => `${getCropVisual(c.crop).names[lang] || c.crop}: ₹${c.mandiRate}/kg`)
      .join(', ');
    if (lang === 'te') {
      return `నేటి మార్కెట్ ధరలు — ${summary}. ఏదైనా పంట పేరు (ఉదా: టమాటా, ఉల్లి, మిర్చి) అడగండి.`;
    }
    return `Current regional benchmarks — ${summary}. Ask about any crop for pool profit insights.`;
  };

  const processAssistantQuery = (queryText) => {
    if (!queryText.trim()) return;
    setAiTranscript(queryText);
    const reply = generateSmartAiReply(queryText);
    setAiReply(reply);
    speakText(reply);
  };

  const handleVoiceAssistant = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      processAssistantQuery(lang === 'te' ? 'టమాటా ధర ఎంత' : 'Tomato price today');
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = activeLangObj.speech;
    setIsListening(true);
    recognition.onresult = (e) => {
      processAssistantQuery(e.results[0][0].transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  // ==================== VISION ANALYZER WITH CROP MISMATCH & QUALITY CHECK ====================
  const analyzeProduceImage = (imageSrc, selectedCrop) =>
    new Promise((resolve) => {
      if (!imageSrc) {
        resolve({
          mismatch: true,
          mismatchMessage: 'Please upload a clear harvest photo before generating a quality certificate.',
        });
        return;
      }

      const img = new Image();
      img.crossOrigin = 'Anonymous';
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const size = 96;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, size, size);

        const { data } = ctx.getImageData(0, 0, size, size);
        let producePixels = 0;
        let rotOrMoldPixels = 0;
        let vibrantFreshPixels = 0;

        let redPixels = 0;
        let greenPixels = 0;
        let yellowPixels = 0;
        let brownTanPixels = 0;
        let purplePinkPixels = 0;

        for (let y = 0; y < size; y++) {
          for (let x = 0; x < size; x++) {
            const i = (y * size + x) * 4;
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];

            if (r > 215 && g > 215 && b > 215) continue;

            producePixels++;

            const maxC = Math.max(r, g, b);
            const minC = Math.min(r, g, b);
            const sat = maxC === 0 ? 0 : (maxC - minC) / maxC;
            const brightness = (r + g + b) / 3;

            if (r > g + 35 && r > b + 35 && g < r * 0.72) {
              if (b > g + 10) {
                purplePinkPixels++;
              } else {
                redPixels++;
              }
            } else if (g > r + 8 && g > b + 12 && sat >= 0.25) {
              greenPixels++;
            } else if (r > 150 && g > 130 && b < 110 && Math.abs(r - g) < 55 && sat >= 0.35) {
              yellowPixels++;
            } else if (r > g && g >= b && brightness >= 70 && brightness <= 205) {
              brownTanPixels++;
            }

            const isVibrantSkin = sat >= 0.42 && (r - b > 45 || g - b > 30);
            const isHealthyGreen = g > r + 8 && g > b + 12 && sat >= 0.3;
            const isHealthyTan =
              (selectedCrop === 'Potato' || selectedCrop === 'Onion') &&
              r > b + 15 &&
              brightness >= 95 &&
              brightness <= 200;

            const isDarkRot = brightness < 60 && sat < 0.55;
            const isFungalMold = sat < 0.22 && brightness >= 65 && brightness <= 205;

            if (isDarkRot || isFungalMold) {
              rotOrMoldPixels++;
            } else if (isVibrantSkin || isHealthyGreen || isHealthyTan) {
              vibrantFreshPixels++;
            }
          }
        }

        const total = Math.max(producePixels, 1);
        const redPct = (redPixels / total) * 100;
        const greenPct = (greenPixels / total) * 100;
        const yellowPct = (yellowPixels / total) * 100;
        const brownPct = (brownTanPixels / total) * 100;
        const purplePct = (purplePinkPixels / total) * 100;

        let detectedCrop = 'Unknown Produce';
        if (redPct >= 28 && redPct > greenPct && redPct > brownPct) {
          detectedCrop = 'Tomato (Red Produce)';
        } else if (greenPct >= 28 && greenPct > redPct && greenPct > brownPct) {
          detectedCrop = 'Green Chilli / Leafy Produce';
        } else if (yellowPct >= 26 && yellowPct > redPct) {
          detectedCrop = 'Banana (Yellow Produce)';
        } else if (purplePct >= 20) {
          detectedCrop = 'Onion (Red/Purple Bulb)';
        } else if (brownPct >= 30) {
          detectedCrop = 'Potato / Brown Bulb Produce';
        }

        let isMismatch = false;
        if (selectedCrop === 'Tomato' && redPct < 18 && (brownPct > 25 || greenPct > 25 || yellowPct > 22)) {
          isMismatch = true;
        } else if (selectedCrop === 'Green Chilli' && greenPct < 18 && (redPct > 22 || brownPct > 25 || yellowPct > 22)) {
          isMismatch = true;
        } else if (selectedCrop === 'Banana (Robusta)' && yellowPct < 15 && greenPct < 20 && (redPct > 20 || brownPct > 30)) {
          isMismatch = true;
        } else if (selectedCrop === 'Potato' && (redPct > 24 || greenPct > 24)) {
          isMismatch = true;
        } else if (selectedCrop === 'Onion' && (greenPct > 28 || yellowPct > 25)) {
          isMismatch = true;
        }

        if (isMismatch) {
          resolve({
            mismatch: true,
            mismatchMessage: `Crop Mismatch Detected: You selected "${selectedCrop}", but the uploaded photo appears to be ${detectedCrop}. Please select the matching crop variety or upload a valid ${selectedCrop} photo.`,
          });
          return;
        }

        const rotRatio = (rotOrMoldPixels / total) * 100;
        const freshRatio = (vibrantFreshPixels / total) * 100;

        if (rotRatio >= 12 || freshRatio < 65) {
          const score = Math.max(18, Math.min(44, Math.round(52 - rotRatio * 1.1)));
          resolve({
            mismatch: false,
            grade: 'Grade C (Rotten / Mold Detected)',
            freshnessScore: score,
            rotPct: Number(rotRatio.toFixed(1)),
            shelfLifeDays: 1,
            priceMultiplier: 0.55,
            note: 'Surface blemishes or decay detected — processing grade only',
          });
        } else if (rotRatio >= 5 || freshRatio < 80) {
          const score = Math.round(83 - rotRatio * 0.6);
          resolve({
            mismatch: false,
            grade: 'Grade B',
            freshnessScore: score,
            rotPct: Number(rotRatio.toFixed(1)),
            shelfLifeDays: 3,
            priceMultiplier: 0.92,
            note: 'Minor surface variation — suitable for regional retail dispatch',
          });
        } else {
          const score = Math.min(98, Math.round(90 + freshRatio * 0.08));
          resolve({
            mismatch: false,
            grade: 'Grade A',
            freshnessScore: score,
            rotPct: Number(rotRatio.toFixed(1)),
            shelfLifeDays: 6,
            priceMultiplier: 1.12,
            note: `Verified ${selectedCrop} visual signature & firm skin — retail grade certified`,
          });
        }
      };

      img.onerror = () =>
        resolve({
          mismatch: true,
          mismatchMessage: 'Unable to read the uploaded image. Please choose a valid JPG or PNG harvest photo.',
        });

      img.src = imageSrc;
    });

  // ==================== FARMER AI SCAN & PUBLISH PRODUCE ====================
  const handleFarmerScanAndList = async (e) => {
    e.preventDefault();
    setScanError('');

    if (!previewUrl) {
      setScanError('Please upload a harvest photo first. Certification requires visual produce verification.');
      return;
    }

    const fallbackInsight = getCropInsight(scanCrop);
    const effectiveLocal = Number(localRate) || fallbackInsight?.mandiRate || 32;
    const effectiveDirect = Number(directRate) || fallbackInsight?.directRate || 41;

    setAnalyzing(true);

    const vision = await analyzeProduceImage(previewUrl, scanCrop);

    if (vision.mismatch) {
      setAnalyzing(false);
      setAiResult(null);
      setScanError(vision.mismatchMessage);
      return;
    }

    const qty = Math.max(1, Number(scanQty) || 100);
    const certRate = Math.max(5, Math.round(effectiveDirect * vision.priceMultiplier));
    const localNet = effectiveLocal * qty;
    const soloNet = Math.max(0, Math.round((certRate - 5.5) * qty));
    const pooledNet = Math.max(0, Math.round((certRate - 1.5) * qty));
    const certId = `RV-${scanCrop.slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newListing = {
      id: Date.now(),
      farmer_name: farmProfile.name,
      village: farmProfile.location,
      crop: scanCrop,
      quantity_kg: qty,
      grade: vision.grade,
      price_per_kg: certRate,
      certificate_id: certId,
      status: 'AVAILABLE',
    };

    updateSharedListings((prev) => [newListing, ...prev]);

    try {
      await axios.post(`${API_URL}/api/connect/listings`, newListing, { timeout: 2500 });
    } catch {}

    setAiResult({
      verified_crop: scanCrop,
      grade: vision.grade,
      freshness_score: vision.freshnessScore,
      rot_pct: vision.rotPct,
      quality_note: vision.note,
      certificate_id: certId,
      certified_price_per_kg: certRate,
      shelf_life_days: vision.shelfLifeDays,
      local_net_total: localNet,
      solo_remote_net_total: soloNet,
      pooled_remote_net_total: pooledNet,
    });

    setPublishBanner(`${qty} kg ${scanCrop} (${vision.grade}) published live to Enterprise Buyer Marketplace!`);
    setTimeout(() => setPublishBanner(''), 5000);
    setAnalyzing(false);
  };

  // ==================== ORDER COORDINATION ACTIONS ====================
  const handleSendOrderRequest = async (e) => {
    e.preventDefault();
    if (!requestModalListing) return;

    const payload = normalizeOrder({
      id: Date.now(),
      listing_id: requestModalListing.id,
      crop: requestModalListing.crop,
      quantity_kg: Number(reqQty),
      offered_price: Number(reqPrice),
      agreed_price: Number(reqPrice),
      delivery_date: reqDate,
      farmer_name: requestModalListing.farmer_name,
      farmer_village: requestModalListing.village,
      buyer_name: currentUser.name,
      buyer_city: currentUser.location || 'Vijayawada',
      stage: 'Requested',
      history_category: 'ACTIVE',
      last_offer_by: 'buyer',
      negotiation_note: reqNote || `Offered ₹${reqPrice}/kg`,
      payment_status: 'UNPAID',
      messages: [
        {
          id: 1,
          sender_role: 'buyer',
          sender_name: currentUser.name,
          message: `Requested ${reqQty} kg ${requestModalListing.crop} @ ₹${reqPrice}/kg (Delivery: ${reqDate})`,
        },
      ],
    });

    updateSharedOrders((prev) => [payload, ...prev]);

    try {
      await axios.post(`${API_URL}/api/connect/orders`, payload, { timeout: 2500 });
    } catch {}

    setRequestModalListing(null);
    setReqNote('');
    setBuyerTab('orders');
  };

  const handleOrderRespond = async (orderId, action, counterPrice = null) => {
    updateSharedOrders((prev) =>
      prev.map((o) => {
        if (String(o.id) !== String(orderId)) return o;
        if (action === 'ACCEPT') return { ...o, stage: 'Payment Pending', agreed_price: o.offered_price };
        if (action === 'COUNTER') {
          return {
            ...o,
            offered_price: Number(counterPrice),
            agreed_price: Number(counterPrice),
            last_offer_by: currentUser.role,
            negotiation_note: `Counter-offer ₹${counterPrice}/kg by ${currentUser.name}`,
          };
        }
        return {
          ...o,
          stage: action === 'REJECT' ? 'Rejected' : 'Cancelled',
          history_category: action === 'REJECT' ? 'REJECTED' : 'CANCELLED',
        };
      })
    );

    try {
      await axios.patch(
        `${API_URL}/api/connect/orders/${orderId}/respond`,
        {
          action,
          actor_role: currentUser.role,
          actor_name: currentUser.name,
          counter_price: counterPrice ? Number(counterPrice) : null,
        },
        { timeout: 2500 }
      );
    } catch {}
  };

  const handleAdvanceStage = async (orderId, nextStage, pickupSlot = null) => {
    updateSharedOrders((prev) =>
      prev.map((o) => {
        if (String(o.id) !== String(orderId)) return o;
        return {
          ...o,
          stage: nextStage,
          pickup_slot: pickupSlot || o.pickup_slot,
          payment_status:
            nextStage === 'Confirmed'
              ? 'ESCROW_PAID'
              : nextStage === 'Completed'
              ? 'SETTLED_TO_FARMER_UPI'
              : o.payment_status,
          transaction_id:
            nextStage === 'Confirmed' && !o.transaction_id
              ? `TXN-RV-${Date.now().toString().slice(-6)}`
              : o.transaction_id,
          history_category: nextStage === 'Completed' ? 'COMPLETED' : o.history_category,
        };
      })
    );

    try {
      await axios.patch(
        `${API_URL}/api/connect/orders/${orderId}/stage`,
        {
          next_stage: nextStage,
          actor_role: currentUser.role,
          actor_name: currentUser.name,
          pickup_slot: pickupSlot,
        },
        { timeout: 2500 }
      );
    } catch {}
  };

  const handleSendChat = async (e) => {
    e.preventDefault();
    if (!selectedOrderForChat || (!chatText.trim() && !chatImage)) return;
    const msg = {
      id: Date.now(),
      sender_role: currentUser.role,
      sender_name: currentUser.name,
      message: chatText,
      image_data: chatImage,
    };
    updateSharedOrders((prev) =>
      prev.map((o) =>
        String(o.id) === String(selectedOrderForChat.id)
          ? { ...o, messages: [...(o.messages || []), msg] }
          : o
      )
    );
    setSelectedOrderForChat((prev) => ({ ...prev, messages: [...(prev.messages || []), msg] }));

    try {
      await axios.post(`${API_URL}/api/connect/orders/${selectedOrderForChat.id}/chat`, msg, { timeout: 2500 });
    } catch {}

    setChatText('');
    setChatImage(null);
  };

  const handleResetDemoState = () => {
    localStorage.removeItem('agrisync_shared_orders');
    localStorage.removeItem('agrisync_shared_listings');
    setOrders([]);
    setListings([]);
    fetchMarketInsights(true);
  };

  if (!currentUser) {
    return (
      <LoginPage
        onLoginSuccess={(user) => setCurrentUser(user)}
        lang={lang}
        setLang={setLang}
      />
    );
  }

  const role = currentUser.role || 'farmer';
  const unreadCount = notifications.filter((n) => !n.is_read).length;

  const filteredListings = listings.filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.crop.toLowerCase().includes(q) ||
      item.farmer_name.toLowerCase().includes(q) ||
      item.village.toLowerCase().includes(q)
    );
  });

  const getNextStageAction = (order) => {
    if (order.stage === 'Payment Pending' && role === 'buyer') {
      return { label: 'Pay Escrow & Confirm Order', next: 'Confirmed' };
    }
    if (order.stage === 'Confirmed' && (role === 'farmer' || role === 'logistics')) {
      return { label: 'Schedule Pickup (Tomorrow 7:00 AM)', next: 'Pickup Scheduled', slot: 'Tomorrow, 7:00 AM' };
    }
    if (order.stage === 'Pickup Scheduled' && (role === 'farmer' || role === 'logistics')) {
      return { label: 'Dispatch Vehicle (Mark In Transit)', next: 'In Transit' };
    }
    if (order.stage === 'In Transit' && (role === 'buyer' || role === 'logistics')) {
      return { label: 'Confirm Delivery Received', next: 'Delivered' };
    }
    if (order.stage === 'Delivered' && role === 'buyer') {
      return { label: 'Release Payment & Complete Order', next: 'Completed' };
    }
    return null;
  };

  // ==================== HUB-AND-SPOKE REGIONAL ROUTE MAP BUILDER ====================
  const renderSharedPoolRouteMap = () => {
    const cluster = REGIONAL_CLUSTERS[selectedClusterId] || REGIONAL_CLUSTERS.vijayawada;

    const clusterKeywords = {
      vijayawada: ['agiripalli', 'vijayawada', 'gannavaram', 'kankipadu'],
      nuzvid: ['nuzvid', 'hanuman', 'eluru'],
      guntur: ['guntur', 'tenali', 'mangalagiri'],
      rajahmundry: ['rajahmundry', 'kovvur', 'ravulapalem'],
    }[cluster.id] || [];

    const matchingLiveOrders = orders.filter(
      (o) =>
        (o.history_category || 'ACTIVE') === 'ACTIVE' &&
        clusterKeywords.some((kw) => (o.farmer_village || '').toLowerCase().includes(kw))
    );

    const routeStops =
      matchingLiveOrders.length > 0
        ? matchingLiveOrders.map((o, idx) => {
            const base = cluster.defaultStops[idx % cluster.defaultStops.length];
            return {
              id: String(o.id),
              orderRef: `#${String(o.id).slice(-4)}`,
              farmer: o.farmer_name,
              village: o.farmer_village,
              crop: o.crop,
              qty: Number(o.quantity_kg) || 100,
              stage: o.stage,
              buyer: o.buyer_name,
              buyerCity: o.buyer_city,
              lat: base.lat + (idx % 2 === 0 ? 0 : 0.012),
              lng: base.lng + (idx % 2 === 0 ? 0 : 0.014),
              eta: base.eta,
              km: base.km,
            };
          })
        : cluster.defaultStops;

    const destinationNode = cluster.destination;
    const totalLoadKg = routeStops.reduce((sum, s) => sum + s.qty, 0);
    const capacityPct = Math.min(100, Math.round((totalLoadKg / cluster.capacityKg) * 100));
    const totalFreightSaved = Math.round(totalLoadKg * 4.0);
    const activeStopDetail = routeStops.find((s) => s.id === selectedRouteStopId) || routeStops[0];

    return (
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-2xs space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
              Select Regional Pickup Cluster
            </span>
            <p className="text-xs text-slate-500 mt-0.5">
              Each cluster operates a dedicated refrigerated milk-run truck for local village pickups
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {Object.values(REGIONAL_CLUSTERS).map((c) => {
              const active = c.id === selectedClusterId;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setSelectedClusterId(c.id);
                    setSelectedRouteStopId(null);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                    active
                      ? 'bg-slate-900 text-white border-slate-900 shadow-2xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50 hover:border-emerald-300'
                  }`}
                >
                  {c.name.split(' Cluster')[0]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Cluster Reefer Truck</span>
              <Truck className="w-4 h-4 text-amber-600" />
            </div>
            <p className="text-base font-extrabold text-slate-900 mt-1">{cluster.truckNo}</p>
            <p className="text-[11px] text-emerald-700 font-semibold mt-0.5">{cluster.vehicleModel}</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Cluster Load Capacity</span>
              <Gauge className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-base font-extrabold text-slate-900 mt-1">
              {totalLoadKg.toLocaleString()} / {cluster.capacityKg.toLocaleString()} kg
            </p>
            <div className="w-full h-1.5 bg-slate-200 rounded-full mt-2 overflow-hidden">
              <div
                className="h-full bg-emerald-600 rounded-full transition-all"
                style={{ width: `${capacityPct}%` }}
              />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Local Milk-Run Distance</span>
              <Route className="w-4 h-4 text-indigo-600" />
            </div>
            <p className="text-base font-extrabold text-slate-900 mt-1">
              {cluster.distanceKm} km • {cluster.duration}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">{cluster.district}</p>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
            <div className="flex items-center justify-between text-xs font-semibold text-emerald-800">
              <span>Cluster Freight Savings</span>
              <Wallet className="w-4 h-4 text-emerald-700" />
            </div>
            <p className="text-base font-extrabold text-emerald-800 mt-1">
              ₹{totalFreightSaved.toLocaleString()} Saved
            </p>
            <p className="text-[11px] text-emerald-700 font-medium mt-0.5">₹1.5/kg pooled vs ₹5.5/kg solo</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <RealCorridorLeafletMap
            cluster={cluster}
            routeStops={routeStops}
            destinationNode={destinationNode}
            activeStopDetail={activeStopDetail}
            onSelectStop={(id) => setSelectedRouteStopId(id)}
          />

          <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between pb-2.5 border-b border-slate-200/80">
                <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                  <MapIcon className="w-3.5 h-3.5 text-emerald-600" /> {cluster.id.toUpperCase()} Waypoints
                </h3>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                  {routeStops.length} Stops
                </span>
              </div>

              <div className="mt-3 space-y-2.5 max-h-60 overflow-y-auto pr-1">
                {routeStops.map((stop, idx) => {
                  const selected = activeStopDetail?.id === stop.id;
                  return (
                    <button
                      key={stop.id}
                      type="button"
                      onClick={() => setSelectedRouteStopId(stop.id)}
                      className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                        selected
                          ? 'bg-white border-emerald-500 shadow-2xs'
                          : 'bg-white/70 border-slate-200/80 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-slate-900">
                          Stop {idx + 1}: {stop.village.split(',')[0]}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                          {stop.stage}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1">
                        {localizeText(stop.farmer, lang)} • <b>{getCropVisual(stop.crop).names[lang] || stop.crop} ({stop.qty} kg)</b>
                      </p>
                      <p className="text-[10px] text-slate-400 mt-0.5">
                        GPS: {stop.lat.toFixed(3)}°N, {stop.lng.toFixed(3)}°E • ETA {stop.eta}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {activeStopDetail && (
              <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1.5">
                <p className="text-[11px] font-bold text-emerald-700">Selected Farm-Gate GPS Pin</p>
                <p className="text-xs font-extrabold text-slate-900">
                  {localizeText(activeStopDetail.farmer, lang)} ({localizeText(activeStopDetail.village, lang)})
                </p>
                <p className="text-[11px] text-slate-600">
                  Cargo: <b>{activeStopDetail.qty} kg {getCropVisual(activeStopDetail.crop).names[lang] || activeStopDetail.crop}</b> → {activeStopDetail.buyer}
                </p>
                <p className="text-[10px] font-semibold text-slate-500">
                  Shared Freight: ₹{Math.round(activeStopDetail.qty * 1.5)} (Saved ₹{Math.round(activeStopDetail.qty * 4)})
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderOrderCoordinationCards = () => {
    const filteredOrders = orders.filter((o) => {
      const cat = o.history_category || 'ACTIVE';
      return historyFilter === 'ALL' ? true : cat === historyFilter;
    });

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs">
          <div className="flex items-center gap-1.5 flex-wrap">
            {[
              { id: 'ALL', label: t.allOrders },
              { id: 'ACTIVE', label: t.activeOrders },
              { id: 'COMPLETED', label: t.completed },
              { id: 'REJECTED', label: t.rejected },
              { id: 'CANCELLED', label: t.cancelled },
            ].map((tab) => {
              const count =
                tab.id === 'ALL'
                  ? orders.length
                  : orders.filter((o) => (o.history_category || 'ACTIVE') === tab.id).length;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setHistoryFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    historyFilter === tab.id
                      ? 'bg-slate-900 text-white shadow-2xs'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {tab.label} <span className="opacity-70">({count})</span>
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-2">
            {lastSyncedTime && (
              <span className="text-[11px] font-semibold text-slate-500 px-3 py-1 rounded-full bg-slate-50 border border-slate-200/70">
                Benchmarks updated {lastSyncedTime}
              </span>
            )}
            <button
              type="button"
              onClick={handleResetDemoState}
              className="text-[11px] font-bold text-slate-600 hover:text-rose-600 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 transition-all cursor-pointer"
            >
              {t.resetDemo}
            </button>
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200/80 p-14 text-center shadow-2xs">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
              <PackageCheck className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-slate-800">{t.noOrdersFound}</p>
            <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
              {role === 'buyer'
                ? 'Browse verified farm produce in the marketplace to send a direct purchase order.'
                : role === 'logistics'
                ? 'Confirmed harvest pickups scheduled for village cluster dispatch will appear here.'
                : 'Open Enterprise Buyer in another tab of this browser and submit an offer to see it here immediately.'}
            </p>
          </div>
        ) : (
          filteredOrders.map((rawOrder) => {
            const order = normalizeOrder(rawOrder);
            const cat = order.history_category;
            const currentStageIdx = ORDER_STAGES.indexOf(order.stage);
            const isNegotiable = order.stage === 'Requested' && cat === 'ACTIVE';
            const canRespondToOffer = isNegotiable && order.last_offer_by !== role && role !== 'logistics';
            const nextAction = getNextStageAction(order);
            const totalValue = Math.round(order.quantity_kg * order.agreed_price);
            const visual = getCropVisual(order.crop);
            const insight = getCropInsight(order.crop);

            return (
              <div
                key={order.id}
                className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-2xs hover:shadow-md transition-all space-y-5"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-100">
                  <div className="flex items-start gap-3.5">
                    <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center text-2xl shrink-0 ${visual.accent}`}>
                      {visual.emoji}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[11px] font-bold bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-md">
                          #{String(order.id).slice(-4)}
                        </span>
                        <h3 className="text-base font-bold text-slate-900">
                          {visual.names[lang] || order.crop} • {order.quantity_kg} kg
                        </h3>
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                          {order.stage}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <span>Farmer: <b className="text-slate-700">{localizeText(order.farmer_name, lang)}</b> ({localizeText(order.farmer_village, lang)})</span>
                        <span>•</span>
                        <span>Buyer: <b className="text-slate-700">{order.buyer_name}</b></span>
                        <span>•</span>
                        <span>Delivery: <b className="text-slate-700">{order.delivery_date}</b></span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right bg-slate-50 border border-slate-200/80 px-4 py-2 rounded-2xl">
                      {insight && (
                        <p className="text-[10px] font-semibold text-slate-500">
                          Benchmark ₹{insight.mandiRate}/kg • Agreed Deal
                        </p>
                      )}
                      <p className="text-base font-extrabold text-emerald-700">
                        ₹{order.agreed_price}/kg <span className="text-xs font-semibold text-slate-500">(₹{totalValue.toLocaleString()})</span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedOrderForChat(order)}
                      className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white px-4 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4 text-emerald-400" />
                      <span>Chat ({order.messages?.length || 0})</span>
                    </button>
                  </div>
                </div>

                {cat !== 'REJECTED' && cat !== 'CANCELLED' && (
                  <div className="overflow-x-auto pb-1">
                    <div className="grid grid-cols-8 min-w-[680px] gap-2">
                      {ORDER_STAGES.map((st, idx) => {
                        const done = idx <= currentStageIdx;
                        const active = idx === currentStageIdx;
                        return (
                          <div key={st} className="flex flex-col items-center text-center">
                            <div
                              className={`w-full h-2 rounded-full mb-2 transition-all ${
                                active
                                  ? 'bg-emerald-500 ring-4 ring-emerald-500/20'
                                  : done
                                  ? 'bg-emerald-600'
                                  : 'bg-slate-200'
                              }`}
                            />
                            <span
                              className={`text-[10px] font-bold leading-tight ${
                                active ? 'text-emerald-700' : done ? 'text-slate-700' : 'text-slate-400'
                              }`}
                            >
                              {st}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {isNegotiable && (
                  <div className="bg-amber-50/70 border border-amber-200/90 rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold text-amber-950">
                        {canRespondToOffer
                          ? `Price Proposal: ${order.last_offer_by === 'buyer' ? 'Buyer' : 'Farmer'} offered ₹${order.offered_price}/kg`
                          : `Awaiting ${order.last_offer_by === 'farmer' ? 'Buyer' : 'Farmer'} response to ₹${order.offered_price}/kg`}
                      </p>
                      {order.negotiation_note && <p className="text-xs text-amber-800 mt-0.5">{order.negotiation_note}</p>}
                    </div>

                    {canRespondToOffer && (
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleOrderRespond(order.id, 'ACCEPT')}
                          className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> Accept ₹{order.offered_price}/kg
                        </button>

                        <div className="flex items-center bg-white border border-slate-300 rounded-xl overflow-hidden">
                          <input
                            type="number"
                            placeholder="Counter ₹"
                            value={counterPrices[order.id] || ''}
                            onChange={(e) => setCounterPrices({ ...counterPrices, [order.id]: e.target.value })}
                            className="w-24 px-3 py-2 text-xs font-bold focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => counterPrices[order.id] && handleOrderRespond(order.id, 'COUNTER', counterPrices[order.id])}
                            className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3 py-2 cursor-pointer"
                          >
                            Counter
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleOrderRespond(order.id, 'REJECT')}
                          className="flex items-center gap-1 bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold px-3 py-2 rounded-xl cursor-pointer"
                        >
                          <XCircle className="w-3.5 h-3.5" /> Reject
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {cat === 'ACTIVE' && !isNegotiable && (
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex items-center gap-2.5 text-xs text-slate-600">
                      {order.pickup_slot && (
                        <span className="font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                          Pickup: {order.pickup_slot}
                        </span>
                      )}
                      <span className="bg-slate-100 px-3 py-1 rounded-full font-medium">
                        Escrow: <b className="text-slate-800">{order.payment_status}</b>
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {order.transaction_id && (
                        <button
                          type="button"
                          onClick={() => setReceiptOrder(order)}
                          className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-4 py-2 rounded-xl cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" /> Receipt
                        </button>
                      )}

                      {nextAction && (
                        <button
                          type="button"
                          onClick={() => handleAdvanceStage(order.id, nextAction.next, nextAction.slot || null)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-2xs transition-all cursor-pointer"
                        >
                          {nextAction.label} →
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#f6f8f7] text-slate-900 pb-24 antialiased">
      {/* ==================== TOP NAVIGATION HEADER ==================== */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-emerald-600 p-2 rounded-xl text-white shadow-2xs">
              <Sprout className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base tracking-tight text-slate-900">{t.brandName}</span>
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 px-2 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> {t.liveAnalytics}
                </span>
              </div>
              <span className="block text-[11px] font-medium text-slate-500">
                {role === 'farmer' ? t.producerWorkspace : role === 'buyer' ? t.enterpriseProcurement : t.fleetTelemetry}
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center flex-1 max-w-md mx-4 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-100/80 text-xs font-medium focus:bg-white focus:border-emerald-500 border border-transparent focus:outline-none transition-all"
            />
          </div>

          <div className="flex items-center gap-2">
            <div ref={langRef} className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((p) => !p)}
                className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200/70 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-emerald-600" />
                <span>{activeLangObj.native}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>
              {langMenuOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white rounded-2xl shadow-lg border border-slate-200 py-1.5 z-50">
                  {LANGUAGES.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => {
                        setLang(item.code);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full px-3.5 py-2 text-left text-xs flex items-center justify-between cursor-pointer ${
                        item.code === lang ? 'bg-emerald-50 text-emerald-700 font-bold' : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{item.native}</span>
                      {item.code === lang && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div ref={notifRef} className="relative">
              <button
                type="button"
                onClick={async () => {
                  setNotifOpen((p) => !p);
                  if (unreadCount > 0) {
                    try {
                      await axios.post(`${API_URL}/api/connect/notifications/read`, { role });
                      syncBackend();
                    } catch {}
                  }
                }}
                className="relative p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/70 text-slate-700 cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="w-2 h-2 rounded-full bg-emerald-500 absolute top-2 right-2" />
                )}
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-lg border border-slate-200 p-4 z-50">
                  <p className="text-xs font-bold text-slate-900 pb-2 border-b border-slate-100">{t.notifications}</p>
                  <div className="divide-y divide-slate-100">
                    {notifications.length === 0 ? (
                      <div className="py-3 text-xs text-slate-500">{t.noAlerts}</div>
                    ) : (
                      notifications.map((n) => (
                        <div key={n.id} className="py-2.5 text-xs">
                          <p className="font-semibold text-slate-900">{n.title}</p>
                          <p className="text-slate-500">{n.body}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => role === 'farmer' && setFarmerTab('profile')}
              className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200/70 text-slate-800 px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer"
            >
              <User className="w-3.5 h-3.5 text-emerald-600" />
              <span className="hidden sm:inline">{localizeText(currentUser.name, lang)}</span>
            </button>

            <button
              type="button"
              onClick={() => setCurrentUser(null)}
              title="Sign Out"
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* PROCESSED MARKET BENCHMARK BAR */}
        <div className="bg-slate-900 text-slate-200 text-[11px] py-1.5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4 overflow-x-auto whitespace-nowrap">
            <span className="font-bold text-emerald-400 flex items-center gap-1.5 shrink-0">
              <BarChart3 className="w-3.5 h-3.5" /> {t.regionalBenchmarks}
            </span>
            {isLoadingInsights ? (
              <span className="text-slate-400 flex items-center gap-1.5">
                <Loader2 className="w-3 h-3 animate-spin" /> Processing market analytics...
              </span>
            ) : marketInsights.length === 0 ? (
              <span className="text-amber-300">Market benchmarks unavailable</span>
            ) : (
              <div className="flex items-center gap-5">
                {marketInsights.map((c) => {
                  const visual = getCropVisual(c.crop);
                  return (
                    <span key={c.crop} className="flex items-center gap-1.5">
                      <span>{visual.emoji} {visual.names[lang] || c.crop} ({c.market}):</span>
                      <b className="text-white">₹{c.mandiRate}/kg</b>
                      <span className="text-emerald-400 font-semibold">→ Direct ₹{c.directRate}/kg</span>
                    </span>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* ROLE SUB-NAVIGATION */}
        {role === 'farmer' && (
          <div className="bg-white border-t border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-1.5 overflow-x-auto">
              {[
                { id: 'scanner', label: t.tabScanner, icon: Camera },
                { id: 'prices', label: t.tabPrices, icon: TrendingUp },
                { id: 'buyers', label: t.tabBuyers, icon: Truck },
                { id: 'orders', label: `${t.tabOrders} (${orders.length})`, icon: PackageCheck },
                { id: 'earnings', label: t.tabEarnings, icon: CreditCard },
                { id: 'profile', label: t.tabProfile, icon: User },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFarmerTab(item.id)}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                      farmerTab === item.id
                        ? 'bg-emerald-600 text-white shadow-2xs'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {role === 'buyer' && (
          <div className="bg-white border-t border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-1.5 overflow-x-auto">
              {[
                { id: 'marketplace', label: `${t.buyerMarketplace} (${listings.length})`, icon: Sprout },
                { id: 'orders', label: `${t.buyerOrders} (${orders.length})`, icon: PackageCheck },
                { id: 'bulk', label: t.buyerBulk, icon: Layers },
                { id: 'payments', label: t.buyerPayments, icon: CreditCard },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setBuyerTab(item.id)}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                      buyerTab === item.id
                        ? 'bg-slate-900 text-white shadow-2xs'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {role === 'logistics' && (
          <div className="bg-white border-t border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setLogisticsTab('deliveries')}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-600 text-white"
              >
                <Navigation className="w-3.5 h-3.5" /> {t.fleetTelemetry} ({orders.length})
              </button>
            </div>
          </div>
        )}
      </header>

      {/* BACKEND ERROR / RETRY BANNER */}
      {apiError && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
          <div className="bg-rose-50 border border-rose-200 text-rose-900 px-4 py-3 rounded-2xl flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 font-medium">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{apiError}</span>
            </div>
            <button
              type="button"
              onClick={() => fetchMarketInsights(true)}
              className="flex items-center gap-1 font-bold text-rose-900 hover:underline shrink-0 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Retry Sync
            </button>
          </div>
        </div>
      )}

      {/* ==================== PORTAL 1: FARMER PORTAL ==================== */}
      {role === 'farmer' && (
        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          {publishBanner && (
            <div className="bg-emerald-600 text-white px-5 py-3.5 rounded-2xl shadow-md flex items-center justify-between text-xs font-bold">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{publishBanner}</span>
              </div>
              <button type="button" onClick={() => setPublishBanner('')} className="opacity-80 hover:opacity-100 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {farmerTab === 'scanner' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs">
                  <p className="text-[11px] font-semibold text-slate-500">{t.producerAccount}</p>
                  <p className="text-base font-extrabold text-slate-900 mt-1 truncate">
                    {localizeText(farmProfile.name, lang)}
                  </p>
                  <p className="text-[11px] text-emerald-700 font-medium mt-0.5">
                    {localizeText(farmProfile.location, lang)}
                  </p>
                </div>
                <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs">
                  <p className="text-[11px] font-semibold text-slate-500">{t.avgDirectUplift}</p>
                  {isLoadingInsights ? (
                    <div className="h-6 w-24 bg-slate-100 animate-pulse rounded mt-1.5" />
                  ) : (
                    <div className="flex items-baseline gap-2 mt-1">
                      <p className="text-xl font-extrabold text-emerald-700">
                        {marketSummary ? `+${marketSummary.avgDirectUpliftPct}%` : '—'}
                      </p>
                      <span className="text-[11px] font-semibold text-emerald-600 flex items-center">
                        <ArrowUp className="w-3 h-3" /> {lang === 'te' ? 'స్థానిక మండీ కంటే' : 'vs local mandi'}
                      </span>
                    </div>
                  )}
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {lang === 'te' ? 'షేర్డ్ రవాణా ఖర్చు పోను' : 'Net after pooled freight'}
                  </p>
                </div>
                <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs">
                  <p className="text-[11px] font-semibold text-slate-500">{t.topMomentumCrop}</p>
                  {isLoadingInsights ? (
                    <div className="h-6 w-28 bg-slate-100 animate-pulse rounded mt-1.5" />
                  ) : (
                    <>
                      <p className="text-base font-extrabold text-slate-900 mt-1">
                        {marketSummary?.topPerformingCrop
                          ? (getCropVisual(marketSummary.topPerformingCrop).names[lang] || marketSummary.topPerformingCrop)
                          : '—'}
                      </p>
                      <p className="text-[11px] text-emerald-700 font-semibold mt-0.5">
                        {marketSummary
                          ? (lang === 'te'
                              ? `+${marketSummary.topPerformingGainPct}% డిమాండ్ సూచిక`
                              : `+${marketSummary.topPerformingGainPct}% demand index`)
                          : (lang === 'te' ? 'విశ్లేషణ కోసం వేచి ఉంది' : 'Awaiting analytics')}
                      </p>
                    </>
                  )}
                </div>
                <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs">
                  <p className="text-[11px] font-semibold text-slate-500">{t.activeLots}</p>
                  <p className="text-xl font-extrabold text-slate-900 mt-1">
                    {listings.length} {lang === 'te' ? 'ధృవీకరించబడినవి' : 'Certified'}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {orders.length} {lang === 'te' ? 'యాక్టివ్ కొనుగోలు డీల్స్' : 'active buyer deals'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-2xs">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-base font-bold text-slate-900">{t.tabScanner}</h2>
                    <span className="text-[11px] font-semibold bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">
                      {t.aiVisionVerified}
                    </span>
                  </div>

                  <form onSubmit={handleFarmerScanAndList} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">{t.cropVariety}</label>
                      <select
                        value={scanCrop}
                        onChange={(e) => {
                          setScanCrop(e.target.value);
                          setScanError('');
                          setAiResult(null);
                          const insight = getCropInsight(e.target.value);
                          if (insight) {
                            setLocalRate(insight.mandiRate);
                            setDirectRate(insight.directRate);
                          }
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-bold focus:border-emerald-500 focus:bg-white focus:outline-none"
                      >
                        {Object.keys(CROP_VISUALS).map((cropKey) => {
                          const v = getCropVisual(cropKey);
                          return (
                            <option key={cropKey} value={cropKey}>
                              {v.emoji} {v.names[lang] || cropKey}
                            </option>
                          );
                        })}
                      </select>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5">
                      <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/80">
                        <label className="block text-[10px] font-semibold text-slate-500 mb-1">{t.quantityKg}</label>
                        <input type="number" value={scanQty} onChange={(e) => setScanQty(e.target.value)} className="w-full bg-transparent font-bold text-sm focus:outline-none" />
                      </div>
                      <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/80">
                        <label className="block text-[10px] font-semibold text-slate-500 mb-1">{t.mandiRate}</label>
                        <input type="number" value={localRate} onChange={(e) => setLocalRate(e.target.value)} className="w-full bg-transparent font-bold text-sm focus:outline-none" />
                      </div>
                      <div className="bg-emerald-50/70 p-2.5 rounded-xl border border-emerald-200">
                        <label className="block text-[10px] font-semibold text-emerald-800 mb-1">{t.directRate}</label>
                        <input type="number" value={directRate} onChange={(e) => setDirectRate(e.target.value)} className="w-full bg-transparent font-bold text-sm text-emerald-800 focus:outline-none" />
                      </div>
                    </div>

                    <div>
                      <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 bg-slate-50/60 rounded-2xl p-5 cursor-pointer hover:border-emerald-400 hover:bg-emerald-50/30 transition-all">
                        {previewUrl ? (
                          <div className="relative w-full">
                            <img src={previewUrl} alt="Harvest" className="h-36 w-full rounded-xl object-cover" />
                            <span className="absolute bottom-2 right-2 bg-slate-900/80 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg">
                              {t.changePhoto}
                            </span>
                          </div>
                        ) : (
                          <>
                            <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-2">
                              <Camera className="w-5 h-5" />
                            </div>
                            <span className="text-xs font-bold text-slate-800">{t.uploadPhotoReq}</span>
                            <span className="text-[11px] text-slate-500 mt-0.5">{t.uploadPhotoSub}</span>
                          </>
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files[0];
                            if (f) {
                              setPreviewUrl(URL.createObjectURL(f));
                              setScanError('');
                              setAiResult(null);
                            }
                          }}
                        />
                      </label>
                    </div>

                    {scanError && (
                      <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-start gap-2 leading-relaxed">
                        <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                        <span>{scanError}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={analyzing || !previewUrl}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-bold text-sm py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-2xs transition-all cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      {analyzing
                        ? t.verifyingBtn
                        : !previewUrl
                        ? t.uploadToCertifyBtn
                        : t.certifyPublishBtn}
                    </button>
                  </form>
                </div>

                <div className="lg:col-span-7 space-y-5">
                  {aiResult ? (
                    <>
                      <div
                        className={`bg-white rounded-3xl border p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                          aiResult.grade.startsWith('Grade C')
                            ? 'border-rose-300'
                            : aiResult.grade === 'Grade B'
                            ? 'border-amber-300'
                            : 'border-emerald-300'
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className={`text-xs font-bold text-white px-3 py-1 rounded-full flex items-center gap-1 ${
                                aiResult.grade.startsWith('Grade C')
                                  ? 'bg-rose-600'
                                  : aiResult.grade === 'Grade B'
                                  ? 'bg-amber-600'
                                  : 'bg-emerald-600'
                              }`}
                            >
                              <Award className="w-3.5 h-3.5" /> {aiResult.grade}
                            </span>
                            <span className="text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-full">
                              Verified: {getCropVisual(aiResult.verified_crop).names[lang] || aiResult.verified_crop}
                            </span>
                            <span className="text-xs font-semibold bg-slate-100 text-slate-700 px-3 py-1 rounded-full">
                              {aiResult.certificate_id}
                            </span>
                            <span className="text-[11px] font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full">
                              Freshness: {aiResult.freshness_score}%
                            </span>
                          </div>
                          <p className="text-2xl font-extrabold text-slate-900 mt-3">
                            ₹{aiResult.certified_price_per_kg}
                            <span className="text-xs font-semibold text-slate-500">/kg Certified Ask</span>
                          </p>
                          <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-emerald-600" /> Estimated Freshness Window:{' '}
                            <b>
                              {aiResult.shelf_life_days} {aiResult.shelf_life_days === 1 ? 'Day' : 'Days'}
                            </b>
                          </p>
                          {aiResult.quality_note && (
                            <p className="text-[11px] font-medium text-slate-500 mt-1">{aiResult.quality_note}</p>
                          )}
                        </div>
                        <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 flex flex-col items-center shrink-0">
                          <QRCodeSVG value={`RV|${aiResult.certificate_id}|${aiResult.verified_crop}|${aiResult.grade}`} size={80} />
                          <span className="text-[9px] font-bold text-slate-500 mt-1.5">QUALITY QR</span>
                        </div>
                      </div>

                      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-2xs">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-sm font-bold text-slate-900">{t.netComparison}</h3>
                          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                            {t.recSharedPool}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                            <p className="text-xs font-semibold text-slate-500">{t.localMandi}</p>
                            <p className="text-xl font-extrabold text-slate-800 mt-1">₹{aiResult.local_net_total.toLocaleString()}</p>
                            <p className="text-[11px] text-slate-400 mt-0.5">Standard commission</p>
                          </div>
                          <div className="p-4 rounded-2xl bg-rose-50/50 border border-rose-200/80">
                            <p className="text-xs font-semibold text-rose-800">{t.soloTransport}</p>
                            <p className="text-xl font-extrabold text-rose-600 mt-1">₹{aiResult.solo_remote_net_total.toLocaleString()}</p>
                            <p className="text-[11px] text-rose-500 mt-0.5">Full vehicle freight</p>
                          </div>
                          <div className="p-4 rounded-2xl bg-emerald-50/70 border-2 border-emerald-500">
                            <p className="text-xs font-bold text-emerald-900">{t.sharedPoolTruck}</p>
                            <p className="text-xl font-extrabold text-emerald-700 mt-1">₹{aiResult.pooled_remote_net_total.toLocaleString()}</p>
                            <p className="text-[11px] font-semibold text-emerald-700 mt-0.5">
                              +₹{(aiResult.pooled_remote_net_total - aiResult.local_net_total).toLocaleString()} net gain
                            </p>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="bg-white rounded-3xl border border-slate-200/80 p-10 text-center shadow-2xs flex flex-col items-center justify-center h-full min-h-[300px]">
                      <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3.5">
                        <ShieldCheck className="w-7 h-7" />
                      </div>
                      <h3 className="text-base font-bold text-slate-900">{t.harvestCertTitle}</h3>
                      <p className="text-xs text-slate-500 max-w-sm mt-1.5 leading-relaxed">
                        {t.harvestCertDesc}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          {farmerTab === 'prices' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-2xs space-y-6">
              {isLoadingInsights ? (
                <div className="py-16 flex flex-col items-center justify-center text-slate-500 text-xs gap-2">
                  <Loader2 className="w-6 h-6 animate-spin text-emerald-600" />
                  <span>Loading 7-day price forecast...</span>
                </div>
              ) : !activeForecastInsight ? (
                <div className="py-12 text-center text-xs text-slate-500">
                  Price forecast data is currently unavailable.
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-base font-bold text-slate-900">{t.priceOutlookTitle}</h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {activeForecastInsight.market} Regional Hub • {activeForecastInsight.recommendation}
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <select
                        value={selectedForecastCrop}
                        onChange={(e) => setSelectedForecastCrop(e.target.value)}
                        className="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold"
                      >
                        {marketInsights.map((c) => {
                          const v = getCropVisual(c.crop);
                          return (
                            <option key={c.crop} value={c.crop}>
                              {v.emoji} {v.names[lang] || c.crop}
                            </option>
                          );
                        })}
                      </select>
                      <span className="text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 px-3.5 py-2 rounded-full">
                        +₹{activeForecastInsight.netGainPerQuintal}/quintal Direct Gain
                      </span>
                    </div>
                  </div>

                  <div className="h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={forecastChartData}>
                        <defs>
                          <linearGradient id="directFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#059669" stopOpacity={0.28} />
                            <stop offset="95%" stopColor="#059669" stopOpacity={0.0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis dataKey="day" tick={{ fontSize: 11, fontWeight: 600 }} />
                        <YAxis unit="₹" tick={{ fontSize: 11, fontWeight: 600 }} />
                        <Tooltip />
                        <Area type="monotone" dataKey="direct" name="Direct Pool (₹/kg)" stroke="#059669" fill="url(#directFill)" strokeWidth={2.5} />
                        <Area type="monotone" dataKey="mandi" name="Local Mandi (₹/kg)" stroke="#94a3b8" fill="transparent" strokeDasharray="4 4" strokeWidth={2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </>
              )}
            </div>
          )}

          {farmerTab === 'buyers' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-2xs">
              <h2 className="text-base font-bold text-slate-900 mb-4">{t.activeBuyersTitle}</h2>
              {nearbyBuyersList.length === 0 ? (
                <p className="text-xs text-slate-500 py-8 text-center">Loading active regional procurement hubs...</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {nearbyBuyersList.map((b) => {
                    const booked = bookedTrucks.includes(b.id);
                    return (
                      <div key={b.id} className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-sm transition-all flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                              {b.distance}
                            </span>
                            <span className="text-[10px] font-semibold text-slate-500">{b.tag}</span>
                          </div>
                          <h3 className="font-bold text-base text-slate-900 mt-3">{b.name}</h3>
                          <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" /> {b.city} • {b.crop}
                          </p>
                          <p className="text-2xl font-extrabold text-emerald-700 mt-3">{b.rate}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setBookedTrucks((prev) => [...prev, b.id])}
                          className={`mt-5 w-full py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            booked
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : 'bg-slate-900 hover:bg-emerald-600 text-white'
                          }`}
                        >
                          {booked ? t.pickupReserved : t.reservePickup}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {farmerTab === 'orders' && renderOrderCoordinationCards()}

          {farmerTab === 'earnings' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-2xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                    <Wallet className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-900">{t.escrowSettlements}</h2>
                    <p className="text-xs text-slate-500">Direct UPI payouts upon delivery verification</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full">
                  UPI: {farmProfile.upiId}
                </span>
              </div>
              {orders.length === 0 ? (
                <p className="text-xs text-slate-500 py-6 text-center">
                  Completed and in-escrow order settlements will appear here automatically.
                </p>
              ) : (
                <div className="divide-y divide-slate-100 text-sm">
                  {orders.map((o) => (
                    <div key={o.id} className="py-3.5 flex items-center justify-between">
                      <div>
                        <p className="font-bold text-slate-900">
                          Order #{String(o.id).slice(-4)} — {getCropVisual(o.crop).names[lang] || o.crop} ({o.quantity_kg} kg @ ₹{o.agreed_price}/kg)
                        </p>
                        <p className="text-xs text-slate-500">Buyer: {o.buyer_name}</p>
                      </div>
                      <span className="font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full text-xs">
                        ₹{(o.quantity_kg * o.agreed_price).toLocaleString()} • {o.payment_status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {farmerTab === 'profile' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 max-w-xl mx-auto shadow-2xs">
              <h2 className="text-lg font-bold text-slate-900 mb-5">{t.producerProfile}</h2>
              {profileSavedToast && (
                <div className="mb-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold px-4 py-3 rounded-xl flex items-center gap-2">
                  <CheckCheck className="w-4 h-4" /> Profile updated successfully.
                </div>
              )}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setProfileSavedToast(true);
                  setTimeout(() => setProfileSavedToast(false), 2500);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">{t.fullName}</label>
                  <input value={farmProfile.name} onChange={(e) => setFarmProfile({ ...farmProfile, name: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">{t.villageDistrict}</label>
                  <input value={farmProfile.location} onChange={(e) => setFarmProfile({ ...farmProfile, location: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">{t.cultivatedArea}</label>
                    <input value={farmProfile.acres} onChange={(e) => setFarmProfile({ ...farmProfile, acres: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">{t.settlementUpi}</label>
                    <input value={farmProfile.upiId} onChange={(e) => setFarmProfile({ ...farmProfile, upiId: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold" />
                  </div>
                </div>
                <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold py-3 rounded-xl cursor-pointer">
                  {t.saveChanges}
                </button>
              </form>
            </div>
          )}
        </main>
      )}

      {/* ==================== PORTAL 2: ENTERPRISE BUYER PORTAL ==================== */}
      {role === 'buyer' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs">
              <p className="text-[11px] font-semibold text-slate-500">{t.verifiedLots}</p>
              <p className="text-xl font-extrabold text-slate-900 mt-1">{listings.length} Available</p>
              <p className="text-[11px] text-emerald-700 font-medium mt-0.5">QR quality-certified produce</p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs">
              <p className="text-[11px] font-semibold text-slate-500">{t.supplyHubs}</p>
              <p className="text-xl font-extrabold text-slate-900 mt-1">
                {marketSummary ? `${marketSummary.activeRegionalHubs} Active Clusters` : '—'}
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">Direct farm-gate dispatch</p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs">
              <p className="text-[11px] font-semibold text-slate-500">{t.buyerOrders}</p>
              <p className="text-xl font-extrabold text-emerald-700 mt-1">{orders.length} Orders</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Escrow-backed fulfillment</p>
            </div>
          </div>

          {buyerTab === 'marketplace' && (
            <>
              {isLoadingInsights && filteredListings.length === 0 ? (
                <div className="bg-white rounded-3xl border border-slate-200/80 p-16 text-center text-xs text-slate-500 flex flex-col items-center gap-2">
                  <Loader2 className="w-6 h-6 animate-spin text-emerald-600" />
                  <span>Loading verified farm lots...</span>
                </div>
              ) : filteredListings.length === 0 ? (
                <div className="bg-white rounded-3xl border border-slate-200/80 p-16 text-center text-xs text-slate-500">
                  No verified produce lots match your current filter.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredListings.map((item) => {
                    const visual = getCropVisual(item.crop);
                    const insight = getCropInsight(item.crop);
                    return (
                      <div
                        key={item.id}
                        className="group bg-white rounded-3xl border border-slate-200/80 p-6 shadow-2xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                                (item.grade || '').startsWith('Grade C')
                                  ? 'bg-rose-50 text-rose-700 border-rose-200/80'
                                  : item.grade === 'Grade B'
                                  ? 'bg-amber-50 text-amber-700 border-amber-200/80'
                                  : 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
                              }`}
                            >
                              {item.grade} • {item.certificate_id}
                            </span>
                            <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-slate-400" /> {localizeText(item.village, lang).split(',')[0]}
                            </span>
                          </div>

                          <div className="flex items-center gap-3.5 mt-4">
                            <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center text-2xl shrink-0 ${visual.accent}`}>
                              {visual.emoji}
                            </div>
                            <div>
                              <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors">
                                {visual.names[lang] || item.crop}
                              </h3>
                              <p className="text-xs text-slate-500">Grower: <b className="text-slate-700">{localizeText(item.farmer_name, lang)}</b></p>
                            </div>
                          </div>

                          <div className="mt-5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-between">
                            <div>
                              <p className="text-[10px] font-semibold text-slate-400 uppercase">Available Lot</p>
                              <p className="text-base font-extrabold text-slate-900 mt-0.5">{item.quantity_kg} kg</p>
                            </div>
                            <div className="text-right">
                              {insight && (
                                <p className="text-[10px] font-semibold text-slate-400 uppercase">
                                  Mandi ₹{insight.mandiRate}/kg • Ask
                                </p>
                              )}
                              <p className="text-base font-extrabold text-emerald-700 mt-0.5">₹{item.price_per_kg}/kg</p>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setRequestModalListing(item);
                            setReqQty(item.quantity_kg);
                            setReqPrice(item.price_per_kg);
                          }}
                          className="mt-5 w-full bg-slate-900 hover:bg-emerald-600 text-white text-xs font-bold py-3 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                        >
                          <span>{t.createPurchaseOrder}</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {buyerTab === 'orders' && renderOrderCoordinationCards()}

          {buyerTab === 'bulk' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 max-w-2xl mx-auto shadow-2xs space-y-5">
              <div>
                <h2 className="text-base font-bold text-slate-900">{t.buyerBulk}</h2>
                <p className="text-xs text-slate-500 mt-0.5">Distribute high-volume procurement across verified regional growers</p>
              </div>
              {bulkBroadcasted && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold px-4 py-3 rounded-xl">
                  ✓ Bulk Order ({bulkTotalQty} kg {bulkCrop} @ ₹{bulkOfferPrice}/kg) dispatched to 3 growers.
                </div>
              )}
              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold mb-1">Crop</label>
                  <select
                    value={bulkCrop}
                    onChange={(e) => {
                      setBulkCrop(e.target.value);
                      const insight = getCropInsight(e.target.value);
                      if (insight) setBulkOfferPrice(insight.directRate);
                    }}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-bold"
                  >
                    {Object.keys(CROP_VISUALS).map((cropKey) => (
                      <option key={cropKey} value={cropKey}>
                        {getCropVisual(cropKey).emoji} {getCropVisual(cropKey).names[lang] || cropKey}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Offer Price (₹/kg)</label>
                  <input type="number" value={bulkOfferPrice} onChange={(e) => setBulkOfferPrice(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-bold" />
                </div>
              </div>
              <div className="space-y-2">
                {bulkShares.map((s, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
                    <span className="font-bold text-slate-800">{localizeText(s.farmer_name, lang)} <span className="font-normal text-slate-500">({localizeText(s.village, lang)})</span></span>
                    <span className="font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">{s.allocated_kg} kg</span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setBulkBroadcasted(true)}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3.5 rounded-xl cursor-pointer"
              >
                Broadcast Cluster Order ({bulkTotalQty} kg)
              </button>
            </div>
          )}

          {buyerTab === 'payments' && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-2xs space-y-4">
              <h2 className="text-base font-bold text-slate-900">{t.buyerPayments}</h2>
              {orders.length === 0 ? (
                <p className="text-xs text-slate-500">No escrow transactions recorded yet.</p>
              ) : (
                orders.map((o) => (
                  <div key={o.id} className="py-3 flex items-center justify-between border-b border-slate-100 text-xs">
                    <span className="font-semibold">Order #{String(o.id).slice(-4)} • {getCropVisual(o.crop).names[lang] || o.crop} ({o.quantity_kg} kg)</span>
                    <span className="font-bold text-emerald-700">₹{(o.quantity_kg * o.agreed_price).toLocaleString()} ({o.payment_status})</span>
                  </div>
                ))
              )}
            </div>
          )}
        </main>
      )}

      {/* ==================== PORTAL 3: LOGISTICS PARTNER PORTAL ==================== */}
      {role === 'logistics' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-lg font-extrabold text-slate-900">{t.fleetTelemetry}</h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Select a regional hub below to view its dedicated reefer truck, local village farm-gate pickups, and live road/satellite route.
              </p>
            </div>
            <span className="text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 px-3.5 py-1.5 rounded-full self-start sm:self-auto">
              4 Active Regional Fleets
            </span>
          </div>

          {renderSharedPoolRouteMap()}
          {renderOrderCoordinationCards()}
        </main>
      )}

      {/* FLOATING VOICE AI ASSISTANT */}
      {role === 'farmer' && (
        <button
          type="button"
          onClick={() => setAiModalOpen(true)}
          className="fixed bottom-6 right-6 z-40 bg-slate-900 hover:bg-emerald-600 text-white font-bold text-xs px-5 py-3.5 rounded-full shadow-xl flex items-center gap-2 transition-all cursor-pointer"
        >
          <Mic className="w-4 h-4 text-emerald-400" />
          <span>{t.voiceAssistant}</span>
        </button>
      )}

      {/* VOICE & TEXT AI MODAL */}
      {aiModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-base text-slate-900">{t.voiceAssistant}</h3>
              <button type="button" onClick={() => setAiModalOpen(false)} className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-500 mb-4">Speak or enter a crop name for current regional benchmarks and pool margins.</p>

            <div className="flex flex-col items-center py-3">
              <button
                type="button"
                onClick={handleVoiceAssistant}
                className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-md cursor-pointer ${
                  isListening ? 'bg-rose-500 animate-pulse' : 'bg-emerald-600 hover:bg-emerald-700'
                }`}
              >
                <Mic className="w-6 h-6" />
              </button>
              <p className="text-xs font-semibold text-slate-600 mt-2">{isListening ? t.listening : t.tapToSpeak}</p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                processAssistantQuery(aiQueryInput);
                setAiQueryInput('');
              }}
              className="mt-3 flex items-center gap-2"
            >
              <input
                value={aiQueryInput}
                onChange={(e) => setAiQueryInput(e.target.value)}
                placeholder="e.g. Tomato rate today..."
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:border-emerald-500 focus:outline-none"
              />
              <button type="submit" className="p-2.5 rounded-xl bg-emerald-600 text-white cursor-pointer">
                <Send className="w-4 h-4" />
              </button>
            </form>

            {aiTranscript && <div className="mt-3 p-3 rounded-xl bg-slate-100 text-xs"><b>Query:</b> {aiTranscript}</div>}
            {aiReply && <div className="mt-2 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 leading-relaxed">{aiReply}</div>}
          </div>
        </div>
      )}

      {/* BUYER PURCHASE REQUEST MODAL */}
      {requestModalListing && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-base text-slate-900">{t.createPurchaseOrder}: {getCropVisual(requestModalListing.crop).names[lang] || requestModalListing.crop}</h3>
              <button type="button" onClick={() => setRequestModalListing(null)} className="p-2 rounded-xl bg-slate-100 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSendOrderRequest} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">{t.quantityKg}</label>
                  <input type="number" required value={reqQty} onChange={(e) => setReqQty(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-bold" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Offer Price (₹/kg)</label>
                  <input type="number" required value={reqPrice} onChange={(e) => setReqPrice(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-bold" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Target Delivery Date</label>
                <input type="date" required value={reqDate} onChange={(e) => setReqDate(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-bold" />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Packaging / Handling Note</label>
                <input value={reqNote} onChange={(e) => setReqNote(e.target.value)} placeholder="Standard ventilated crates" className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs" />
              </div>
              <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold py-3 rounded-xl cursor-pointer">
                Submit Offer to {localizeText(requestModalListing.farmer_name, lang)} (₹{(reqQty * reqPrice).toLocaleString()})
              </button>
            </form>
          </div>
        </div>
      )}

      {/* DIRECT CHAT MODAL */}
      {selectedOrderForChat && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-xl flex flex-col max-h-[85vh]">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-base text-slate-900">Order #{String(selectedOrderForChat.id).slice(-4)} Messages</h3>
              <button type="button" onClick={() => setSelectedOrderForChat(null)} className="p-2 rounded-xl bg-slate-100 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {(selectedOrderForChat.messages || []).map((m) => (
                <div key={m.id} className={`flex flex-col ${m.sender_role === role ? 'items-end' : 'items-start'}`}>
                  <span className="text-[10px] font-semibold text-slate-400 mb-0.5">{localizeText(m.sender_name, lang)}</span>
                  <div className={`max-w-xs p-3 rounded-2xl text-xs ${m.sender_role === role ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-800'}`}>
                    {m.message && <p>{m.message}</p>}
                    {m.image_data && <img src={m.image_data} alt="Attachment" className="mt-2 rounded-xl max-h-40 object-cover" />}
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={handleSendChat} className="pt-3 border-t border-slate-100 flex items-center gap-2">
              <label className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 cursor-pointer">
                <ImageIcon className="w-4 h-4" />
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = () => setChatImage(reader.result);
                      reader.readAsDataURL(file);
                    }
                  }}
                />
              </label>
              <input value={chatText} onChange={(e) => setChatText(e.target.value)} placeholder="Write a message..." className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs" />
              <button type="submit" className="p-2.5 rounded-xl bg-emerald-600 text-white cursor-pointer">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* DIGITAL RECEIPT MODAL */}
      {receiptOrder && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-dashed border-slate-300">
              <h3 className="font-bold text-base">Escrow Settlement Receipt</h3>
              <button type="button" onClick={() => setReceiptOrder(null)} className="p-2 rounded-xl bg-slate-100 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="py-4 space-y-2.5 text-xs">
              <div className="flex justify-between"><span>Transaction Reference:</span><b>{receiptOrder.transaction_id}</b></div>
              <div className="flex justify-between"><span>Produce:</span><b>{getCropVisual(receiptOrder.crop).names[lang] || receiptOrder.crop} ({receiptOrder.quantity_kg} kg)</b></div>
              <div className="flex justify-between"><span>Settled Amount:</span><b className="text-emerald-700 text-sm">₹{(receiptOrder.quantity_kg * receiptOrder.agreed_price).toLocaleString()}</b></div>
            </div>
            <button type="button" onClick={() => window.print()} className="w-full bg-slate-900 text-white text-xs font-bold py-3 rounded-xl cursor-pointer">
              Print Receipt
            </button>
          </div>
        </div>
      )}
    </div>
  );
}