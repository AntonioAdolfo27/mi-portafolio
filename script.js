:root{--bg:#eef1f4;--surface:#fff;--ink:#101a28;--muted:#55627a;--line:#d3dae3;--accent:#2548d9;--on-accent:#fff;--tint:#e3e9fb;
--head:'Bricolage Grotesque','Helvetica Neue',Arial,sans-serif;--body:'Instrument Sans','Helvetica Neue',Arial,sans-serif;
box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
@media(prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#0d1420;--surface:#141d2c;--ink:#e8edf5;--muted:#93a1b8;--line:#243148;--accent:#8aa9ff;--on-accent:#0d1420;--tint:#1b2842}}
:root[data-theme="dark"]{--bg:#0d1420;--surface:#141d2c;--ink:#e8edf5;--muted:#93a1b8;--line:#243148;--accent:#8aa9ff;--on-accent:#0d1420;--tint:#1b2842}
html{scroll-behavior:smooth;scroll-padding-top:calc(env(safe-area-inset-top,0px) + 72px)}
*,*::before,*::after{box-sizing:border-box;margin:0}
body{background:var(--bg);color:var(--ink);font:400 1.0625rem/1.65 var(--body);-webkit-font-smoothing:antialiased}
body::before{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);background:var(--bg);z-index:30}
a{color:inherit}
:focus-visible{outline:2px solid var(--accent);outline-offset:3px;border-radius:4px}
.wrap{max-width:1120px;margin:0 auto;padding:0 24px}
h1,h2,h3{font-family:var(--head);line-height:1.08;letter-spacing:-.02em}
h2{font-size:clamp(1.9rem,4vw,2.8rem);font-weight:700;max-width:18ch}
section{padding:88px 0;border-top:1px solid var(--line)}
.lead{color:var(--muted);max-width:62ch;margin-top:16px}

/* header */
header{position:sticky;top:env(safe-area-inset-top,0px);z-index:40;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
.bar{display:flex;align-items:center;justify-content:space-between;height:64px}
.brand{font:800 1.25rem var(--head);text-decoration:none;letter-spacing:-.03em}
nav{display:flex;align-items:center;gap:26px;font-size:.95rem}
nav a{text-decoration:none;color:var(--muted)}
nav a:hover{color:var(--ink)}
.tools{display:flex;gap:10px;align-items:center}
.icon-btn{width:38px;height:38px;border-radius:50%;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;display:grid;place-items:center}
.icon-btn svg{width:18px;height:18px}
.btn{display:inline-block;padding:12px 22px;border-radius:8px;font-weight:600;font-size:.97rem;text-decoration:none;border:1px solid var(--accent);background:var(--accent);color:var(--on-accent);cursor:pointer;font-family:var(--body);transition:transform .15s}
.btn:hover{transform:translateY(-1px)}
.btn.ghost{background:transparent;color:var(--ink);border-color:var(--line)}
.btn.sm{padding:8px 16px;font-size:.9rem}

/* hero */
.hero{border:0;padding:72px 0 80px}
.hero-grid{display:grid;grid-template-columns:1.35fr 1fr;gap:56px;align-items:end}
.status{display:inline-flex;align-items:center;gap:10px;font-size:.92rem;color:var(--muted);margin-bottom:26px}
.status i{width:9px;height:9px;border-radius:50%;background:#22a06b;box-shadow:0 0 0 4px color-mix(in srgb,#22a06b 22%,transparent)}
h1{font-size:clamp(3.2rem,9vw,7.2rem);font-weight:800;letter-spacing:-.045em;line-height:.92}
h1 span{display:block;overflow:hidden}
h1 b{display:block;font-weight:inherit;animation:up .9s cubic-bezier(.2,.8,.2,1) both}
h1 span:nth-child(2) b{animation-delay:.12s;color:var(--accent)}
@keyframes up{from{transform:translateY(105%)}}
.role{font:600 clamp(1.1rem,2vw,1.4rem)/1.3 var(--head);margin-top:28px}
.hero p.lead{font-size:1.15rem}
.cta{display:flex;gap:12px;flex-wrap:wrap;margin-top:32px}
.sheet{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:6px 24px}
.sheet h2{font-size:1rem;font-weight:700;padding:16px 0 4px;max-width:none}
.sheet dl>div{display:flex;justify-content:space-between;gap:20px;padding:13px 0;border-top:1px solid var(--line);font-size:.95rem}
.sheet dl>div:first-child{border-top:0}
.sheet dt{color:var(--muted)}
.sheet dd{text-align:right;font-weight:500}

/* services */
.srv{display:grid;grid-template-columns:repeat(3,1fr);gap:0;margin-top:48px;border:1px solid var(--line);border-radius:14px;overflow:hidden;background:var(--surface)}
.srv article{padding:32px 28px;border-left:1px solid var(--line)}
.srv article:first-child{border-left:0}
.srv svg{width:30px;height:30px;stroke:var(--accent);fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;margin-bottom:22px}
.srv h3{font-size:1.35rem;margin-bottom:10px}
.srv p{color:var(--muted);font-size:.97rem}
.srv ul{list-style:none;padding:0;margin-top:18px;display:flex;flex-wrap:wrap;gap:6px}
.srv li,.tags span{font-size:.82rem;padding:3px 10px;border-radius:99px;background:var(--tint);color:var(--ink)}

/* projects */
.proj{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:48px}
.card{display:flex;flex-direction:column;background:var(--surface);border:1px solid var(--line);border-radius:14px;overflow:hidden}
.shot{display:block;aspect-ratio:16/10;padding:18px 18px 0;background:var(--c1)}
.win{height:100%;background:var(--c2);border-radius:8px 8px 0 0;overflow:hidden;box-shadow:0 -1px 0 rgba(0,0,0,.08)}
.win i{display:block;height:18px;background:rgba(0,0,0,.14)}
.win div{padding:16px}
.win em{display:block;height:9px;border-radius:5px;background:var(--c1);margin-bottom:9px;width:70%}
.win em:nth-child(2){width:48%;opacity:.55}
.win u{display:block;margin-top:14px;width:84px;height:22px;border-radius:5px;background:var(--c1)}
.card-body{padding:22px 24px 24px;display:flex;flex-direction:column;flex:1}
.card h3{font-size:1.2rem}
.card p{color:var(--muted);font-size:.95rem;margin:8px 0 16px}
.tags{display:flex;gap:6px;flex-wrap:wrap;margin-top:auto;padding-bottom:18px}
.card a.go{font-weight:600;color:var(--accent);text-decoration:none}
.card a.go:hover{text-decoration:underline}

/* stack */
.stack{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:48px}
.stack div{border-top:2px solid var(--ink);padding-top:16px}
.stack h3{font-size:1.1rem;margin-bottom:4px}
.stack small{display:block;color:var(--muted);font-size:.88rem;margin-bottom:14px}
.stack ul{list-style:none;padding:0}
.stack li{padding:8px 0;border-top:1px solid var(--line);font-size:.97rem}

/* method + about */
.two{display:grid;grid-template-columns:1fr 1.2fr;gap:64px}
.steps{list-style:none;padding:0;counter-reset:s;margin-top:8px}
.steps li{counter-increment:s;display:grid;grid-template-columns:44px 1fr;gap:6px 0;padding:22px 0;border-top:1px solid var(--line)}
.steps li::before{content:counter(s);font:700 1.5rem var(--head);color:var(--accent);grid-row:span 2}
.steps strong{font-family:var(--head);font-size:1.12rem}
.steps span{color:var(--muted);font-size:.96rem}
.certs{list-style:none;padding:0;margin-top:28px}
.certs li{display:flex;justify-content:space-between;gap:16px;align-items:center;padding:14px 0;border-top:1px solid var(--line)}
.certs a{font-size:.88rem;color:var(--accent);white-space:nowrap}

/* contact */
.contact{display:grid;grid-template-columns:1fr 1.2fr;gap:64px}
.ways{list-style:none;padding:0;margin-top:28px}
.ways li{padding:14px 0;border-top:1px solid var(--line)}
.ways small{display:block;color:var(--muted);font-size:.85rem}
.ways a{font-weight:500;text-decoration:none}
.ways a:hover{color:var(--accent)}
form{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:28px;display:grid;gap:16px}
label{display:grid;gap:6px;font-size:.9rem;font-weight:500}
input,textarea{font:inherit;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:8px;padding:11px 13px;width:100%}
input:focus,textarea:focus{outline:2px solid var(--accent);outline-offset:1px;border-color:transparent}
.row{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.msg{font-size:.9rem;color:var(--muted);min-height:1.4em}
footer{border-top:1px solid var(--line);padding:28px 0;color:var(--muted);font-size:.9rem}
footer .wrap{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}

@media(max-width:900px){
 .hero-grid,.two,.contact{grid-template-columns:1fr;gap:40px}
 .srv,.proj,.stack{grid-template-columns:1fr}
 .srv article{border-left:0;border-top:1px solid var(--line)}.srv article:first-child{border-top:0}
 nav a:not(.btn){display:none}
 section{padding:64px 0}
}
@media(max-width:560px){.row{grid-template-columns:1fr}.certs li{flex-direction:column;align-items:flex-start;gap:4px}}
@media(prefers-reduced-motion:reduce){h1 b{animation:none}html{scroll-behavior:auto}.btn{transition:none}}