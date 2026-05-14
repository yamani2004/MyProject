import { useState, useEffect, useRef } from "react";

const SITES = [
  { id:1, name:"Amazon India", nameAr:"أمازون الهند", url:"https://www.amazon.in", logo:"🛒", category:["إلكترونيات","ملابس","غذاء","جميع الفئات"], desc:"أكبر منصة تسوق في الهند، تضم ملايين المنتجات بأسعار تنافسية", rating:4.8, shipping:"شحن دولي متاح", color:"#FF9900", badge:"الأكثر شعبية" },
  { id:2, name:"Flipkart", nameAr:"فليب كارت", url:"https://www.flipkart.com", logo:"🏪", category:["إلكترونيات","ملابس","جميع الفئات"], desc:"ثاني أكبر منصة هندية، متميزة في الإلكترونيات والأزياء", rating:4.6, shipping:"شحن دولي محدود", color:"#2874F0", badge:"إلكترونيات #1" },
  { id:3, name:"Myntra", nameAr:"منترا", url:"https://www.myntra.com", logo:"👗", category:["ملابس"], desc:"المنصة الأولى للأزياء والملابس في الهند، ماركات عالمية وهندية", rating:4.5, shipping:"عبر وسطاء", color:"#FF3F6C", badge:"أزياء #1" },
  { id:4, name:"Meesho", nameAr:"ميشو", url:"https://www.meesho.com", logo:"💎", category:["ملابس","جميع الفئات"], desc:"أسعار مذهلة على الملابس والمنتجات اليومية، مناسب للجملة", rating:4.3, shipping:"عبر وسطاء", color:"#9B2BE1", badge:"أرخص الأسعار" },
  { id:5, name:"Nykaa", nameAr:"نيكا", url:"https://www.nykaa.com", logo:"💄", category:["ملابس","جميع الفئات"], desc:"منصة متخصصة في مستحضرات التجميل والعناية الشخصية", rating:4.4, shipping:"عبر وسطاء", color:"#FC2779", badge:"تجميل #1" },
  { id:6, name:"BigBasket", nameAr:"بيغ باسكت", url:"https://www.bigbasket.com", logo:"🥦", category:["غذاء"], desc:"أكبر منصة للبقالة والمواد الغذائية في الهند، منتجات طازجة وعضوية", rating:4.5, shipping:"محلي فقط", color:"#84C225", badge:"غذاء #1" },
  { id:7, name:"JioMart", nameAr:"جيو مارت", url:"https://www.jiomart.com", logo:"🏬", category:["غذاء","إلكترونيات","جميع الفئات"], desc:"منصة ريلاينس للتسوق الشامل، بقالة وإلكترونيات بأسعار مدعومة", rating:4.2, shipping:"محدود دولياً", color:"#0066CC", badge:"متعدد الفئات" },
  { id:8, name:"IndiaMART", nameAr:"إنديا مارت", url:"https://www.indiamart.com", logo:"🏭", category:["إلكترونيات","غذاء","ملابس","جميع الفئات"], desc:"أكبر سوق B2B هندي، مثالي للجملة والتجار والمصنّعين", rating:4.4, shipping:"شحن دولي للجملة", color:"#F26522", badge:"جملة وتجارة" },
  { id:9, name:"Snapdeal", nameAr:"سناب ديل", url:"https://www.snapdeal.com", logo:"⚡", category:["إلكترونيات","ملابس","جميع الفئات"], desc:"عروض وخصومات يومية على آلاف المنتجات المتنوعة", rating:4.1, shipping:"محدود دولياً", color:"#E40046", badge:"عروض يومية" },
  { id:10, name:"Tata CLiQ", nameAr:"تاتا كليك", url:"https://www.tatacliq.com", logo:"⭐", category:["إلكترونيات","ملابس","جميع الفئات"], desc:"منصة تاتا الفاخرة للإلكترونيات والأزياء والمنتجات الراقية", rating:4.6, shipping:"شحن دولي متاح", color:"#1C1C3A", badge:"فئة راقية" },
];

const CATEGORIES = ["الكل","إلكترونيات","ملابس","غذاء","جميع الفئات"];
const GREEN = "#2E7D32";
const LIGHT_GREEN = "#43A047";
const ORANGE = "#F5A623";
const DARK = "#0f1a0f";
const CARD_BG = "#111d11";
const BORDER = "#1e3a1e";

