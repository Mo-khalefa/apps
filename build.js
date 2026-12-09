#!/usr/bin/env node
// يبني صفحات الموقع من apps.json.
// لإضافة تطبيق جديد: ضيف عنصر في apps.json وبعدين شغّل:  node build.js
const fs = require('fs');
const path = require('path');

const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'apps.json'), 'utf8'));
const S = data.site;
const base = S.base.endsWith('/') ? S.base : S.base + '/';
const abs = (p) => (/^https?:/i.test(p) ? p : base + String(p).replace(/^\//, ''));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const CSS = `
:root{--bg1:#120a2a;--bg2:#3b0f6b;--bg3:#6a1fb0;--gold:#ffc61a;--coral:#ff7a5c;--soft:#e8defa;--muted:#cbb8ee}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-text-size-adjust:100%}
body{font-family:"Segoe UI",Tahoma,"Noto Sans Arabic","Noto Naskh Arabic",Arial,sans-serif;background:linear-gradient(160deg,var(--bg1),var(--bg2) 60%,var(--bg3));color:#fff;min-height:100vh;line-height:1.8;display:flex;flex-direction:column}
.wrap{width:100%;max-width:760px;margin:0 auto;padding:34px 18px 26px;flex:1}
a{color:var(--gold)}
.brand{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;margin-bottom:26px}
.brand .mark{width:74px;height:74px;border-radius:22px;background:linear-gradient(145deg,#2a1350,#5b1a9c);border:1px solid rgba(255,198,26,.45);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1.7rem;color:var(--gold);box-shadow:0 10px 30px rgba(0,0,0,.45)}
.brand h1{font-size:2rem;letter-spacing:.3px;margin-top:6px}
.brand .tag{color:var(--coral);font-weight:700;font-size:1.05rem}
.intro{max-width:560px;margin:0 auto 26px;text-align:center;color:var(--soft);font-size:1.02rem}
.grid{display:grid;gap:14px;grid-template-columns:1fr;max-width:600px;margin:0 auto}
@media(min-width:620px){.grid{grid-template-columns:repeat(auto-fit,minmax(270px,1fr))}}
.card{display:flex;align-items:center;gap:14px;background:rgba(255,255,255,.075);border:1px solid rgba(255,255,255,.14);border-radius:20px;padding:14px;text-decoration:none;color:#fff;transition:background .15s,transform .15s,border-color .15s}
.card:hover,.card:focus-visible{background:rgba(255,255,255,.12);border-color:rgba(255,198,26,.5);transform:translateY(-2px);outline:none}
.card img{width:64px;height:64px;border-radius:16px;flex:0 0 auto;box-shadow:0 6px 18px rgba(0,0,0,.45);background:#1a1030}
.card .t{flex:1;min-width:0}
.card h2{font-size:1.18rem;color:var(--gold)}
.card p{font-size:.92rem;color:var(--soft);line-height:1.6}
.card .arrow{flex:0 0 auto;display:flex;align-items:center;color:var(--muted);transition:color .15s,transform .15s}
.card:hover .arrow,.card:focus-visible .arrow{color:var(--gold);transform:translateX(-3px)}
footer{margin-top:34px;padding-top:18px;border-top:1px solid rgba(255,255,255,.12);text-align:center;font-size:.9rem;color:var(--muted)}
footer .wa{display:inline-block;margin-top:10px;color:var(--muted);text-decoration:none;font-size:.88rem;border-bottom:1px dotted rgba(203,184,238,.5)}
/* app page */
.hero{text-align:center;margin-bottom:8px}
.hero img.icon{width:132px;height:132px;border-radius:30px;box-shadow:0 12px 40px rgba(0,0,0,.55);background:#1a1030}
.hero h1{font-size:2.3rem;color:var(--gold);margin-top:14px;line-height:1.3}
.hero .tag{font-size:1.22rem;color:var(--coral);font-weight:700}
.hero p.desc{max-width:560px;margin:14px auto 0;color:var(--soft);font-size:1.02rem}
.share{max-width:460px;margin:24px auto 0;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.13);border-radius:22px;padding:18px 16px}
.share h2{font-size:1.12rem;color:#fff;margin-bottom:12px;font-weight:700}
.btn{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;margin:10px auto 0;padding:15px 16px;border-radius:16px;font-size:1.08rem;font-weight:700;text-decoration:none;border:0;cursor:pointer;font-family:inherit;line-height:1.4}
.btn svg{width:20px;height:20px;flex:0 0 auto;fill:currentColor}
.btn.fb{background:linear-gradient(90deg,#ffc61a,#ffab00);color:#241203;box-shadow:0 10px 26px rgba(255,198,26,.28)}
.btn.fb:hover{filter:brightness(1.05)}
.btn.wa{background:#1fa855;color:#fff}
.btn.wa:hover{background:#22b95d}
.btn.ghost{background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.22);font-size:.98rem;padding:12px}
.btn.ghost:hover{background:rgba(255,255,255,.16)}
.hint{font-size:.86rem;color:var(--muted);margin-top:12px;line-height:1.7}
h2.sec{margin:32px 0 12px;font-size:1.32rem;color:var(--gold);text-align:center}
.shots{display:flex;gap:12px;overflow-x:auto;padding:6px 4px 14px;scroll-snap-type:x mandatory;direction:rtl;-webkit-overflow-scrolling:touch;scrollbar-width:thin;scrollbar-color:#ffc61a33 transparent}
.shots img{height:min(430px,60vh);width:auto;aspect-ratio:468/1013;border-radius:18px;scroll-snap-align:center;flex:0 0 auto;box-shadow:0 8px 24px rgba(0,0,0,.5);background:#1a1030}
.dl{max-width:460px;margin:0 auto}
.back{display:inline-block;margin-top:22px;font-size:.92rem;color:var(--muted);text-decoration:none}
.back:hover{color:var(--gold)}
`;

const ICON_FB = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`;
const ICON_WA = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`;

const head = ({ title, desc, canonical, ogTitle, ogDesc, ogImage, favicon }) => `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(S.name)}">
<meta property="og:locale" content="ar_AR">
<meta property="og:title" content="${esc(ogTitle)}">
<meta property="og:description" content="${esc(ogDesc)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${esc(abs(ogImage))}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(ogTitle)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(ogTitle)}">
<meta name="twitter:description" content="${esc(ogDesc)}">
<meta name="twitter:image" content="${esc(abs(ogImage))}">
<link rel="icon" href="${esc(favicon)}">
<style>${CSS}</style>`;

const footer = () => `<footer>
<div><span dir="ltr">© ${S.year} ${esc(S.name)}</span> — كل الحقوق محفوظة.</div>
<a class="wa" href="https://wa.me/201094645454" target="_blank" rel="noopener">يهمني رأيك</a>
</footer>`;

const copyScript = `<script>
document.querySelectorAll('[data-copy]').forEach(function(b){
  var label=b.getAttribute('data-label')||b.textContent;
  b.addEventListener('click',function(){
    var done=function(){b.textContent='اتنسخ ✓';setTimeout(function(){b.textContent=label;},2000);};
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(b.getAttribute('data-copy')).then(done,function(){b.textContent='انسخه من شريط العنوان';});}
    else{b.textContent='انسخه من شريط العنوان';}
  });
});
</script>`;

// ---------- hub ----------
function buildHub() {
  const url = base;
  const cards = data.apps
    .map((a) => `      <a class="card" href="${esc(a.slug)}/">
        <img src="${esc(abs(a.icon))}" alt="" width="64" height="64" loading="lazy">
        <span class="t"><h2>${esc(a.name)}</h2><p>${esc(a.short)}</p></span>
        <span class="arrow" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg></span>
      </a>`)
    .join('\n');
  const fbShare = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
  const waShare = 'https://wa.me/?text=' + encodeURIComponent(`${S.ogTitle} ${url}`);

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
${head({
    title: `${S.name} | ${S.tagline}`,
    desc: S.ogDesc,
    canonical: url,
    ogTitle: S.ogTitle,
    ogDesc: S.ogDesc,
    ogImage: S.ogImage,
    favicon: 'favicon.png',
  })}
</head>
<body>
<div class="wrap">
  <header class="brand">
    <div class="mark" aria-hidden="true">M</div>
    <h1>${esc(S.name)}</h1>
    <div class="tag">${esc(S.tagline)}</div>
  </header>
  <p class="intro">${esc(S.intro)}</p>
  <main class="grid">
${cards}
  </main>
  <div class="share">
    <h2>شارك الصفحة</h2>
    <a class="btn fb" href="${esc(fbShare)}" target="_blank" rel="noopener">${ICON_FB} شارك على فيسبوك</a>
    <a class="btn wa" href="${esc(waShare)}" target="_blank" rel="noopener">${ICON_WA} شارك على واتساب</a>
    <button class="btn ghost" type="button" data-copy="${esc(url)}" data-label="انسخ الرابط">انسخ الرابط</button>
  </div>
  ${footer()}
</div>
${copyScript}
</body>
</html>
`;
}

// ---------- app page ----------
function buildApp(a) {
  const url = base + a.slug + '/';
  const appAbs = (p) => (/^https?:/i.test(p) ? p : url + String(p).replace(/^\.\//, ''));
  const fbShare = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
  const waShare = 'https://wa.me/?text=' + encodeURIComponent(`${a.name}: ${a.tagline}\n${a.ogDesc}\n${url}`);
  const shots = (a.shots || [])
    .map((s) => `    <img src="${esc(appAbs(s.src))}" alt="${esc(s.alt)}" width="468" height="1013" loading="lazy">`)
    .join('\n');
  const links = (a.links || [])
    .map((l) => `      <a class="btn ${l.primary ? 'fb' : 'ghost'}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`)
    .join('\n');

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
${head({
    title: `${a.ogTitle} | ${S.name}`,
    desc: a.ogDesc,
    canonical: url,
    ogTitle: a.ogTitle,
    ogDesc: a.ogDesc,
    ogImage: appAbs(a.ogImage),
    favicon: appAbs(a.favicon || 'favicon.png'),
  })}
</head>
<body>
<div class="wrap">
  <div class="hero">
    <img class="icon" src="${esc(appAbs(a.icon))}" alt="${esc(a.name)}" width="132" height="132">
    <h1>${esc(a.name)}</h1>
    <div class="tag">${esc(a.tagline)}</div>
    <p class="desc">${esc(a.desc)}</p>
  </div>

  <div class="share">
    <h2>شارك اللعبة مع صحابك</h2>
    <a class="btn fb" href="${esc(fbShare)}" target="_blank" rel="noopener">${ICON_FB} شارك على فيسبوك</a>
    <a class="btn wa" href="${esc(waShare)}" target="_blank" rel="noopener">${ICON_WA} شارك على واتساب</a>
    <button class="btn ghost" type="button" data-copy="${esc(url)}" data-label="انسخ الرابط">انسخ الرابط</button>
    <p class="hint">الزرار بيفتح نافذة البوست في فيسبوك، وإنت اللي بتختار تنشر ولا تلغي.</p>
  </div>

  ${shots ? `<h2 class="sec">صور من اللعبة</h2>\n  <div class="shots">\n${shots}\n  </div>` : ''}

  <h2 class="sec">نزّل اللعبة</h2>
  <div class="dl">
${links}
  </div>

  <div style="text-align:center"><a class="back" href="../">كل تطبيقات ${esc(S.name)} ←</a></div>
  ${footer()}
</div>
${copyScript}
</body>
</html>
`;
}

fs.writeFileSync(path.join(__dirname, 'index.html'), buildHub(), 'utf8');
for (const a of data.apps) {
  const dir = path.join(__dirname, a.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), buildApp(a), 'utf8');
}
console.log('built: index.html + ' + data.apps.map((a) => a.slug + '/index.html').join(', '));
