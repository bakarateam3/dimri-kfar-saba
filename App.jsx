import React, { useState, useEffect, useRef } from 'react';
import { Search, ShieldAlert, ShieldCheck, XOctagon, Fingerprint, Phone, Hash, User, Car, Loader2, X } from 'lucide-react';

const subscribers = [
  { firstName: "עבד", lastName: "חאג' יחיא", id: "301686101", phone: "0544281893", vehicleNum: "36788104", vehicleType: "MG" },
  { firstName: "ניר", lastName: "בר", id: "123456789", phone: "0544400458", vehicleNum: "29514702", vehicleType: "מסחרי" },
  { firstName: "עדי", lastName: "סאסי", id: "204572564", phone: "0546588991", vehicleNum: "45025602", vehicleType: "ניסאן קשקאי" },
  { firstName: "מאי", lastName: "לוי", id: "212900047", phone: "0548188426", vehicleNum: "43150503", vehicleType: "מזדה מהCX30" },
  { firstName: "ניר", lastName: "שושני", id: "032357766", phone: "0543234360", vehicleNum: "1383837", vehicleType: "טויוטה אוריס סטיישן" },
  { firstName: "הילה", lastName: "תבור", id: "038050233", phone: "0525622580", vehicleNum: "64725501", vehicleType: "סיטרואן" },
  { firstName: "נופית", lastName: "רושפלד", id: "027969021", phone: "0547505845", vehicleNum: "1586834", vehicleType: "מיצובישי ספייס סטאר" },
  { firstName: "נתי", lastName: "שרביט", id: "053003091", phone: "0547289417", vehicleNum: "51986901", vehicleType: "יונדאי" },
  { firstName: "סאלם", lastName: "אבו רביעה", id: "058150946", phone: "0505223760", vehicleNum: "5873386", vehicleType: "טויוטה" },
  { firstName: "שלום", lastName: "שגיב", id: "023634819", phone: "0522800147", vehicleNum: "60558502", vehicleType: "סקודה" },
  { firstName: "גריגורי", lastName: "אייפרמן", id: "310094990", phone: "0522226794", vehicleNum: "59268901", vehicleType: "Toyota CHR" },
  { firstName: "גילי", lastName: "רוور", id: "025670381", phone: "0524850080", vehicleNum: "9109356", vehicleType: "טויוטה לנדקרוזר" },
  { firstName: "גדעון", lastName: "פיק", id: "032019838", phone: "0545316531", vehicleNum: "49686901", vehicleType: "גיפ גרנד צירוקי" },
  { firstName: "זהבה", lastName: "רוט", id: "050583293", phone: "0522540042", vehicleNum: "11772602", vehicleType: "רנו קולאוס" },
  { firstName: "ניר", lastName: "פישמן", id: "033137365", phone: "0504272211", vehicleNum: "51287203", vehicleType: "טסלה" },
  { firstName: "רועי", lastName: "סלע", id: "312272677", phone: "0527979039", vehicleNum: "5559173", vehicleType: "סיאט איביזה" },
  { firstName: "רועי", lastName: "סלע", id: "312272677", phone: "0527979039", vehicleNum: "18709002", vehicleType: "קיה סטוניק" },
  { firstName: "עמית", lastName: "תבול", id: "039396320", phone: "0524413366", vehicleNum: "40042202", vehicleType: "יונדאי" },
  { firstName: "עמית", lastName: "ברר", id: "200762128", phone: "0544230458", vehicleNum: "63631202", vehicleType: "יונדאי טוסון" },
  { firstName: "אלון", lastName: "בן שושן", id: "029470754", phone: "0544896762", vehicleNum: "44915203", vehicleType: "סוזוקי" },
  { firstName: "מיה", lastName: "ברקוביץ", id: "039793799", phone: "0547276860", vehicleNum: "30567702", vehicleType: "5008 פיג'ו" },
  { firstName: "רועי", lastName: "תבול", id: "039576764", phone: "0523983344", vehicleNum: "87094602", vehicleType: "טויוטה" },
  { firstName: "מאיר ושרון", lastName: "רוטברג", id: "054280094", phone: "0544697070", vehicleNum: "72326602", vehicleType: "וולוו" },
  { firstName: "אבי", lastName: "זאקוטו", id: "025094053", phone: "0507210051", vehicleNum: "5353913", vehicleType: "סוזוקי" },
  { firstName: "אריאל", lastName: "רוטברג", id: "322867391", phone: "0546288070", vehicleNum: "60389603", vehicleType: "פיאט" },
  { firstName: "דורון", lastName: "גוז", id: "022591044", phone: "0546743041", vehicleNum: "74562102", vehicleType: "גרנד צ'ירוקי" },
  { firstName: "אלי", lastName: "גולן", id: "052087996", phone: "0542537557", vehicleNum: "72597301", vehicleType: "פרטי" },
  { firstName: "עדי", lastName: "נגלר", id: "039648308", phone: "0542227498", vehicleNum: "32767904", vehicleType: "טסלה" },
  { firstName: "עלא", lastName: "בלעום", id: "205967938", phone: "0528602375", vehicleNum: "25751701", vehicleType: "אודי" },
  { firstName: "מאיר", lastName: "רוטברג", id: "054280094", phone: "0544697070", vehicleNum: "72326602", vehicleType: "וולוו" },
  { firstName: "איתי", lastName: "שאולין", id: "066158718", phone: "0545999985", vehicleNum: "59869503", vehicleType: "רנו" },
  { firstName: "רון", lastName: "בנה", id: "300056553", phone: "0547981259", vehicleNum: "61519303", vehicleType: "Tesla Y" },
  { firstName: "אסנת", lastName: "פרויד", id: "031499023", phone: "0526880941", vehicleNum: "84985003", vehicleType: "קיה פיקנטו" },
  { firstName: "גבי", lastName: "פרויד", id: "015553415", phone: "0526880941", vehicleNum: "81121303", vehicleType: "סקודה אוקטביה" },
  { firstName: "עינת", lastName: "גולן", id: "035677830", phone: "0542537550", vehicleNum: "29998602", vehicleType: "שברולט" },
  { firstName: "לירון", lastName: "גפן", id: "300521432", phone: "0542440738", vehicleNum: "13799701", vehicleType: "קיה נירו" },
  { firstName: "גל", lastName: "וגנר אבי", id: "204057665", phone: "0509911156", vehicleNum: "4054658", vehicleType: "סוזוקי סוויפט" },
  { firstName: "ליאת", lastName: "טל", id: "028986206", phone: "0506221363", vehicleNum: "70598301", vehicleType: "קאיה סטוניק" },
  { firstName: "מאיה", lastName: "ליאני", id: "039982467", phone: "0548052545", vehicleNum: "65166703", vehicleType: "פגו" },
  { firstName: "01", lastName: "חסון", id: "043396266", phone: "0525956659", vehicleNum: "17486301", vehicleType: "יונדאי" }
];

