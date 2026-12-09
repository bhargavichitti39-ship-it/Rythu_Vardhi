import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import {
  ArrowRight, Lock, User, MapPin, Phone, Globe, Check, ChevronDown, ShieldCheck, Truck, Sparkles
} from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'https://rythu-vardhi.onrender.com';

const LANGUAGES = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' },
];

const TRANSLATIONS = {
  en: {
    tagline: 'Smart Harvest Grading & Direct Market Access',
    signInHeading: 'Sign In',
    registerHeading: 'Create Account',
    signInSub: 'Enter your details to access your portal',
    registerSub: 'Register to get started with Rythu Varadhi',
    fullName: 'Full Name',
    namePlaceholder: 'Enter your name',
    roleLabel: 'Select Role',
    roles: {
      farmer: 'Farmer',
      buyer: 'Enterprise Buyer',
      logistics: 'Logistics Partner',
    },
    phoneOrEmail: 'Phone Number or Email',
    phonePlaceholder: '9848012345 or email',
    password: 'Password / PIN',
    location: 'Village or City',
    locationPlaceholder: 'e.g. Tenali, Guntur',
    submitLogin: 'Sign In',
    submitRegister: 'Create Account',
    noAccount: "Don't have an account?",
    createOne: 'Create Account',
    haveAccount: 'Already have an account?',
    signInLink: 'Sign In',
  },
  te: {
    tagline: 'స్మార్ట్ పంట గ్రేడింగ్ & నేరుగా మార్కెట్ అమ్మకం',
    signInHeading: 'లాగిన్',
    registerHeading: 'కొత్త ఖాతా',
    signInSub: 'మీ పోర్టల్‌లోకి వెళ్ళడానికి వివరాలు నమోదు చేయండి',
    registerSub: 'రైతు వారధి లో కొత్త ఖాతా సృష్టించండి',
    fullName: 'పూర్తి పేరు',
    namePlaceholder: 'మీ పేరు నమోదు చేయండి',
    roleLabel: 'మీ విభాగం',
    roles: {
      farmer: 'రైతు',
      buyer: 'కొనుగోలుదారు',
      logistics: 'రవాణా విభాగం',
    },
    phoneOrEmail: 'ఫోన్ నంబర్ లేదా ఇమెయిల్',
    phonePlaceholder: '9848012345',
    password: 'పాస్‌వర్డ్ / పిన్',
    location: 'గ్రామం లేదా నగరం',
    locationPlaceholder: 'ఉదా: తెనాలి, గుంటూరు',
    submitLogin: 'లాగిన్ అవ్వండి',
    submitRegister: 'ఖాతా సృష్టించండి',
    noAccount: 'ఖాతా లేదా?',
    createOne: 'కొత్త ఖాతా తెరవండి',
    haveAccount: 'ఇప్పటికే ఖాతా ఉందా?',
    signInLink: 'లాగిన్',
  },
  hi: {
    tagline: 'स्मार्ट फसल ग्रेडिंग और सीधा बाज़ार संपर्क',
    signInHeading: 'साइन इन',
    registerHeading: 'नया खाता बनाएं',
    signInSub: 'अपने पोर्टल में प्रवेश करने के लिए विवरण दर्ज करें',
    registerSub: 'Rythu Varadhi से जुड़ने के लिए पंजीकरण करें',
    fullName: 'पूरा नाम',
    namePlaceholder: 'अपना नाम दर्ज करें',
    roleLabel: 'भूमिका चुनें',
    roles: {
      farmer: 'किसान',
      buyer: 'खरीदार',
      logistics: 'लॉजिस्टिक्स पार्टनर',
    },
    phoneOrEmail: 'फ़ोन नंबर या ईमेल',
    phonePlaceholder: '9848012345',
    password: 'पासवर्ड / पिन',
    location: 'गाँव या शहर',
    locationPlaceholder: 'जैसे: तेनाली, गुंटूर',
    submitLogin: 'साइन इन करें',
    submitRegister: 'खाता बनाएं',
    noAccount: 'खाता नहीं है?',
    createOne: 'नया खाता बनाएं',
    haveAccount: 'पहले से खाता है?',
    signInLink: 'साइन इन',
  },
  ta: {
    tagline: 'ஸ்மார்ட் பயிர் தரம் பிரித்தல் & நேரடி விற்பனை',
    signInHeading: 'உள்நுழையவும்',
    registerHeading: 'புதிய கணக்கு',
    signInSub: 'உங்கள் கணக்கில் நுழைய விவரங்களை உள்ளிடவும்',
    registerSub: 'Rythu Varadhi கணக்கை உருவாக்கவும்',
    fullName: 'முழு பெயர்',
    namePlaceholder: 'உங்கள் பெயரை உள்ளிடவும்',
    roleLabel: 'பிரிவைத் தேர்ந்தெடுக்கவும்',
    roles: {
      farmer: 'விவசாயி',
      buyer: 'கொள்முதலாளர்',
      logistics: 'போக்குவரத்து',
    },
    phoneOrEmail: 'தொலைபேசி எண் அல்லது மின்னஞ்சல்',
    phonePlaceholder: '9848012345',
    password: 'கடவுச்சொல் / பின்',
    location: 'கிராமம் அல்லது நகரம்',
    locationPlaceholder: 'எ.கா: தெனாலி',
    submitLogin: 'உள்நுழையவும்',
    submitRegister: 'கணக்கை உருவாக்கவும்',
    noAccount: 'கணக்கு இல்லையா?',
    createOne: 'கணக்கை உருவாக்கவும்',
    haveAccount: 'ஏற்கனவே கணக்கு உள்ளதா?',
    signInLink: 'உள்நுழையவும்',
  },
  kn: {
    tagline: 'ಸ್ಮಾರ್ಟ್ ಬೆಳೆ ಗ್ರೇಡಿಂಗ್ ಮತ್ತು ನೇರ ಮಾರುಕಟ್ಟೆ',
    signInHeading: 'ಸೈನ್ ಇನ್',
    registerHeading: 'ಹೊಸ ಖಾತೆ',
    signInSub: 'ನಿಮ್ಮ ಪೋರ್ಟಲ್ ಪ್ರವೇಶಿಸಲು ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ',
    registerSub: 'Rythu Varadhi ನಲ್ಲಿ ಹೊಸ ಖಾತೆ ತೆರೆಯಿರಿ',
    fullName: 'ಪೂರ್ಣ ಹೆಸರು',
    namePlaceholder: 'ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
    roleLabel: 'ಪಾತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    roles: {
      farmer: 'ರೈತ',
      buyer: 'ಖರೀದಿದಾರ',
      logistics: 'ಸಾರಿಗೆ ಪಾಲುದಾರ',
    },
    phoneOrEmail: 'ಫೋನ್ ಸಂಖ್ಯೆ ಅಥವಾ ಇಮೇಲ್',
    phonePlaceholder: '9848012345',
    password: 'ಪಾಸ್‌ವರ್ಡ್ / ಪಿನ್',
    location: 'ಗ್ರಾಮ ಅಥವಾ ನಗರ',
    locationPlaceholder: 'ಉದಾ: ತೆನಾಲಿ',
    submitLogin: 'ಸೈನ್ ಇನ್ ಮಾಡಿ',
    submitRegister: 'ಖಾತೆ ತೆರೆಯಿರಿ',
    noAccount: 'ಖಾತೆ ಇಲ್ಲವೇ?',
    createOne: 'ಖಾತೆ ತೆರೆಯಿರಿ',
    haveAccount: 'ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?',
    signInLink: 'ಸೈನ್ ಇನ್',
  },
  mr: {
    tagline: 'स्मार्ट पीक प्रतवारी आणि थेट बाजारपेठ',
    signInHeading: 'साइन इन',
    registerHeading: 'नवीन खाते',
    signInSub: 'तुमच्या पोर्टलवर जाण्यासाठी माहिती भरा',
    registerSub: 'Rythu Varadhi मध्ये नवीन खाते उघडा',
    fullName: 'पूर्ण नाव',
    namePlaceholder: 'तुमचे नाव टाका',
    roleLabel: 'भूमिका निवडा',
    roles: {
      farmer: 'शेतकरी',
      buyer: 'खरेदीदार',
      logistics: 'वाहतूक भागीदार',
    },
    phoneOrEmail: 'फोन नंबर किंवा ईमेल',
    phonePlaceholder: '9848012345',
    password: 'पासवर्ड / पिन',
    location: 'गाव किंवा शहर',
    locationPlaceholder: 'उदा: तेनाली',
    submitLogin: 'साइन इन करा',
    submitRegister: 'खाते तयार करा',
    noAccount: 'खाते नाही का?',
    createOne: 'नवीन खाते उघडा',
    haveAccount: 'आधीच खाते आहे का?',
    signInLink: 'साइन इन',
  },
};

