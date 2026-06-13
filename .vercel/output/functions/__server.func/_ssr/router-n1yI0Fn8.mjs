import { b as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, L as Link, O as Outlet, H as HeadContent, S as Scripts, b as createFileRoute, l as lazyRouteComponent } from "../_libs/tanstack__react-router.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
const appCss = "/assets/styles-BNz1yF9u.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
const LANGUAGES = [
  { code: "en", label: "English", nativeLabel: "English", flag: "🇬🇧" },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी", flag: "🇮🇳" },
  { code: "ta", label: "Tamil", nativeLabel: "தமிழ்", flag: "🌿" },
  { code: "te", label: "Telugu", nativeLabel: "తెలుగు", flag: "🌾" },
  { code: "kn", label: "Kannada", nativeLabel: "ಕನ್ನಡ", flag: "🌻" },
  { code: "ml", label: "Malayalam", nativeLabel: "മലയാളം", flag: "🥥" }
];
const translations = {
  en: {
    // Nav
    nav_dashboard: "Dashboard",
    nav_market: "Market Intel",
    nav_forecast: "Price Forecast",
    nav_risk: "Risk Center",
    nav_advisor: "AI Advisor",
    nav_reports: "Reports",
    nav_settings: "Settings",
    // Dashboard
    dash_title: "Operations Dashboard",
    dash_subtitle: "Real-time intelligence across markets, prices, and supply risk",
    dash_syncing: "Syncing live intelligence from APMC datasets…",
    dash_export: "Export report",
    dash_ask_ai: "Ask AI Advisor",
    dash_syncing_badge: "Syncing…",
    dash_welcome: "Welcome back",
    dash_greeting_morning: "Good morning",
    dash_greeting_afternoon: "Good afternoon",
    dash_greeting_evening: "Good evening",
    // KPIs
    kpi_active_crop: "Active Crop",
    kpi_top_market: "Top Market",
    kpi_expected_profit: "Expected Profit",
    kpi_ai_confidence: "AI Confidence",
    kpi_risk_level: "Risk Level",
    kpi_model_ensemble: "12-model ensemble",
    kpi_risk_stable: "Stable next 48 h",
    // AI Recommendation
    ai_badge: "AI Recommendation",
    ai_sub: "Live APMC feed · GradientBoosting ensemble",
    ai_analyzing: "Analyzing market intelligence…",
    ai_market: "Market",
    ai_revenue: "Est. Revenue",
    ai_confidence: "Confidence",
    ai_spot_price: "Spot Price",
    ai_net_margin: "net margin",
    ai_per_quintal: "/quintal",
    ai_ensemble: "ensemble",
    ai_apply: "Apply recommendation",
    ai_analyse: "Analyse with AI Advisor",
    ai_compare: "Compare markets",
    // Forecast
    forecast_title: "7-Day Price Forecast",
    forecast_live: "Live forecast",
    forecast_full: "Full forecast",
    forecast_trend: "7d trend",
    // Market table
    market_title: "Market Leaderboard",
    market_ranked: "mandis · ranked by net expected revenue",
    market_view_all: "View all",
    market_hash: "#",
    market_col: "Market",
    market_price: "Price/q",
    market_trend: "7d trend",
    market_demand: "Demand",
    market_risk: "Risk",
    market_status: "Status",
    market_km: "km",
    // Risk
    risk_title: "Risk Matrix",
    risk_live: "Live indices",
    risk_detail: "Detail",
    // System status
    sys_title: "System Status",
    sys_infra: "Infrastructure health",
    sys_ingestion: "Ingestion engine",
    sys_forecast: "Forecast models",
    sys_decision: "Decision layer",
    sys_quality: "Data quality",
    sys_overall: "Overall data quality",
    // Alerts
    alert_intelligence: "intelligence active",
    alert_records: "APMC records ingested",
    alert_top_market: "Top market",
    // Shell
    live_feed: "Live feed",
    // Settings
    settings_title: "Settings",
    settings_sub: "Profile, notifications, data preferences, and platform configuration.",
    settings_plan: "Enterprise plan",
    settings_profile: "Profile",
    settings_profile_desc: "Your identity in the platform",
    settings_name: "Full name",
    settings_email: "Work email",
    settings_org: "Organisation",
    settings_role: "Role",
    settings_save: "Save changes",
    settings_notifications: "Notifications & alerts",
    settings_notifications_desc: "Control how the platform reaches you",
    settings_locale: "Language & region",
    settings_locale_desc: "Localisation and formatting",
    settings_language: "Language",
    settings_currency: "Currency",
    settings_theme: "Theme & appearance",
    settings_theme_desc: "Light or dark mode and accent color across the platform",
    settings_data: "Data preferences",
    settings_data_desc: "Intelligence layer configuration",
    settings_default_crop: "Default crop",
    settings_horizon: "Forecast horizon",
    settings_share_data: "Share anonymised data",
    settings_share_data_desc: "Improve forecast models for your region",
    settings_security: "Account secured",
    settings_manage_security: "Manage security",
    // Auth
    auth_signin: "Sign in",
    auth_sub: "Access your operations console and AI intelligence layer.",
    auth_email: "Work email",
    auth_password: "Password",
    auth_forgot: "Forgot?",
    auth_signin_btn: "Sign in",
    auth_or: "or continue with",
    auth_google: "Google SSO",
    auth_new: "New here?",
    auth_explore: "Explore the console"
  },
  hi: {
    nav_dashboard: "डैशबोर्ड",
    nav_market: "बाज़ार intel",
    nav_forecast: "मूल्य पूर्वानुमान",
    nav_risk: "जोखिम केंद्र",
    nav_advisor: "AI सलाहकार",
    nav_reports: "रिपोर्ट",
    nav_settings: "सेटिंग्स",
    dash_title: "संचालन डैशबोर्ड",
    dash_subtitle: "बाज़ारों, मूल्यों और आपूर्ति जोखिम में रियल-टाइम बुद्धिमत्ता",
    dash_syncing: "APMC डेटासेट से लाइव डेटा सिंक हो रहा है…",
    dash_export: "रिपोर्ट निर्यात करें",
    dash_ask_ai: "AI सलाहकार से पूछें",
    dash_syncing_badge: "सिंक हो रहा है…",
    dash_welcome: "वापसी पर स्वागत",
    dash_greeting_morning: "सुप्रभात",
    dash_greeting_afternoon: "नमस्कार",
    dash_greeting_evening: "शुभ संध्या",
    kpi_active_crop: "सक्रिय फसल",
    kpi_top_market: "शीर्ष बाज़ार",
    kpi_expected_profit: "अपेक्षित लाभ",
    kpi_ai_confidence: "AI विश्वास",
    kpi_risk_level: "जोखिम स्तर",
    kpi_model_ensemble: "12-मॉडल एनसेंबल",
    kpi_risk_stable: "अगले 48 घंटे स्थिर",
    ai_badge: "AI सिफारिश",
    ai_sub: "लाइव APMC फ़ीड · GradientBoosting एनसेंबल",
    ai_analyzing: "बाज़ार की जानकारी विश्लेषण हो रही है…",
    ai_market: "बाज़ार",
    ai_revenue: "अनुमानित राजस्व",
    ai_confidence: "विश्वास",
    ai_spot_price: "स्पॉट मूल्य",
    ai_net_margin: "शुद्ध मार्जिन",
    ai_per_quintal: "/क्विंटल",
    ai_ensemble: "एनसेंबल",
    ai_apply: "सिफारिश लागू करें",
    ai_analyse: "AI सलाहकार से विश्लेषण करें",
    ai_compare: "बाज़ारों की तुलना करें",
    forecast_title: "7-दिन मूल्य पूर्वानुमान",
    forecast_live: "लाइव पूर्वानुमान",
    forecast_full: "पूर्ण पूर्वानुमान",
    forecast_trend: "7d ट्रेंड",
    market_title: "बाज़ार लीडरबोर्ड",
    market_ranked: "मंडी · शुद्ध अपेक्षित राजस्व के अनुसार रैंक",
    market_view_all: "सभी देखें",
    market_hash: "#",
    market_col: "बाज़ार",
    market_price: "मूल्य/क्विं",
    market_trend: "7d ट्रेंड",
    market_demand: "मांग",
    market_risk: "जोखिम",
    market_status: "स्थिति",
    market_km: "किमी",
    risk_title: "जोखिम मैट्रिक्स",
    risk_live: "लाइव सूचकांक",
    risk_detail: "विवरण",
    sys_title: "सिस्टम स्थिति",
    sys_infra: "बुनियादी ढाँचे की सेहत",
    sys_ingestion: "इंजेस्शन इंजन",
    sys_forecast: "पूर्वानुमान मॉडल",
    sys_decision: "निर्णय परत",
    sys_quality: "डेटा गुणवत्ता",
    sys_overall: "समग्र डेटा गुणवत्ता",
    alert_intelligence: "intelligence सक्रिय",
    alert_records: "APMC रिकॉर्ड शामिल",
    alert_top_market: "शीर्ष बाज़ार",
    live_feed: "लाइव फ़ीड",
    settings_title: "सेटिंग्स",
    settings_sub: "प्रोफ़ाइल, सूचनाएं, डेटा प्राथमिकताएं और प्लेटफ़ॉर्म कॉन्फ़िगरेशन।",
    settings_plan: "Enterprise योजना",
    settings_profile: "प्रोफ़ाइल",
    settings_profile_desc: "प्लेटफ़ॉर्म में आपकी पहचान",
    settings_name: "पूरा नाम",
    settings_email: "कार्य ईमेल",
    settings_org: "संगठन",
    settings_role: "भूमिका",
    settings_save: "परिवर्तन सहेजें",
    settings_notifications: "सूचनाएं और अलर्ट",
    settings_notifications_desc: "प्लेटफ़ॉर्म आपसे कैसे संपर्क करे, नियंत्रित करें",
    settings_locale: "भाषा और क्षेत्र",
    settings_locale_desc: "स्थानीयकरण और स्वरूपण",
    settings_language: "भाषा",
    settings_currency: "मुद्रा",
    settings_data: "डेटा प्राथमिकताएं",
    settings_data_desc: "बुद्धिमत्ता परत कॉन्फ़िगरेशन",
    settings_default_crop: "डिफ़ॉल्ट फसल",
    settings_horizon: "पूर्वानुमान क्षितिज",
    settings_share_data: "अनाम डेटा साझा करें",
    settings_share_data_desc: "अपने क्षेत्र के लिए पूर्वानुमान मॉडल सुधारें",
    settings_security: "खाता सुरक्षित",
    settings_manage_security: "सुरक्षा प्रबंधित करें",
    auth_signin: "साइन इन करें",
    auth_sub: "अपने ऑपरेशन कंसोल और AI intelligence परत तक पहुँचें।",
    auth_email: "कार्य ईमेल",
    auth_password: "पासवर्ड",
    auth_forgot: "भूल गए?",
    auth_signin_btn: "साइन इन करें",
    auth_or: "या इसके साथ जारी रखें",
    auth_google: "Google SSO",
    auth_new: "नए हैं यहाँ?",
    auth_explore: "कंसोल एक्सप्लोर करें"
  },
  ta: {
    nav_dashboard: "டாஷ்போர்டு",
    nav_market: "சந்தை தகவல்",
    nav_forecast: "விலை முன்னறிவிப்பு",
    nav_risk: "ஆபத்து மையம்",
    nav_advisor: "AI ஆலோசகர்",
    nav_reports: "அறிக்கைகள்",
    nav_settings: "அமைப்புகள்",
    dash_title: "செயல்பாட்டு டாஷ்போர்டு",
    dash_subtitle: "சந்தைகள், விலைகள் மற்றும் விநியோக அபாயத்தில் நிகழ்நேர தகவல்",
    dash_syncing: "APMC தரவுகளிலிருந்து நேரடி தகவல் ஒத்திசைக்கப்படுகிறது…",
    dash_export: "அறிக்கை ஏற்றுமதி",
    dash_ask_ai: "AI ஆலோசகரிடம் கேளுங்கள்",
    dash_syncing_badge: "ஒத்திசைக்கிறது…",
    dash_welcome: "மீண்டும் வரவேற்கிறோம்",
    dash_greeting_morning: "காலை வணக்கம்",
    dash_greeting_afternoon: "மதிய வணக்கம்",
    dash_greeting_evening: "மாலை வணக்கம்",
    kpi_active_crop: "செயலில் பயிர்",
    kpi_top_market: "சிறந்த சந்தை",
    kpi_expected_profit: "எதிர்பார்க்கப்படும் லாபம்",
    kpi_ai_confidence: "AI நம்பிக்கை",
    kpi_risk_level: "ஆபத்து நிலை",
    kpi_model_ensemble: "12-மாடல் எண்சேம்பிள்",
    kpi_risk_stable: "அடுத்த 48 மணி நிலையான",
    ai_badge: "AI பரிந்துரை",
    ai_sub: "நேரடி APMC ஊட்டம் · GradientBoosting எண்சேம்பிள்",
    ai_analyzing: "சந்தை தகவல்களை பகுப்பாய்வு செய்கிறது…",
    ai_market: "சந்தை",
    ai_revenue: "மதிப்பீட்டு வருவாய்",
    ai_confidence: "நம்பிக்கை",
    ai_spot_price: "ஸ்பாட் விலை",
    ai_net_margin: "நிகர மார்ஜின்",
    ai_per_quintal: "/குவிண்டால்",
    ai_ensemble: "எண்சேம்பிள்",
    ai_apply: "பரிந்துரையை பயன்படுத்து",
    ai_analyse: "AI ஆலோசகருடன் பகுப்பாய்வு",
    ai_compare: "சந்தைகளை ஒப்பிடு",
    forecast_title: "7-நாள் விலை முன்னறிவிப்பு",
    forecast_live: "நேரடி முன்னறிவிப்பு",
    forecast_full: "முழு முன்னறிவிப்பு",
    forecast_trend: "7-நாள் போக்கு",
    market_title: "சந்தை லீடர்போர்டு",
    market_ranked: "மண்டிகள் · நிகர வருவாய் அடிப்படையில் தரவரிசை",
    market_view_all: "அனைத்தையும் காண்க",
    market_hash: "#",
    market_col: "சந்தை",
    market_price: "விலை/குவிண்",
    market_trend: "7-நாள் போக்கு",
    market_demand: "தேவை",
    market_risk: "ஆபத்து",
    market_status: "நிலை",
    market_km: "கி.மீ",
    risk_title: "ஆபத்து மேட்ரிக்ஸ்",
    risk_live: "நேரடி குறியீடுகள்",
    risk_detail: "விவரம்",
    sys_title: "கணினி நிலை",
    sys_infra: "உள்கட்டமைப்பு ஆரோக்கியம்",
    sys_ingestion: "உட்செலுத்தல் இயந்திரம்",
    sys_forecast: "முன்னறிவிப்பு மாதிரிகள்",
    sys_decision: "முடிவு அடுக்கு",
    sys_quality: "தரவு தரம்",
    sys_overall: "ஒட்டுமொத்த தரவு தரம்",
    alert_intelligence: "நுண்ணறிவு செயலில்",
    alert_records: "APMC பதிவுகள் உட்செலுத்தப்பட்டன",
    alert_top_market: "சிறந்த சந்தை",
    live_feed: "நேரடி ஊட்டம்",
    settings_title: "அமைப்புகள்",
    settings_sub: "சுயவிவரம், அறிவிப்புகள், தரவு விருப்பங்கள் மற்றும் தளம் கட்டமைப்பு.",
    settings_plan: "Enterprise திட்டம்",
    settings_profile: "சுயவிவரம்",
    settings_profile_desc: "தளத்தில் உங்கள் அடையாளம்",
    settings_name: "முழு பெயர்",
    settings_email: "பணி மின்னஞ்சல்",
    settings_org: "நிறுவனம்",
    settings_role: "பங்கு",
    settings_save: "மாற்றங்களை சேமி",
    settings_notifications: "அறிவிப்புகள் & எச்சரிக்கைகள்",
    settings_notifications_desc: "தளம் உங்களை எவ்வாறு தொடர்புகொள்கிறது என்பதை கட்டுப்படுத்துங்கள்",
    settings_locale: "மொழி & பிராந்தியம்",
    settings_locale_desc: "உள்ளூர்மயமாக்கல் மற்றும் வடிவமைப்பு",
    settings_language: "மொழி",
    settings_currency: "நாணயம்",
    settings_data: "தரவு விருப்பங்கள்",
    settings_data_desc: "நுண்ணறிவு அடுக்கு கட்டமைப்பு",
    settings_default_crop: "இயல்புநிலை பயிர்",
    settings_horizon: "முன்னறிவிப்பு அடிவானம்",
    settings_share_data: "அநாமதேய தரவை பகிர்",
    settings_share_data_desc: "உங்கள் பிராந்தியத்திற்கான முன்னறிவிப்பு மாதிரிகளை மேம்படுத்துங்கள்",
    settings_security: "கணக்கு பாதுகாக்கப்பட்டது",
    settings_manage_security: "பாதுகாப்பை நிர்வகி",
    auth_signin: "உள்நுழைக",
    auth_sub: "உங்கள் செயல்பாட்டு கன்சோல் மற்றும் AI நுண்ணறிவு அடுக்கை அணுகவும்.",
    auth_email: "பணி மின்னஞ்சல்",
    auth_password: "கடவுச்சொல்",
    auth_forgot: "மறந்தீர்களா?",
    auth_signin_btn: "உள்நுழைக",
    auth_or: "அல்லது இவற்றுடன் தொடரவும்",
    auth_google: "Google SSO",
    auth_new: "புதியவரா?",
    auth_explore: "கன்சோலை ஆராயுங்கள்"
  },
  te: {
    nav_dashboard: "డాష్‌బోర్డ్",
    nav_market: "మార్కెట్ Intel",
    nav_forecast: "ధర సూచన",
    nav_risk: "రిస్క్ సెంటర్",
    nav_advisor: "AI సలహాదారు",
    nav_reports: "నివేదికలు",
    nav_settings: "సెట్టింగ్‌లు",
    dash_title: "కార్యాచరణ డాష్‌బోర్డ్",
    dash_subtitle: "మార్కెట్లు, ధరలు మరియు సరఫరా రిస్క్‌లో నిజ-సమయ సమాచారం",
    dash_syncing: "APMC డేటాసెట్‌ల నుండి లైవ్ సమాచారం సమకాలీకరిస్తోంది…",
    dash_export: "నివేదిక ఎగుమతి",
    dash_ask_ai: "AI సలహాదారుని అడగండి",
    dash_syncing_badge: "సమకాలీకరిస్తోంది…",
    dash_welcome: "తిరిగి స్వాగతం",
    dash_greeting_morning: "శుభోదయం",
    dash_greeting_afternoon: "శుభ మధ్యాహ్నం",
    dash_greeting_evening: "శుభ సాయంత్రం",
    kpi_active_crop: "సక్రియ పంట",
    kpi_top_market: "అగ్ర మార్కెట్",
    kpi_expected_profit: "అంచనా లాభం",
    kpi_ai_confidence: "AI విశ్వాసం",
    kpi_risk_level: "రిస్క్ స్థాయి",
    kpi_model_ensemble: "12-మోడల్ ఎన్సెంబుల్",
    kpi_risk_stable: "తదుపరి 48 గంటలు స్థిరంగా",
    ai_badge: "AI సిఫారసు",
    ai_sub: "లైవ్ APMC ఫీడ్ · GradientBoosting ఎన్సెంబుల్",
    ai_analyzing: "మార్కెట్ సమాచారాన్ని విశ్లేషిస్తోంది…",
    ai_market: "మార్కెట్",
    ai_revenue: "అంచనా రాబడి",
    ai_confidence: "విశ్వాసం",
    ai_spot_price: "స్పాట్ ధర",
    ai_net_margin: "నికర మార్జిన్",
    ai_per_quintal: "/క్వింటాల్",
    ai_ensemble: "ఎన్సెంబుల్",
    ai_apply: "సిఫారసు వర్తింపజేయి",
    ai_analyse: "AI సలహాదారుతో విశ్లేషణ",
    ai_compare: "మార్కెట్లను పోల్చండి",
    forecast_title: "7-రోజుల ధర సూచన",
    forecast_live: "లైవ్ సూచన",
    forecast_full: "పూర్తి సూచన",
    forecast_trend: "7 రోజుల ట్రెండ్",
    market_title: "మార్కెట్ లీడర్‌బోర్డ్",
    market_ranked: "మండీలు · నికర అంచనా రాబడి ప్రకారం ర్యాంక్",
    market_view_all: "అన్నీ చూడండి",
    market_hash: "#",
    market_col: "మార్కెట్",
    market_price: "ధర/క్వింట్",
    market_trend: "7 రోజుల ట్రెండ్",
    market_demand: "డిమాండ్",
    market_risk: "రిస్క్",
    market_status: "స్థితి",
    market_km: "కి.మీ",
    risk_title: "రిస్క్ మాట్రిక్స్",
    risk_live: "లైవ్ సూచికలు",
    risk_detail: "వివరాలు",
    sys_title: "సిస్టమ్ స్థితి",
    sys_infra: "మౌలిక సదుపాయాల ఆరోగ్యం",
    sys_ingestion: "ఇంజెషన్ ఇంజిన్",
    sys_forecast: "సూచన మోడళ్లు",
    sys_decision: "నిర్ణయ పొర",
    sys_quality: "డేటా నాణ్యత",
    sys_overall: "మొత్తం డేటా నాణ్యత",
    alert_intelligence: "intelligence సక్రియంగా ఉంది",
    alert_records: "APMC రికార్డులు చేర్చబడ్డాయి",
    alert_top_market: "అగ్ర మార్కెట్",
    live_feed: "లైవ్ ఫీడ్",
    settings_title: "సెట్టింగ్‌లు",
    settings_sub: "ప్రొఫైల్, నోటిఫికేషన్లు, డేటా ప్రాధాన్యతలు మరియు ప్లాట్‌ఫారమ్ కాన్ఫిగరేషన్.",
    settings_plan: "Enterprise ప్లాన్",
    settings_profile: "ప్రొఫైల్",
    settings_profile_desc: "ప్లాట్‌ఫారమ్‌లో మీ గుర్తింపు",
    settings_name: "పూర్తి పేరు",
    settings_email: "పని ఇమెయిల్",
    settings_org: "సంస్థ",
    settings_role: "పాత్ర",
    settings_save: "మార్పులు సేవ్ చేయి",
    settings_notifications: "నోటిఫికేషన్లు & హెచ్చరికలు",
    settings_notifications_desc: "ప్లాట్‌ఫారమ్ మీకు ఎలా చేరుకుంటుందో నియంత్రించండి",
    settings_locale: "భాష & ప్రాంతం",
    settings_locale_desc: "స్థానికీకరణ మరియు ఫార్మాటింగ్",
    settings_language: "భాష",
    settings_currency: "కరెన్సీ",
    settings_data: "డేటా ప్రాధాన్యతలు",
    settings_data_desc: "Intelligence పొర కాన్ఫిగరేషన్",
    settings_default_crop: "డిఫాల్ట్ పంట",
    settings_horizon: "సూచన హోరైజన్",
    settings_share_data: "అనామక డేటా పంచుకో",
    settings_share_data_desc: "మీ ప్రాంతం కోసం సూచన మోడళ్లను మెరుగుపరచండి",
    settings_security: "ఖాతా సురక్షితంగా ఉంది",
    settings_manage_security: "భద్రత నిర్వహించండి",
    auth_signin: "సైన్ ఇన్",
    auth_sub: "మీ ఆపరేషన్స్ కన్సోల్ మరియు AI intelligence పొరను యాక్సెస్ చేయండి.",
    auth_email: "పని ఇమెయిల్",
    auth_password: "పాస్‌వర్డ్",
    auth_forgot: "మర్చిపోయారా?",
    auth_signin_btn: "సైన్ ఇన్",
    auth_or: "లేదా దీనితో కొనసాగండి",
    auth_google: "Google SSO",
    auth_new: "కొత్తవారా?",
    auth_explore: "కన్సోల్ అన్వేషించండి"
  },
  kn: {
    nav_dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    nav_market: "ಮಾರುಕಟ್ಟೆ Intel",
    nav_forecast: "ಬೆಲೆ ಮುನ್ಸೂಚನೆ",
    nav_risk: "ಅಪಾಯ ಕೇಂದ್ರ",
    nav_advisor: "AI ಸಲಹೆಗಾರ",
    nav_reports: "ವರದಿಗಳು",
    nav_settings: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
    dash_title: "ಕಾರ್ಯಾಚರಣೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    dash_subtitle: "ಮಾರುಕಟ್ಟೆಗಳು, ಬೆಲೆಗಳು ಮತ್ತು ಪೂರೈಕೆ ಅಪಾಯದಲ್ಲಿ ನೈಜ-ಸಮಯ ಮಾಹಿತಿ",
    dash_syncing: "APMC ಡೇಟಾಸೆಟ್‌ಗಳಿಂದ ಲೈವ್ ಮಾಹಿತಿ ಸಿಂಕ್ ಆಗುತ್ತಿದೆ…",
    dash_export: "ವರದಿ ರಫ್ತು",
    dash_ask_ai: "AI ಸಲಹೆಗಾರರನ್ನು ಕೇಳಿ",
    dash_syncing_badge: "ಸಿಂಕ್ ಆಗುತ್ತಿದೆ…",
    dash_welcome: "ಮತ್ತೆ ಸ್ವಾಗತ",
    dash_greeting_morning: "ಶುಭೋದಯ",
    dash_greeting_afternoon: "ಶುಭ ಮಧ್ಯಾಹ್ನ",
    dash_greeting_evening: "ಶುಭ ಸಂಜೆ",
    kpi_active_crop: "ಸಕ್ರಿಯ ಬೆಳೆ",
    kpi_top_market: "ಉನ್ನತ ಮಾರುಕಟ್ಟೆ",
    kpi_expected_profit: "ನಿರೀಕ್ಷಿತ ಲಾಭ",
    kpi_ai_confidence: "AI ವಿಶ್ವಾಸ",
    kpi_risk_level: "ಅಪಾಯ ಮಟ್ಟ",
    kpi_model_ensemble: "12-ಮಾದರಿ ಎನ್ಸೆಂಬಲ್",
    kpi_risk_stable: "ಮುಂದಿನ 48 ಗಂಟೆ ಸ್ಥಿರ",
    ai_badge: "AI ಶಿಫಾರಸು",
    ai_sub: "ಲೈವ್ APMC ಫೀಡ್ · GradientBoosting ಎನ್ಸೆಂಬಲ್",
    ai_analyzing: "ಮಾರುಕಟ್ಟೆ ಮಾಹಿತಿ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ…",
    ai_market: "ಮಾರುಕಟ್ಟೆ",
    ai_revenue: "ಅಂದಾಜು ಆದಾಯ",
    ai_confidence: "ವಿಶ್ವಾಸ",
    ai_spot_price: "ಸ್ಪಾಟ್ ಬೆಲೆ",
    ai_net_margin: "ನಿವ್ವಳ ಮಾರ್ಜಿನ್",
    ai_per_quintal: "/ಕ್ವಿಂಟಾಲ್",
    ai_ensemble: "ಎನ್ಸೆಂಬಲ್",
    ai_apply: "ಶಿಫಾರಸು ಅನ್ವಯಿಸಿ",
    ai_analyse: "AI ಸಲಹೆಗಾರರೊಂದಿಗೆ ವಿಶ್ಲೇಷಣೆ",
    ai_compare: "ಮಾರುಕಟ್ಟೆಗಳನ್ನು ಹೋಲಿಸಿ",
    forecast_title: "7-ದಿನ ಬೆಲೆ ಮುನ್ಸೂಚನೆ",
    forecast_live: "ಲೈವ್ ಮುನ್ಸೂಚನೆ",
    forecast_full: "ಪೂರ್ಣ ಮುನ್ಸೂಚನೆ",
    forecast_trend: "7ದಿ ಟ್ರೆಂಡ್",
    market_title: "ಮಾರುಕಟ್ಟೆ ಲೀಡರ್‌ಬೋರ್ಡ್",
    market_ranked: "ಮಂಡಿಗಳು · ನಿವ್ವಳ ನಿರೀಕ್ಷಿತ ಆದಾಯದ ಪ್ರಕಾರ ಶ್ರೇಣಿ",
    market_view_all: "ಎಲ್ಲಾ ನೋಡಿ",
    market_hash: "#",
    market_col: "ಮಾರುಕಟ್ಟೆ",
    market_price: "ಬೆಲೆ/ಕ್ವಿಂ",
    market_trend: "7ದಿ ಟ್ರೆಂಡ್",
    market_demand: "ಬೇಡಿಕೆ",
    market_risk: "ಅಪಾಯ",
    market_status: "ಸ್ಥಿತಿ",
    market_km: "ಕಿ.ಮೀ",
    risk_title: "ಅಪಾಯ ಮ್ಯಾಟ್ರಿಕ್ಸ್",
    risk_live: "ಲೈವ್ ಸೂಚ್ಯಂಕಗಳು",
    risk_detail: "ವಿವರ",
    sys_title: "ಸಿಸ್ಟಮ್ ಸ್ಥಿತಿ",
    sys_infra: "ಮೂಲಸೌಕರ್ಯ ಆರೋಗ್ಯ",
    sys_ingestion: "ಇಂಜೆಕ್ಷನ್ ಎಂಜಿನ್",
    sys_forecast: "ಮುನ್ಸೂಚನೆ ಮಾದರಿಗಳು",
    sys_decision: "ನಿರ್ಧಾರ ಪದರ",
    sys_quality: "ಡೇಟಾ ಗುಣಮಟ್ಟ",
    sys_overall: "ಒಟ್ಟಾರೆ ಡೇಟಾ ಗುಣಮಟ್ಟ",
    alert_intelligence: "intelligence ಸಕ್ರಿಯ",
    alert_records: "APMC ದಾಖಲೆಗಳು ಸೇರಿಸಲಾಗಿದೆ",
    alert_top_market: "ಉನ್ನತ ಮಾರುಕಟ್ಟೆ",
    live_feed: "ಲೈವ್ ಫೀಡ್",
    settings_title: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
    settings_sub: "ಪ್ರೊಫೈಲ್, ಅಧಿಸೂಚನೆಗಳು, ಡೇಟಾ ಆದ್ಯತೆಗಳು ಮತ್ತು ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಕಾನ್ಫಿಗರೇಶನ್.",
    settings_plan: "Enterprise ಯೋಜನೆ",
    settings_profile: "ಪ್ರೊಫೈಲ್",
    settings_profile_desc: "ಪ್ಲಾಟ್‌ಫಾರ್ಮ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಗುರುತು",
    settings_name: "ಪೂರ್ಣ ಹೆಸರು",
    settings_email: "ಕೆಲಸದ ಇಮೇಲ್",
    settings_org: "ಸಂಸ್ಥೆ",
    settings_role: "ಪಾತ್ರ",
    settings_save: "ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ",
    settings_notifications: "ಅಧಿಸೂಚನೆಗಳು & ಎಚ್ಚರಿಕೆಗಳು",
    settings_notifications_desc: "ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ನಿಮ್ಮನ್ನು ಹೇಗೆ ತಲುಪುತ್ತದೆ ಎಂಬುದನ್ನು ನಿಯಂತ್ರಿಸಿ",
    settings_locale: "ಭಾಷೆ & ಪ್ರದೇಶ",
    settings_locale_desc: "ಸ್ಥಳೀಕರಣ ಮತ್ತು ಫಾರ್ಮ್ಯಾಟಿಂಗ್",
    settings_language: "ಭಾಷೆ",
    settings_currency: "ಕರೆನ್ಸಿ",
    settings_data: "ಡೇಟಾ ಆದ್ಯತೆಗಳು",
    settings_data_desc: "Intelligence ಪದರ ಕಾನ್ಫಿಗರೇಶನ್",
    settings_default_crop: "ಡಿಫಾಲ್ಟ್ ಬೆಳೆ",
    settings_horizon: "ಮುನ್ಸೂಚನೆ ಹಾರಿಜಾನ್",
    settings_share_data: "ಅನಾಮಧೇಯ ಡೇಟಾ ಹಂಚಿಕೊಳ್ಳಿ",
    settings_share_data_desc: "ನಿಮ್ಮ ಪ್ರದೇಶಕ್ಕಾಗಿ ಮುನ್ಸೂಚನೆ ಮಾದರಿಗಳನ್ನು ಸುಧಾರಿಸಿ",
    settings_security: "ಖಾತೆ ಸುರಕ್ಷಿತ",
    settings_manage_security: "ಭದ್ರತೆ ನಿರ್ವಹಿಸಿ",
    auth_signin: "ಸೈನ್ ಇನ್",
    auth_sub: "ನಿಮ್ಮ ಕಾರ್ಯಾಚರಣೆ ಕನ್ಸೋಲ್ ಮತ್ತು AI intelligence ಪದರವನ್ನು ಪ್ರವೇಶಿಸಿ.",
    auth_email: "ಕೆಲಸದ ಇಮೇಲ್",
    auth_password: "ಪಾಸ್‌ವರ್ಡ್",
    auth_forgot: "ಮರೆತಿದ್ದೀರಾ?",
    auth_signin_btn: "ಸೈನ್ ಇನ್",
    auth_or: "ಅಥವಾ ಇದರೊಂದಿಗೆ ಮುಂದುವರಿಯಿರಿ",
    auth_google: "Google SSO",
    auth_new: "ಹೊಸಬರೇ?",
    auth_explore: "ಕನ್ಸೋಲ್ ಅನ್ವೇಷಿಸಿ"
  },
  ml: {
    nav_dashboard: "ഡാഷ്‌ബോർഡ്",
    nav_market: "മാർക്കറ്റ് Intel",
    nav_forecast: "വില പ്രവചനം",
    nav_risk: "റിസ്ക് കേന്ദ്രം",
    nav_advisor: "AI ഉപദേഷ്ടാവ്",
    nav_reports: "റിപ്പോർട്ടുകൾ",
    nav_settings: "ക്രമീകരണങ്ങൾ",
    dash_title: "പ്രവർത്തന ഡാഷ്‌ബോർഡ്",
    dash_subtitle: "മാർക്കറ്റുകൾ, വിലകൾ, വിതരണ അപകടം എന്നിവയിൽ തത്സമയ ഇൻ്റലിജൻസ്",
    dash_syncing: "APMC ഡേറ്റാസെറ്റുകളിൽ നിന്ന് ലൈവ് ഇൻ്റലിജൻസ് സമന്വയിക്കുന്നു…",
    dash_export: "റിപ്പോർട്ട് കയറ്റുമതി",
    dash_ask_ai: "AI ഉപദേഷ്ടാവിനോട് ചോദിക്കുക",
    dash_syncing_badge: "സമന്വയിക്കുന്നു…",
    dash_welcome: "വീണ്ടും സ്വാഗതം",
    dash_greeting_morning: "സുപ്രഭാതം",
    dash_greeting_afternoon: "ശുഭ മധ്യാഹ്നം",
    dash_greeting_evening: "ശുഭ സന്ധ്യ",
    kpi_active_crop: "സജീവ വിള",
    kpi_top_market: "മികച്ച മാർക്കറ്റ്",
    kpi_expected_profit: "പ്രതീക്ഷിത ലാഭം",
    kpi_ai_confidence: "AI വിശ്വാസ്യത",
    kpi_risk_level: "റിസ്ക് നില",
    kpi_model_ensemble: "12-മോഡൽ ഒരുക്കം",
    kpi_risk_stable: "അടുത്ത 48 മണിക്കൂർ സ്ഥിരം",
    ai_badge: "AI ശുപാർശ",
    ai_sub: "ലൈവ് APMC ഫീഡ് · GradientBoosting ഒരുക്കം",
    ai_analyzing: "മാർക്കറ്റ് ഇൻ്റലിജൻസ് വിശകലനം ചെയ്യുന്നു…",
    ai_market: "മാർക്കറ്റ്",
    ai_revenue: "പ്രതീക്ഷിത വരുമാനം",
    ai_confidence: "വിശ്വാസ്യത",
    ai_spot_price: "സ്പോട്ട് വില",
    ai_net_margin: "നെറ്റ് മാർജിൻ",
    ai_per_quintal: "/ക്വിന്റൽ",
    ai_ensemble: "ഒരുക്കം",
    ai_apply: "ശുപാർശ പ്രയോഗിക്കുക",
    ai_analyse: "AI ഉപദേഷ്ടാവുമായി വിശകലനം",
    ai_compare: "മാർക്കറ്റുകൾ താരതമ്യം ചെയ്യുക",
    forecast_title: "7-ദിവസ വില പ്രവചനം",
    forecast_live: "ലൈവ് പ്രവചനം",
    forecast_full: "പൂർണ്ണ പ്രവചനം",
    forecast_trend: "7ദ് ട്രെൻഡ്",
    market_title: "മാർക്കറ്റ് ലീഡർബോർഡ്",
    market_ranked: "മണ്ടികൾ · നെറ്റ് പ്രതീക്ഷിത വരുമാനം അനുസരിച്ച് റാങ്ക്",
    market_view_all: "എല്ലാം കാണുക",
    market_hash: "#",
    market_col: "മാർക്കറ്റ്",
    market_price: "വില/ക്വിൻ",
    market_trend: "7ദ് ട്രെൻഡ്",
    market_demand: "ഡിമാൻഡ്",
    market_risk: "റിസ്ക്",
    market_status: "സ്ഥിതി",
    market_km: "കി.മീ",
    risk_title: "റിസ്ക് മാട്രിക്സ്",
    risk_live: "ലൈവ് സൂചകങ്ങൾ",
    risk_detail: "വിശദാംശങ്ങൾ",
    sys_title: "സിസ്റ്റം സ്ഥിതി",
    sys_infra: "ഇൻഫ്രാസ്ട്രക്ചർ ആരോഗ്യം",
    sys_ingestion: "ഇൻജസ്ഷൻ എൻജിൻ",
    sys_forecast: "പ്രവചന മോഡലുകൾ",
    sys_decision: "തീരുമാന പാളി",
    sys_quality: "ഡേറ്റ ഗുണനിലവാരം",
    sys_overall: "മൊത്തത്തിലുള്ള ഡേറ്റ ഗുണനിലവാരം",
    alert_intelligence: "intelligence സജീവം",
    alert_records: "APMC റെക്കോർഡുകൾ ചേർത്തു",
    alert_top_market: "മികച്ച മാർക്കറ്റ്",
    live_feed: "ലൈവ് ഫീഡ്",
    settings_title: "ക്രമീകരണങ്ങൾ",
    settings_sub: "പ്രൊഫൈൽ, അറിയിപ്പുകൾ, ഡേറ്റ മുൻഗണനകൾ, പ്ലാറ്റ്ഫോം കോൺഫിഗറേഷൻ.",
    settings_plan: "Enterprise പ്ലാൻ",
    settings_profile: "പ്രൊഫൈൽ",
    settings_profile_desc: "പ്ലാറ്റ്ഫോമിൽ നിങ്ങളുടെ ഐഡൻ്റിറ്റി",
    settings_name: "പൂർണ്ണ നാമം",
    settings_email: "ജോലി ഇമെയിൽ",
    settings_org: "സ്ഥാപനം",
    settings_role: "റോൾ",
    settings_save: "മാറ്റങ്ങൾ സംരക്ഷിക്കുക",
    settings_notifications: "അറിയിപ്പുകൾ & അലേർട്ടുകൾ",
    settings_notifications_desc: "പ്ലാറ്റ്ഫോം നിങ്ങളെ എങ്ങനെ ബന്ധപ്പെടുന്നുവെന്ന് നിയന്ത്രിക്കുക",
    settings_locale: "ഭാഷ & പ്രദേശം",
    settings_locale_desc: "പ്രാദേശികവൽക്കരണവും ഫോർമാറ്റിങ്ങും",
    settings_language: "ഭാഷ",
    settings_currency: "കറൻസി",
    settings_data: "ഡേറ്റ മുൻഗണനകൾ",
    settings_data_desc: "Intelligence പാളി കോൺഫിഗറേഷൻ",
    settings_default_crop: "ഡിഫോൾട്ട് വിള",
    settings_horizon: "പ്രവചന ഹൊറൈസൺ",
    settings_share_data: "അജ്ഞാത ഡേറ്റ പങ്കിടുക",
    settings_share_data_desc: "നിങ്ങളുടെ പ്രദേശത്തിനായി പ്രവചന മോഡലുകൾ മെച്ചപ്പെടുത്തുക",
    settings_security: "അക്കൗണ്ട് സുരക്ഷിതം",
    settings_manage_security: "സുരക്ഷ നിയന്ത്രിക്കുക",
    auth_signin: "സൈൻ ഇൻ",
    auth_sub: "നിങ്ങളുടെ ഓപ്പറേഷൻസ് കൺസോൾ, AI intelligence പാളി ആക്സസ് ചെയ്യുക.",
    auth_email: "ജോലി ഇമെയിൽ",
    auth_password: "പാസ്‌വേഡ്",
    auth_forgot: "മറന്നോ?",
    auth_signin_btn: "സൈൻ ഇൻ",
    auth_or: "അല്ലെങ്കിൽ ഇതുമായി തുടരുക",
    auth_google: "Google SSO",
    auth_new: "പുതിയ ഉപയോക്താവോ?",
    auth_explore: "കൺസോൾ പര്യവേക്ഷണം ചെയ്യുക"
  }
};
const I18nContext = reactExports.createContext({
  locale: "en",
  setLocale: () => {
  },
  t: (key) => translations.en[key] ?? key
});
function I18nProvider({ children }) {
  const saved = typeof localStorage !== "undefined" ? localStorage.getItem("smartag_locale") : null;
  const [locale, setLocaleState] = reactExports.useState(saved ?? "en");
  const setLocale = (l) => {
    setLocaleState(l);
    if (typeof localStorage !== "undefined") localStorage.setItem("smartag_locale", l);
  };
  const t = (key) => {
    const dict = translations[locale];
    return dict[key] ?? translations.en[key] ?? key;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(I18nContext.Provider, { value: { locale, setLocale, t }, children });
}
function useI18n() {
  return reactExports.useContext(I18nContext);
}
const THEME_MODES = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
  { id: "system", label: "System" }
];
const THEME_ACCENTS = [
  { id: "emerald", label: "Emerald", swatch: "oklch(0.45 0.12 160)" },
  { id: "blue", label: "Ocean", swatch: "oklch(0.48 0.16 250)" },
  { id: "amber", label: "Harvest", swatch: "oklch(0.62 0.14 68)" },
  { id: "violet", label: "Indigo", swatch: "oklch(0.50 0.18 285)" }
];
const MODE_KEY = "smartag_theme_mode";
const ACCENT_KEY = "smartag_theme_accent";
function readStoredMode() {
  if (typeof localStorage === "undefined") return "light";
  const v = localStorage.getItem(MODE_KEY);
  return v === "dark" || v === "system" ? v : "light";
}
function readStoredAccent() {
  if (typeof localStorage === "undefined") return "emerald";
  const v = localStorage.getItem(ACCENT_KEY);
  return v === "blue" || v === "amber" || v === "violet" ? v : "emerald";
}
function systemPrefersDark() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches;
}
function applyTheme(mode, accent) {
  const root = document.documentElement;
  const dark = mode === "dark" || mode === "system" && systemPrefersDark();
  root.classList.toggle("dark", dark);
  root.dataset.accent = accent;
  root.style.colorScheme = dark ? "dark" : "light";
}
const ThemeContext = reactExports.createContext({
  mode: "light",
  accent: "emerald",
  resolvedMode: "light",
  setMode: () => {
  },
  setAccent: () => {
  }
});
function ThemeProvider({ children }) {
  const [mode, setModeState] = reactExports.useState(readStoredMode);
  const [accent, setAccentState] = reactExports.useState(readStoredAccent);
  const [resolvedMode, setResolvedMode] = reactExports.useState(
    () => readStoredMode() === "dark" || readStoredMode() === "system" && systemPrefersDark() ? "dark" : "light"
  );
  reactExports.useLayoutEffect(() => {
    applyTheme(mode, accent);
    setResolvedMode(
      mode === "dark" || mode === "system" && systemPrefersDark() ? "dark" : "light"
    );
  }, [mode, accent]);
  reactExports.useEffect(() => {
    if (mode !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      applyTheme("system", accent);
      setResolvedMode(mq.matches ? "dark" : "light");
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [mode, accent]);
  const setMode = reactExports.useCallback((next) => {
    setModeState(next);
    localStorage.setItem(MODE_KEY, next);
  }, []);
  const setAccent = reactExports.useCallback((next) => {
    setAccentState(next);
    localStorage.setItem(ACCENT_KEY, next);
  }, []);
  const value = reactExports.useMemo(
    () => ({ mode, accent, resolvedMode, setMode, setAccent }),
    [mode, accent, resolvedMode, setMode, setAccent]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeContext.Provider, { value, children });
}
function useTheme() {
  return reactExports.useContext(ThemeContext);
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$9 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "SmartAg Ops" },
      { name: "description", content: "AI-driven market, price-forecast and risk intelligence platform for agricultural supply chains." },
      { property: "og:title", content: "SmartAg Ops" },
      { property: "og:description", content: "AI-driven market & risk intelligence for agricultural supply chains." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" }
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" },
      { rel: "stylesheet", href: appCss }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "en", suppressHydrationWarning: true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("head", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "script",
        {
          dangerouslySetInnerHTML: {
            __html: `(function(){try{var m=localStorage.getItem("smartag_theme_mode")||"light";var a=localStorage.getItem("smartag_theme_accent")||"emerald";var d=m==="dark"||(m==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);document.documentElement.dataset.accent=a;}catch(e){}})();`
          }
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$9.useRouteContext();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeProvider, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(I18nProvider, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }) }) });
}
const $$splitComponentImporter$8 = () => import("./settings-BCGOGArp.mjs");
const Route$8 = createFileRoute("/settings")({
  head: () => ({
    meta: [{
      title: "Settings · SmartAg"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./risk-BCvSVqmE.mjs");
const Route$7 = createFileRoute("/risk")({
  head: () => ({
    meta: [{
      title: "Risk Center · SmartAg"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./reports-BbOT2OHT.mjs");
const Route$6 = createFileRoute("/reports")({
  head: () => ({
    meta: [{
      title: "Reports · SmartAg"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./market-DH_B9TvR.mjs");
const Route$5 = createFileRoute("/market")({
  head: () => ({
    meta: [{
      title: "Market Intelligence · SmartAg"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./forecast-B8GGimNp.mjs");
const Route$4 = createFileRoute("/forecast")({
  head: () => ({
    meta: [{
      title: "Price Forecast · SmartAg"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./dashboard-C_Tl7w-O.mjs");
const Route$3 = createFileRoute("/dashboard")({
  head: () => ({
    meta: [{
      title: "Dashboard · SmartAg Ops"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./auth-Cc-o5S1N.mjs");
const Route$2 = createFileRoute("/auth")({
  head: () => ({
    meta: [{
      title: "Sign in · SmartAg Ops"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./advisor-BE7JFGzq.mjs");
const Route$1 = createFileRoute("/advisor")({
  head: () => ({
    meta: [{
      title: "AI Advisor · SmartAg"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./index-DjbdLRh9.mjs");
const Route = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "SmartAg Ops"
    }, {
      name: "description",
      content: "Enterprise mandi intelligence for Indian agriculture — live APMC prices, AI forecasts, risk monitoring, and sell/hold recommendations."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const SettingsRoute = Route$8.update({
  id: "/settings",
  path: "/settings",
  getParentRoute: () => Route$9
});
const RiskRoute = Route$7.update({
  id: "/risk",
  path: "/risk",
  getParentRoute: () => Route$9
});
const ReportsRoute = Route$6.update({
  id: "/reports",
  path: "/reports",
  getParentRoute: () => Route$9
});
const MarketRoute = Route$5.update({
  id: "/market",
  path: "/market",
  getParentRoute: () => Route$9
});
const ForecastRoute = Route$4.update({
  id: "/forecast",
  path: "/forecast",
  getParentRoute: () => Route$9
});
const DashboardRoute = Route$3.update({
  id: "/dashboard",
  path: "/dashboard",
  getParentRoute: () => Route$9
});
const AuthRoute = Route$2.update({
  id: "/auth",
  path: "/auth",
  getParentRoute: () => Route$9
});
const AdvisorRoute = Route$1.update({
  id: "/advisor",
  path: "/advisor",
  getParentRoute: () => Route$9
});
const IndexRoute = Route.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$9
});
const rootRouteChildren = {
  IndexRoute,
  AdvisorRoute,
  AuthRoute,
  DashboardRoute,
  ForecastRoute,
  MarketRoute,
  ReportsRoute,
  RiskRoute,
  SettingsRoute
};
const routeTree = Route$9._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: 1,
        retryDelay: 1e3
      }
    }
  });
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  LANGUAGES as L,
  THEME_MODES as T,
  useTheme as a,
  THEME_ACCENTS as b,
  router as r,
  useI18n as u
};