const levenshteinDistance = (str1 = '', str2 = '') => {
  const track = Array(str2.length + 1).fill(null).map(() => Array(str1.length + 1).fill(null));
  for (let i = 0; i <= str1.length; i++) track[0][i] = i;
  for (let j = 0; j <= str2.length; j++) track[j][0] = j;
  for (let j = 1; j <= str2.length; j++) {
    for (let i = 1; i <= str1.length; i++) {
      const indicator = str1[i - 1] === str2[j - 1] ? 0 : 1;
      track[j][i] = Math.min(track[j][i - 1] + 1, track[j - 1][i] + 1, track[j - 1][i - 1] + indicator);
    }
  }
  return track[str2.length][str1.length];
};

const DataCell = ({ label, value, icon: Icon, delay }) => (
  <div 
    className="group relative flex flex-col p-4 bg-zinc-900/40 border border-white/[0.04] rounded-2xl hover:bg-zinc-800/50 transition-all duration-300"
    style={{ animation: `fadeSlideUp 0.5s ease-out ${delay}s forwards`, opacity: 0 }}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    <div className="flex items-center gap-2 mb-2 text-zinc-500">
      <Icon className="w-4 h-4" strokeWidth={2} />
      <span className="text-[11px] font-semibold uppercase tracking-widest">{label}</span>
    </div>
    <span className="text-sm sm:text-base font-medium text-zinc-100 tracking-wide">{value}</span>
  </div>
);