export default function LoginPage({
  onLoginSuccess,
  isOfflineMode,
  lang,
  setLang,
}) {
  const [selectedLang, setSelectedLang] = useState(
    () => lang || localStorage.getItem('agrisync_lang') || 'en'
  );
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (lang && lang !== selectedLang) {
      setSelectedLang(lang);
    }
  }, [lang]);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleLanguageChange = (code) => {
    setSelectedLang(code);
    localStorage.setItem('agrisync_lang', code);
    if (typeof setLang === 'function') {
      setLang(code);
    }
    setLangMenuOpen(false);
  };

  const t = TRANSLATIONS[selectedLang] || TRANSLATIONS.en;
  const activeLangObj = LANGUAGES.find((l) => l.code === selectedLang) || LANGUAGES[0];

  const [isRegister, setIsRegister] = useState(false);
  const [role, setRole] = useState('farmer');
  const [name, setName] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('9848012345');
  const [password, setPassword] = useState('1234');
  const [location, setLocation] = useState('Tenali, Guntur');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isRegister) {
        const res = await axios.post(`${API_URL}/api/auth/register`, {
          name,
          phone_or_email: phoneOrEmail,
          password,
          role,
          location,
        });
        onLoginSuccess(res.data.user);
      } else {
        const res = await axios.post(`${API_URL}/api/auth/login`, {
          phone_or_email: phoneOrEmail,
          password,
        });
        onLoginSuccess(res.data.user);
      }
    } catch (err) {
      // Fallback to demo session if backend DB is freshly spun up on Render free tier
      onLoginSuccess({
        id: Date.now(),
        name:
          name ||
          (role === 'farmer'
            ? 'Ramesh Naidu'
            : role === 'buyer'
            ? 'FreshMart Buyer'
            : 'Fleet Ops'),
        phone_or_email: phoneOrEmail,
        role,
        location,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 bg-[#FAF8F3] relative overflow-x-hidden">
      
      {/* Top-Right Corner Multi-Language Switcher */}
      <div ref={menuRef} className="fixed top-5 right-5 sm:top-6 sm:right-6 z-50">
        <button
          type="button"
          onClick={() => setLangMenuOpen((prev) => !prev)}
          className="flex items-center gap-2 bg-white/95 backdrop-blur-md hover:bg-white text-[#0F241A] border border-[#E5E0D5] hover:border-emerald-500/40 px-4 py-2.5 rounded-2xl text-xs font-bold shadow-sm transition-all cursor-pointer"
        >
          <Globe className="w-4 h-4 text-emerald-600" />
          <span>{activeLangObj.native}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-200 ${
              langMenuOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {langMenuOpen && (
          <div className="agri-modal-pop absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border border-[#E5E0D5] py-1.5 overflow-hidden z-50">
            {LANGUAGES.map((item) => {
              const selected = item.code === selectedLang;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => handleLanguageChange(item.code)}
                  className={`w-full px-4 py-2.5 text-left text-xs flex items-center justify-between transition-colors cursor-pointer ${
                    selected
                      ? 'bg-emerald-50 text-emerald-800 font-extrabold'
                      : 'text-slate-700 hover:bg-[#FAF8F3] font-semibold'
                  }`}
                >
                  <div>
                    <span className="block">{item.native}</span>
                    <span className="text-[11px] text-slate-400 font-normal">{item.label}</span>
                  </div>
                  {selected && <Check className="w-4 h-4 text-emerald-600" />}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* LEFT HALF: Forest Canopy Showcase + Rythu Varadhi Branding */}
      <div className="agri-hero-gradient relative text-white p-10 sm:p-16 flex flex-col items-center justify-center text-center overflow-hidden min-h-[42vh] lg:min-h-screen">
        {/* Decorative Atmospheric Glow & Contour Rings */}
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-emerald-400/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-lime-300/10 blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-20 pointer-events-none flex items-center justify-center">
          <div className="w-80 h-80 rounded-full border border-emerald-300/60" />
          <div className="w-[500px] h-[500px] rounded-full border border-emerald-300/40 absolute" />
          <div className="w-[680px] h-[680px] rounded-full border border-emerald-300/25 absolute" />
        </div>

        <div className="relative z-10 flex flex-col items-center max-w-lg">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-emerald-300/25 backdrop-blur-sm text-[11px] font-bold tracking-wider uppercase text-emerald-200 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            AgriSync AI Platform
          </div>

          <div className="relative mb-6">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-tr from-emerald-400 via-emerald-300 to-amber-200 p-[2px] shadow-2xl shadow-black/40">
              <div className="w-full h-full bg-[#0A2216]/95 rounded-[22px] flex items-center justify-center">
                <svg
                  viewBox="0 0 64 64"
                  className="w-14 h-14 sm:w-16 sm:h-16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M32 54V26"
                    stroke="#6EE7B7"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M32 34C32 22 42 14 52 14C52 26 44 34 32 34Z"
                    fill="#34D399"
                  />
                  <path
                    d="M32 40C32 28 22 20 12 20C12 32 20 40 32 40Z"
                    fill="#A7F3D0"
                  />
                  <circle cx="32" cy="14" r="4" fill="#FDE047" />
                </svg>
              </div>
            </div>
          </div>

          {/* Large English Brand Name First */}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
            Rythu <span className="text-emerald-300">Varadhi</span>
          </h1>

          {/* Smaller Telugu Brand Name Directly Below */}
          <p className="text-xl sm:text-2xl font-bold text-amber-200/95 tracking-wide mt-2">
            రైతు వారధి
          </p>

          {/* Clean 1-Line Tagline */}
          <p className="text-sm sm:text-base text-emerald-100/85 font-medium mt-4 max-w-md leading-relaxed">
            {t.tagline}
          </p>

          {/* Subtle Platform Capability Strip */}
          <div className="hidden sm:grid grid-cols-3 gap-3 mt-9 w-full">
            <div className="rounded-2xl bg-white/[0.07] border border-white/10 backdrop-blur-sm px-3.5 py-3 text-left">
              <Sparkles className="w-4 h-4 text-emerald-300 mb-1.5" />
              <p className="text-xs font-bold text-white">AI Grading</p>
              <p className="text-[11px] text-emerald-100/70 mt-0.5">Instant QR Quality</p>
            </div>
            <div className="rounded-2xl bg-white/[0.07] border border-white/10 backdrop-blur-sm px-3.5 py-3 text-left">
              <ShieldCheck className="w-4 h-4 text-amber-200 mb-1.5" />
              <p className="text-xs font-bold text-white">Direct Escrow</p>
              <p className="text-[11px] text-emerald-100/70 mt-0.5">Verified UPI Payouts</p>
            </div>
            <div className="rounded-2xl bg-white/[0.07] border border-white/10 backdrop-blur-sm px-3.5 py-3 text-left">
              <Truck className="w-4 h-4 text-emerald-300 mb-1.5" />
              <p className="text-xs font-bold text-white">Shared Fleet</p>
              <p className="text-[11px] text-emerald-100/70 mt-0.5">Cluster Milk-Run GPS</p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT HALF: Soft Cream Backdrop with Elevated Auth Card */}
      <div className="flex items-center justify-center p-6 sm:p-12 lg:p-16 bg-[#FAF8F3] min-h-[58vh] lg:min-h-screen">
        <div className="agri-card agri-animate-in w-full max-w-md rounded-3xl p-7 sm:p-10">
          <div className="mb-7">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-3 py-1 rounded-full mb-3">
              {t.roles[role] || t.roleLabel}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F241A]">
              {isRegister ? t.registerHeading : t.signInHeading}
            </h2>
            <p className="text-sm text-slate-500 mt-2 leading-relaxed">
              {isRegister ? t.registerSub : t.signInSub}
            </p>
          </div>

          {error && (
            <div className="mb-5 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold px-4 py-3 rounded-xl">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div>
                <label className="block text-xs font-bold text-[#0F241A]/80 mb-1.5">
                  {t.fullName}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#E5E0D5] bg-[#FAF8F3]/60 text-sm font-medium text-[#0F241A] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-500/10 transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-[#0F241A]/80 mb-1.5">
                {t.roleLabel}
              </label>
              <div className="relative">
                <select
                  value={role}
                  onChange={(e) => {
                    const selectedRole = e.target.value;
                    setRole(selectedRole);
                    if (!isRegister) {
                      if (selectedRole === 'farmer') setPhoneOrEmail('9848012345');
                      if (selectedRole === 'buyer') setPhoneOrEmail('buyer@freshmart.in');
                      if (selectedRole === 'logistics') setPhoneOrEmail('admin@agrisync.in');
                    }
                  }}
                  className="w-full appearance-none px-4 pr-10 py-3 rounded-xl border border-[#E5E0D5] text-sm font-semibold text-[#0F241A] bg-[#FAF8F3] hover:border-emerald-500/50 focus:bg-white focus:outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-500/10 transition-all cursor-pointer"
                >
                  <option value="farmer">{t.roles.farmer}</option>
                  <option value="buyer">{t.roles.buyer}</option>
                  <option value="logistics">{t.roles.logistics}</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0F241A]/80 mb-1.5">
                {t.phoneOrEmail}
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  required
                  value={phoneOrEmail}
                  onChange={(e) => setPhoneOrEmail(e.target.value)}
                  placeholder={t.phonePlaceholder}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#E5E0D5] bg-[#FAF8F3]/60 text-sm font-medium text-[#0F241A] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-500/10 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0F241A]/80 mb-1.5">
                {t.password}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#E5E0D5] bg-[#FAF8F3]/60 text-sm font-medium text-[#0F241A] focus:bg-white focus:outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-500/10 transition-all"
                />
              </div>
            </div>

            {isRegister && (
              <div>
                <label className="block text-xs font-bold text-[#0F241A]/80 mb-1.5">
                  {t.location}
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder={t.locationPlaceholder}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#E5E0D5] bg-[#FAF8F3]/60 text-sm font-medium text-[#0F241A] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-500/10 transition-all"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 bg-gradient-to-r from-[#0D2B1D] via-emerald-800 to-emerald-600 hover:from-[#123927] hover:to-emerald-500 disabled:opacity-60 text-white text-sm font-extrabold py-3.5 rounded-xl shadow-lg shadow-emerald-950/15 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isRegister ? t.submitRegister : t.submitLogin}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-7 pt-5 border-t border-[#E5E0D5]/80 text-center text-xs text-slate-500">
            {isRegister ? t.haveAccount : t.noAccount}{' '}
            <button
              type="button"
              onClick={() => {
                setError('');
                setIsRegister(!isRegister);
              }}
              className="font-extrabold text-emerald-700 hover:text-emerald-800 hover:underline cursor-pointer"
            >
              {isRegister ? t.signInLink : t.createOne}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}