async function askClaude(messages) {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error("API key not set");
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method:"POST",
    headers:{"Content-Type":"application/json","x-api-key":apiKey},
    body: JSON.stringify({
      model:"claude-sonnet-4-20250514",
      max_tokens:1000,
      system:`أنت مساعد بوابة الهند الذكي. متخصص في التسوق من الهند للعرب والخليج.
تعرف جميع مواقع التسوق الهندية الكبيرة: Amazon India وFlipkart وMyntra وMeesho وBigBasket وJioMart وIndiaMART وSnapdeal وTata CLiQ.
تساعد في اختيار أفضل موقع حسب الاحتياج، وتقدم نصائح عملية حول الشحن والجمارك والأسعار والدفع.
اجب دائماً بالعربية بشكل واضح ومختصر وودود. استخدم إيموجي بشكل خفيف.`,
      messages,
    }),
  });
  const data = await res.json();
  return data.content?.map(b => b.text || "").join("") || "عذراً، حدث خطأ.";
}

const LogoSVG = ({ size = 48 }) => (
  <svg viewBox="0 0 100 95" width={size} height={size} xmlns="http://www.w3.org/2000/svg">
    {[0,1,2,3,4].map(r=>[0,1,2,3,4].map(c=><circle key={`r${r}${c}`} cx={72+c*5} cy={5+r*5} r="1.5" fill={GREEN} opacity="0.4"/>))}
    {[0,1,2,3,4].map(r=>[0,1,2,3,4].map(c=><circle key={`l${r}${c}`} cx={3+c*5} cy={5+r*5} r="1.5" fill={GREEN} opacity="0.4"/>))}
    <path d="M10 85 L10 42 Q10 5 50 5 Q90 5 90 42 L90 85 L76 85 L76 42 Q76 18 50 18 Q24 18 24 42 L24 85 Z" fill={GREEN}/>
    <path d="M28 85 L28 46 Q28 26 50 26 Q72 26 72 46 L72 85 L60 85 L60 48 Q60 37 50 37 Q40 37 40 48 L40 85 Z" fill={ORANGE}/>
    <path d="M40 85 L40 52 Q40 44 50 44 Q60 44 60 52 L60 85 Z" fill="white" opacity="0.92"/>
    <rect x="10" y="83" width="80" height="4" rx="2" fill={GREEN}/>
  </svg>
);