export default function App() {
  const [inputValue, setInputValue] = useState('');
  const [result, setResult] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes fadeSlideUp {
        0% { opacity: 0; transform: translateY(12px) scale(0.98); }
        100% { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes pulseGlow {
        0%, 100% { opacity: 0.4; transform: scale(1); }
        50% { opacity: 0.6; transform: scale(1.05); }
      }
      .bg-noise {
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
        opacity: 0.03;
        pointer-events: none;
      }
      .glass-panel {
        background: linear-gradient(145deg, rgba(24,24,27,0.8) 0%, rgba(9,9,11,0.9) 100%);
        box-shadow: 0 0 0 1px rgba(255,255,255,0.05), 0 24px 48px -12px rgba(0,0,0,0.5);
        backdrop-filter: blur(24px);
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    if (!inputValue.trim()) return;

    setIsSearching(true);
    setResult(null);

    setTimeout(() => {
      const query = inputValue.trim().replace(/\s+/g, ' ');
      const isNumeric = /^\d+$/.test(query.replace(/-/g, ''));
      let found = null;

      if (isNumeric) {
        const cleanQuery = query.replace(/-/g, '');
        found = subscribers.find(sub => sub.vehicleNum === cleanQuery || sub.phone === cleanQuery || sub.id === cleanQuery);
      } else {
        const words = query.split(' ');
        if (words.length >= 2) {
          found = subscribers.find(sub => levenshteinDistance(query, `${sub.firstName} ${sub.lastName}`) <= 2);
        }
      }
      setResult(found || 'not_found');
      setIsSearching(false);
    }, 600);
  };

  const handleClear = () => {
    setInputValue('');
    setResult(null);
    inputRef.current?.focus();
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#09090b] text-zinc-100 flex items-center justify-center p-4 sm:p-6 font-sans relative overflow-hidden selection:bg-indigo-500/30">
      
      <div className="absolute inset-0 bg-noise z-0"></div>
      <div className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] rounded-full bg-indigo-900/20 blur-[120px] mix-blend-screen pointer-events-none" style={{animation: 'pulseGlow 10s ease-in-out infinite'}}></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-emerald-900/10 blur-[100px] mix-blend-screen pointer-events-none"></div>

      <div className="w-full max-w-[680px] relative z-10">
        
        <div className="glass-panel rounded-[2rem] sm:rounded-[2.5rem] p-5 sm:p-10 transition-all duration-500 relative overflow-hidden">
          
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

          <header className="flex flex-col items-center mb-8 text-center relative">
            <div className="relative mb-4 sm:mb-6 group cursor-default">
              <div className="absolute inset-0 bg-indigo-500/20 rounded-2xl blur-xl group-hover:bg-indigo-500/30 transition-all duration-500"></div>
              <div className="relative h-14 w-14 sm:h-16 sm:w-16 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center shadow-2xl">
                <ShieldCheck className="text-indigo-400 w-7 h-7 sm:w-8 sm:h-8" strokeWidth={1.5} />
              </div>
            </div>
            <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white mb-2">
              בקרת כניסה מבצעית
            </h1>
            <p className="text-zinc-400 font-medium text-xs sm:text-sm tracking-wide">
              דימרי סנטר, כפר-סבא
            </p>
          </header>

          <div className="relative overflow-hidden bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 mb-8 flex items-start gap-3 sm:gap-4">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-500/50"></div>
            <ShieldAlert className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" strokeWidth={2} />
            <p className="text-amber-200/90 text-xs sm:text-sm font-medium leading-relaxed tracking-wide">
              כניסת רכבים מותנית באישור מרכז הבקרה בין השעות <span className="text-amber-400 font-bold">21:30 ל-08:00</span> בבוקר למחרת.
            </p>
          </div>

          <form onSubmit={handleSearch} className="mb-8 relative z-20">
            {/* הנחיות בולטות מחוץ לשדה הקלט */}
            <div className="mb-4">
              <p className="text-zinc-400 text-sm font-medium mb-2.5 px-1">ניתן לחפש במערכת באמצעות אחד מהנתונים הבאים:</p>
              <div className="flex flex-wrap gap-2 px-1">
                <span className="px-3 py-1.5 bg-zinc-800/60 border border-zinc-700/50 rounded-lg text-xs font-medium text-zinc-300">מספר רכב</span>
                <span className="px-3 py-1.5 bg-zinc-800/60 border border-zinc-700/50 rounded-lg text-xs font-medium text-zinc-300">מספר טלפון</span>
                <span className="px-3 py-1.5 bg-zinc-800/60 border border-zinc-700/50 rounded-lg text-xs font-medium text-zinc-300">תעודת זהות</span>
                <span className="px-3 py-1.5 bg-zinc-800/60 border border-zinc-700/50 rounded-lg text-xs font-medium text-zinc-300">שם פרטי ושם משפחה</span>
              </div>
            </div>
            
            <div className={`relative flex items-center bg-zinc-950/50 rounded-2xl border transition-all duration-300 ${isFocused ? 'border-indigo-500/50 shadow-[0_0_0_2px_rgba(99,102,241,0.1)]' : 'border-white/10'}`}>  
              <div className="pl-2 pr-3 sm:pr-5">
                <Search className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors duration-300 ${isFocused ? 'text-indigo-400' : 'text-zinc-500'}`} />
              </div>
              
              <input
                ref={inputRef}
                type="text"
                placeholder="הקלד נתון לחיפוש..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                className="w-full bg-transparent py-4 sm:py-5 text-zinc-100 placeholder:text-zinc-500 outline-none text-base sm:text-lg font-medium"
              />
              
              {inputValue.length > 0 && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="p-1.5 sm:p-2 mr-1 sm:mr-2 text-zinc-500 hover:text-white transition-colors duration-200 rounded-full hover:bg-zinc-800"
                  aria-label="נקה חיפוש"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              )}

              <div className="p-1.5 sm:p-2 mr-1">
                <button
                  type="submit"
                  disabled={isSearching || !inputValue.trim()}
                  className="h-10 sm:h-12 px-4 sm:px-6 bg-white text-zinc-950 hover:bg-zinc-200 disabled:bg-zinc-800 disabled:text-zinc-500 font-semibold text-sm sm:text-base rounded-xl transition-all duration-300 active:scale-[0.98] flex items-center justify-center min-w-[70px] sm:min-w-[100px]"
                >
                  {isSearching ? <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" /> : "אימות"}
                </button>
              </div>
            </div>
          </form>

          <div className="relative min-h-[220px] sm:min-h-[260px] flex flex-col justify-start">
            
            {!result && !isSearching && (
              <div className="absolute inset-0 flex items-center justify-center opacity-40 pointer-events-none" style={{ animation: 'fadeSlideUp 0.6s ease-out forwards' }}>
                <p className="text-zinc-600 text-xs sm:text-sm font-medium tracking-wide">המערכת ממתינה לקלט נתונים</p>
              </div>
            )}

            {result === 'not_found' && (
              <div className="w-full bg-rose-500/5 border border-rose-500/20 rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center text-center" style={{ animation: 'fadeSlideUp 0.4s ease-out forwards' }}>
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-rose-500/10 rounded-2xl flex items-center justify-center border border-rose-500/20 mb-4 sm:mb-5">
                  <XOctagon className="w-6 h-6 sm:w-8 sm:h-8 text-rose-500" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-rose-400 mb-2 tracking-tight">לא נמצאה התאמה במאגר</h3>
                <p className="text-rose-500/60 text-xs sm:text-sm font-medium">אנא ודא את תקינות הנתונים ונסה שנית.</p>
              </div>
            )}

            {typeof result === 'object' && result !== null && (
              <div className="w-full" style={{ animation: 'fadeSlideUp 0.4s ease-out forwards' }}>
                
                <div className="relative overflow-hidden bg-emerald-500/10 border border-emerald-500/20 rounded-t-3xl p-4 sm:p-6 flex flex-col items-center">
                  <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"></div>
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent pointer-events-none"></div>
                  
                  <div className="flex items-center gap-2 sm:gap-3 relative z-10">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                      <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400" strokeWidth={2.5} />
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-emerald-400 tracking-tight">כניסה מאושרת</h2>
                  </div>
                </div>

                <div className="bg-zinc-950/40 border-x border-b border-white/[0.04] rounded-b-3xl p-3 sm:p-6 grid grid-cols-2 gap-2 sm:gap-4 relative backdrop-blur-md">
                  <DataCell label="שם פרטי" value={result.firstName} icon={User} delay={0.1} />
                  <DataCell label="שם משפחה" value={result.lastName} icon={User} delay={0.15} />
                  <DataCell label="סוג רכב" value={result.vehicleType} icon={Car} delay={0.2} />
                  <DataCell label="מספר רכב" value={result.vehicleNum} icon={Hash} delay={0.25} />
                  <DataCell label="ת.ז." value={result.id} icon={Fingerprint} delay={0.3} />
                  <DataCell label="טלפון" value={result.phone} icon={Phone} delay={0.35} />
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}