export default function App() {
  const [category, setCategory] = useState("الكل");
  const [search, setSearch] = useState("");
  const [chat, setChat] = useState([{ role:"assistant", content:"مرحباً بك في بوابة الهند! 👋 أنا مساعدك الذكي للتسوق من الهند. كيف أساعدك؟" }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [activeTab, setActiveTab] = useState("sites");
  const chatEndRef = useRef(null);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior:"smooth" }); }, [chat]);

  const filtered = SITES.filter(s => {
    const matchCat = category === "الكل" || s.category.includes(category);
    const matchSearch = !search || s.nameAr.includes(search) || s.name.toLowerCase().includes(search.toLowerCase()) || s.desc.includes(search);
    return matchCat && matchSearch;
  });

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role:"user", content:input };
    const newChat = [...chat, userMsg];
    setChat(newChat);
    setInput("");
    setLoading(true);
    try {
      const reply = await askClaude(newChat.map(m => ({ role:m.role, content:m.content })));
      setChat([...newChat, { role:"assistant", content:reply }]);
    } catch {
      setChat([...newChat, { role:"assistant", content:"⚠️ حدث خطأ، حاول مجدداً." }]);
    }
    setLoading(false);
  };

  return (
    <div style={{ fontFamily:"'Cairo','Tajawal',sans-serif", direction:"rtl", minHeight:"100vh", background:DARK, color:"#e8f5e9" }}>
      <style>{`
        * { box-sizing:border-box; margin:0; padding:0; }
        ::-webkit-scrollbar { width:6px; } ::-webkit-scrollbar-track { background:${DARK}; } ::-webkit-scrollbar-thumb { background:${GREEN}; border-radius:3px; }
        .card { transition:all 0.3s ease; }
        .card:hover { transform:translateY(-5px); box-shadow:0 16px 40px rgba(46,125,50,0.3) !important; }
        .cat-btn { transition:all 0.2s ease; }
        .cat-btn:hover { background:${GREEN} !important; color:white !important; }
        @keyframes fadeIn { from{opacity:0;transform:translateY(8px);} to{opacity:1;transform:translateY(0);} }
        .msg { animation:fadeIn 0.3s ease; }
        @keyframes spin { to{transform:rotate(360deg);} }
        .spinner { animation:spin 1s linear infinite; display:inline-block; }
        @keyframes pulse { 0%,100%{box-shadow:0 0 0 0 rgba(46,125,50,0.5);} 50%{box-shadow:0 0 0 12px rgba(46,125,50,0);} }
        .pulse { animation:pulse 2s infinite; }
        @keyframes slideIn { from{opacity:0;transform:translateY(20px);} to{opacity:1;transform:translateY(0);} }
        .chat-panel { animation:slideIn 0.3s ease; }
        a { transition: opacity 0.2s; } a:hover { opacity: 0.85; }
      `}</style>

      {/* HEADER */}
      <div style={{ background:"linear-gradient(135deg,#0d1a0d,#162416)", borderBottom:`1px solid ${BORDER}`, padding:"0 20px" }}>
        <div style={{ maxWidth:1100, margin:"0 auto", padding:"14px 0", display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:12 }}>
          <div style={{ display:"flex", alignItems:"center", gap:14 }}>
            <LogoSVG size={50}/>
            <div>
              <div style={{ fontSize:20, fontWeight:900, color:"#fff", lineHeight:1.1 }}>بوابة الهند</div>
              <div style={{ fontSize:10, color:ORANGE, fontWeight:700, letterSpacing:"1px" }}>BAWAABAT ALHIND</div>
              <div style={{ fontSize:10, color:"#66bb6a", marginTop:1 }}>دليل التسوق الهندي للعالم العربي</div>
            </div>
          </div>
          <div style={{ display:"flex", gap:8, alignItems:"center" }}>
            <div style={{ background:"#162416", borderRadius:8, padding:"6px 14px", border:`1px solid ${BORDER}`, display:"flex", alignItems:"center", gap:8 }}>
              <span style={{ fontSize:12, color:"#66bb6a" }}>🕌 خليج</span>
              <span style={{ width:1, height:14, background:BORDER }}/>
              <span style={{ fontSize:12, color:"#66bb6a" }}>🌍 عرب</span>
            </div>
            <button onClick={()=>setShowChat(!showChat)} style={{ background:`linear-gradient(135deg,${GREEN},${LIGHT_GREEN})`, border:"none", borderRadius:8, padding:"9px 16px", color:"#fff", fontFamily:"Cairo", fontWeight:700, fontSize:13, cursor:"pointer" }}>
              🤖 المساعد الذكي
            </button>
          </div>
        </div>
      </div>

      {/* HERO */}
      <div style={{ background:`linear-gradient(160deg,#162416,${DARK})`, padding:"40px 20px 30px", textAlign:"center", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:-80, left:"8%", width:220, height:220, borderRadius:"50%", background:`radial-gradient(circle,${GREEN}18,transparent 70%)`, pointerEvents:"none" }}/>
        <div style={{ position:"absolute", top:-50, right:"5%", width:160, height:160, borderRadius:"50%", background:`radial-gradient(circle,${ORANGE}12,transparent 70%)`, pointerEvents:"none" }}/>
        <div style={{ display:"flex", justifyContent:"center", marginBottom:16 }}>
          <LogoSVG size={90}/>
        </div>
        <h1 style={{ fontSize:"clamp(22px,4vw,36px)", fontWeight:900, color:"#fff", marginBottom:8 }}>
          بوابة الهند{" "}
          <span style={{ background:`linear-gradient(90deg,${GREEN},${ORANGE})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>للتسوق العربي</span>
        </h1>
        <p style={{ color:"#81c784", fontSize:14, maxWidth:500, margin:"0 auto 26px", lineHeight:1.8 }}>
          دليلك الشامل لأفضل المواقع الرسمية الهندية — منتجات أصيلة بأسعار لا تُقارن للخليج والعالم العربي
        </p>
        <div style={{ maxWidth:460, margin:"0 auto" }}>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍  ابحث عن موقع أو منتج..."
            style={{ width:"100%", padding:"13px 20px", borderRadius:12, border:`1px solid ${BORDER}`, background:"#162416", color:"#e8f5e9", fontFamily:"Cairo", fontSize:14, outline:"none" }}/>
        </div>
        <div style={{ display:"flex", justifyContent:"center", gap:28, marginTop:26, flexWrap:"wrap" }}>
          {[["10+","مواقع رسمية"],["⭐","تقييمات موثوقة"],["🚢","خيارات شحن"],["🤖","مساعد ذكي"]].map(([v,l])=>(
            <div key={l} style={{ textAlign:"center" }}>
              <div style={{ fontSize:20, fontWeight:900, color:ORANGE }}>{v}</div>
              <div style={{ fontSize:11, color:"#66bb6a" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ maxWidth:1100, margin:"0 auto", padding:"0 20px" }}>
        <div style={{ display:"flex", gap:4, margin:"22px 0 16px", borderBottom:`1px solid ${BORDER}` }}>
          {[["sites","🏪 المواقع"],["tips","💡 نصائح الشراء"]].map(([t,l])=>(
            <button key={t} onClick={()=>setActiveTab(t)} style={{ background:"none", border:"none", padding:"10px 18px", color:activeTab===t?ORANGE:"#66bb6a", fontFamily:"Cairo", fontWeight:700, fontSize:14, cursor:"pointer", borderBottom:activeTab===t?`2px solid ${ORANGE}`:"2px solid transparent", transition:"all 0.2s" }}>{l}</button>
          ))}
        </div>

        {activeTab==="sites" && (
          <>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:20 }}>
              {CATEGORIES.map(c=>(
                <button key={c} className="cat-btn" onClick={()=>setCategory(c)}
                  style={{ padding:"7px 16px", borderRadius:20, border:`1px solid ${category===c?GREEN:BORDER}`, background:category===c?GREEN:"#162416", color:category===c?"#fff":"#66bb6a", fontFamily:"Cairo", fontSize:13, fontWeight:600, cursor:"pointer", whiteSpace:"nowrap" }}>
                  {c}
                </button>
              ))}
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:16, paddingBottom:50 }}>
              {filtered.map(site=>(
                <div key={site.id} className="card" style={{ background:CARD_BG, borderRadius:16, border:`1px solid ${BORDER}`, overflow:"hidden" }}>
                  <div style={{ padding:"18px 18px 14px", borderBottom:`1px solid ${BORDER}` }}>
                    <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:10 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                        <div style={{ width:48, height:48, borderRadius:12, background:site.color+"20", border:`1px solid ${site.color}40`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>{site.logo}</div>
                        <div>
                          <div style={{ fontSize:15, fontWeight:700, color:"#fff" }}>{site.nameAr}</div>
                          <div style={{ fontSize:11, color:"#66bb6a" }}>{site.name}</div>
                        </div>
                      </div>
                      <span style={{ background:site.color+"25", color:site.color, borderRadius:6, padding:"3px 8px", fontSize:10, fontWeight:700, whiteSpace:"nowrap", flexShrink:0 }}>{site.badge}</span>
                    </div>
                    <p style={{ color:"#81c784", fontSize:12, lineHeight:1.7, marginTop:12 }}>{site.desc}</p>
                  </div>
                  <div style={{ padding:"12px 18px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                    <div style={{ display:"flex", gap:12 }}>
                      <span style={{ color:ORANGE, fontSize:12 }}>⭐ {site.rating}</span>
                      <span style={{ color:"#66bb6a", fontSize:11 }}>📦 {site.shipping}</span>
                    </div>
                    <a href={site.url} target="_blank" rel="noreferrer"
                      style={{ background:`linear-gradient(135deg,${GREEN},${LIGHT_GREEN})`, color:"#fff", borderRadius:8, padding:"7px 14px", fontSize:12, fontWeight:700, textDecoration:"none", fontFamily:"Cairo" }}>
                      زيارة الموقع ↗
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab==="tips" && (
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:16, paddingBottom:50 }}>
            {[
              { icon:"🚢", title:"خيارات الشحن", text:"استخدم شركات وساطة مثل MyUS أو Aramex Shop&Ship لاستلام مشترياتك في الخليج بسهولة" },
              { icon:"💱", title:"العملة والأسعار", text:"الروبية الهندية رخيصة جداً. 1 ريال = ~23 روبية. وفّر ما بين 40-70% مقارنة بالأسواق المحلية" },
              { icon:"🛃", title:"الجمارك", text:"تأكد من قوانين الجمارك لبلدك. معظم دول الخليج تسمح باستيراد منتجات بقيمة معينة بلا رسوم" },
              { icon:"🔒", title:"الأمان في الدفع", text:"استخدم بطاقات ائتمان دولية أو PayPal للحماية من الاحتيال وضمان استرداد الأموال" },
              { icon:"📦", title:"الجملة والتجارة", text:"IndiaMART الأفضل للجملة. تواصل مباشرة مع المصنّعين واحصل على أسعار خاصة" },
              { icon:"⭐", title:"ضمان الجودة", text:"اقرأ التقييمات دائماً. Amazon India وTata CLiQ لديهما سياسات إرجاع قوية وموثوقة" },
            ].map(tip=>(
              <div key={tip.title} className="card" style={{ background:CARD_BG, borderRadius:16, border:`1px solid ${BORDER}`, padding:20 }}>
                <div style={{ fontSize:28, marginBottom:12 }}>{tip.icon}</div>
                <div style={{ fontSize:14, fontWeight:700, color:"#fff", marginBottom:8 }}>{tip.title}</div>
                <div style={{ fontSize:13, color:"#81c784", lineHeight:1.7 }}>{tip.text}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* CHAT PANEL */}
      {showChat && (
        <div className="chat-panel" style={{ position:"fixed", bottom:20, left:20, width:"clamp(300px,90vw,380px)", height:500, background:"#0d1a0d", borderRadius:20, border:`1px solid ${GREEN}50`, boxShadow:"0 20px 60px #000b", display:"flex", flexDirection:"column", zIndex:1000, overflow:"hidden" }}>
          <div style={{ background:`linear-gradient(135deg,${GREEN},${LIGHT_GREEN})`, padding:"14px 16px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <LogoSVG size={32}/>
              <div>
                <div style={{ fontSize:13, fontWeight:700, color:"#fff" }}>مساعد بوابة الهند</div>
                <div style={{ fontSize:10, color:"#c8e6c9" }}>متخصص في التسوق من الهند</div>
              </div>
            </div>
            <button onClick={()=>setShowChat(false)} style={{ background:"#fff2", border:"none", borderRadius:6, width:28, height:28, cursor:"pointer", color:"#fff", fontSize:14 }}>✕</button>
          </div>
          <div style={{ flex:1, overflowY:"auto", padding:14, display:"flex", flexDirection:"column", gap:10 }}>
            {chat.map((m,i)=>(
              <div key={i} className="msg" style={{ display:"flex", justifyContent:m.role==="user"?"flex-start":"flex-end" }}>
                <div style={{ maxWidth:"82%", padding:"10px 14px", borderRadius:m.role==="user"?"4px 14px 14px 14px":"14px 4px 14px 14px", background:m.role==="user"?"#1a2e1a":`linear-gradient(135deg,${GREEN},${LIGHT_GREEN})`, color:"#fff", fontSize:13, lineHeight:1.65 }}>
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display:"flex", justifyContent:"flex-end" }}>
                <div style={{ background:"#1a2e1a", borderRadius:"14px 4px 14px 14px", padding:"10px 14px", color:"#66bb6a", fontSize:13 }}>
                  <span className="spinner">⏳</span> جاري التفكير...
                </div>
              </div>
            )}
            <div ref={chatEndRef}/>
          </div>
          <div style={{ padding:"10px 12px", borderTop:`1px solid ${BORDER}`, display:"flex", gap:8 }}>
            <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&sendMessage()}
              placeholder="اسألني عن أي موقع..."
              style={{ flex:1, background:"#162416", border:`1px solid ${BORDER}`, borderRadius:10, padding:"10px 14px", color:"#e8f5e9", fontFamily:"Cairo", fontSize:13, outline:"none" }}/>
            <button onClick={sendMessage} disabled={loading}
              style={{ background:`linear-gradient(135deg,${GREEN},${LIGHT_GREEN})`, border:"none", borderRadius:10, width:42, cursor:"pointer", fontSize:16 }}>➤</button>
          </div>
        </div>
      )}

      {!showChat && (
        <button className="pulse" onClick={()=>setShowChat(true)}
          style={{ position:"fixed", bottom:24, left:24, width:58, height:58, borderRadius:"50%", background:`linear-gradient(135deg,${GREEN},${LIGHT_GREEN})`, border:"none", cursor:"pointer", boxShadow:`0 8px 24px ${GREEN}60`, zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center" }}>
          <LogoSVG size={30}/>
        </button>
      )}

      {/* FOOTER */}
      <div style={{ background:"#0d1a0d", borderTop:`1px solid ${BORDER}`, padding:"16px 20px", textAlign:"center" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:10 }}>
          <LogoSVG size={24}/>
          <span style={{ color:"#66bb6a", fontSize:12 }}>بوابة الهند © 2025 — جميع الحقوق محفوظة</span>
        </div>
      </div>
    </div>
  );
}
