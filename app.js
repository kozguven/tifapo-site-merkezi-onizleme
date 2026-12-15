/* Tifapo Site Merkezi — tıklanabilir prototip (Webizmo). Tüm veriler örnektir. */
(() => {
const D = window.DATA;
const S = { env: "canli", authed: sessionStorage.getItem("tf_auth") === "1", wiz: null, editSite: "s1", editPage: "home", device: "desk", lead: "L-1042" };
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const app = $("#app");

function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("on"), 2600); }

/* ---------- icons ---------- */
const I = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  sites: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
  inbox: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 13l3-8h12l3 8v6H3z"/><path d="M3 13h5l1 3h6l1-3h5"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5 6.5-5s5.7 1.5 6.5 5M16 4.5a3.5 3.5 0 0 1 0 7M18 15c2 .6 3.2 2.2 3.5 5"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  road: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20L8 4M20 20L16 4M12 6v2M12 11v2M12 16v2"/></svg>',
  menu: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'
};
const mark = (s = 30) => `<svg width="${s}" height="${s}" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2 L27 28 L16 22 L5 28Z" fill="#fff"/><path d="M16 2 L21 14 L11 14Z" fill="#E0313A"/></svg>`;

/* ---------- illustrations: building facades as SVG ---------- */
function skyline(color = "#fff", seed = 0) {
  const b = [[0, 120, 70], [78, 40, 90], [176, 90, 60], [244, 10, 100], [352, 70, 80]];
  let out = "";
  b.forEach(([x, y, w], i) => {
    const yy = y + ((seed * 13 + i * 7) % 30);
    out += `<rect x="${x}" y="${yy}" width="${w}" height="${400 - yy}" fill="${color}" opacity="${0.16 + (i % 3) * 0.07}"/>`;
    for (let wy = yy + 16; wy < 380; wy += 22) for (let wx = x + 10; wx < x + w - 12; wx += 16)
      out += `<rect x="${wx}" y="${wy}" width="8" height="12" fill="${color}" opacity="${((wx + wy + seed) % 5) ? 0.22 : 0.55}"/>`;
  });
  return `<svg class="sky" viewBox="0 0 440 400" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">${out}</svg>`;
}
function facade(hue, color) {
  const bgs = [["#D9E2F2", "#8DA3CF"], ["#EDE4D6", "#B99B6E"], ["#DDE9E4", "#7FA897"]][hue % 3];
  let w = "";
  for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) w += `<rect x="${22 + c * 26}" y="${24 + r * 20}" width="18" height="12" fill="${(r + c + hue) % 4 ? "#fff" : color}" opacity="${(r + c + hue) % 4 ? 0.65 : 0.8}"/>`;
  return `<svg class="img" viewBox="0 0 280 150" preserveAspectRatio="xMidYMid slice" style="display:block;width:100%;background:${bgs[0]}"><rect x="12" y="14" width="256" height="136" fill="${bgs[1]}"/>${w}<rect x="0" y="140" width="280" height="10" fill="#2B3550" opacity=".25"/></svg>`;
}

/* ---------- client website renderer (used by wizard, cards, editor) ---------- */
function renderSite(site, lang = "tr", over = {}) {
  const t = D.i18n[lang] || D.i18n.tr;
  const tpl = site.template;
  const rtl = lang === "ar";
  const heroA = over.heroA ?? (tpl === "tek" ? t.tek : t.heroA);
  const heroB = over.heroB ?? (tpl === "tek" ? "" : t.heroB);
  const sub = over.sub ?? (tpl === "tek" ? t.tekSub : t.sub);
  const fields = over.fields || [true, true, true];
  const cards = D.listings.map(l => `<div class="wcard">${facade(l.hue, site.color)}<div class="body"><div class="k">${t[l.kind]}</div><h3>${esc(l.title[lang] || l.title.tr)}</h3><div class="pr"><span>${l.m2} ${t.m2}</span><b>${esc(l.price[lang] || l.price.tr)}</b></div></div></div>`).join("");
  const formFields = [`<div>${t.f[0]}</div>`, `<div>${t.f[1]}</div>`, `<div class="full">${t.f[2]}</div>`].filter((_, i) => fields[i]).join("");
  const search = tpl === "vitrin" ? `<div class="wsearch"><div>${rtl ? "الموقع" : lang === "en" ? "Location" : "Konum"}</div><div>${rtl ? "النوع" : lang === "en" ? "Type" : "Tür"}</div><div>${t.m2}</div><b>${rtl ? "بحث" : lang === "en" ? "Search" : "Ara"}</b></div>` : "";
  return `<div class="ws t-${tpl}" dir="${rtl ? "rtl" : "ltr"}" lang="${lang}" style="--c:${site.color}">
    <div class="wnav"><div class="wlogo"><em></em>${esc(site.name)}</div><div class="links">${t.nav.map(n => `<span>${n}</span>`).join("")}</div><span class="wbtn">${t.cta}</span></div>
    <div class="whero">${tpl !== "vitrin" ? skyline("#fff", site.name.length) : ""}<h1>${esc(heroA)}${heroB ? "<br>" + esc(heroB) : ""}</h1><p>${esc(sub)}</p>${search}${tpl !== "vitrin" ? `<span class="wcta">${t.cta}</span>` : ""}</div>
    ${tpl === "tek" ? "" : `<div class="wsec"><h2>${t.list}</h2><div class="wgrid">${cards}</div></div>`}
    <div class="wsec" style="background:#F7F8FB"><h2>${t.form}</h2><div class="wform">${formFields}<div class="send">${t.send}</div></div></div>
    <div class="wfoot"><span>© 2026 ${esc(site.name)}</span><span>${esc(site.domain || "alanadiniz.com")}</span></div>
  </div>`;
}

/* ---------- shell ---------- */
const NAV = [
  ["genel", "Genel bakış", "home"], ["siteler", "Siteler", "sites"], ["duzenle", "Sayfa ve form düzenleme", "edit"],
  ["basvurular", "Form başvuruları", "inbox"], "-", ["kullanicilar", "Kullanıcılar ve yetkiler", "users"],
  ["sistem", "Yedek ve güvenlik", "shield"], ["yol", "Aşamalar", "road"]
];
function shell(route, body) {
  const newLeads = D.leads.filter(l => l.isNew).length;
  app.innerHTML = `<div class="shell">
    <aside class="side" id="side">
      <div class="brand">${mark()}<div><b>TİFAPO</b><span>Site Merkezi</span></div></div>
      <nav class="nav">${NAV.map(n => n === "-" ? '<div class="sep"></div>' : `<a href="#${n[0]}" class="${route === n[0] ? "on" : ""}">${I[n[2]]}${n[1]}${n[0] === "basvurular" && newLeads ? `<span class="count">${newLeads}</span>` : ""}</a>`).join("")}</nav>
      <div class="side-foot">Sunucu: <b>sağlıklı</b><br>Son yedek: <b>bugün 03:00</b></div>
    </aside>
    <div class="main">
      <header class="top">
        <button class="menubtn" id="menubtn" aria-label="Menüyü aç">${I.menu}</button>
        <div class="envswitch" role="group" aria-label="Ortam"><button data-env="test" class="${S.env === "test" ? "on" : ""}">Test ortamı</button><button data-env="canli" class="${S.env === "canli" ? "on live" : ""}">Canlı</button></div>
        <div class="spacer"></div>
        <span class="proto">Prototip · örnek veri</span>
        <div class="me"><div class="avatar">FB</div><span>${D.user.name}</span></div>
      </header>
      <main class="page">${body}</main>
    </div></div>`;
  $("#menubtn").onclick = () => $("#side").classList.toggle("open");
  app.querySelectorAll("[data-env]").forEach(b => b.onclick = () => { S.env = b.dataset.env; toast(S.env === "test" ? "Test ortamındasınız. Buradaki değişiklikler canlı siteleri etkilemez." : "Canlı ortama geçtiniz."); route_(); });
}
const head = (title, sub, actions = "") => `<div class="pagehead"><div class="grow"><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ""}</div>${actions}</div>`;
const siteById = id => D.sites.find(s => s.id === id);
const statusTxt = { yayinda: "Yayında", taslak: "Taslak", durduruldu: "Durduruldu" };
const langTags = ls => `<span class="langs">${ls.map(l => `<i>${l.toUpperCase()}</i>`).join("")}</span>`;

/* ---------- login ---------- */
function vLogin(step = 1) {
  app.innerHTML = `<div class="login">
    <div class="art">${skyline("#fff", 3)}
      <div style="display:flex;gap:12px;align-items:center;position:relative">${mark(36)}<b style="font-size:20px;font-stretch:125%;letter-spacing:.03em">TİFAPO</b></div>
      <div><h1>Site Merkezi</h1><p>Bütün web sitelerinizi, gelen başvuruları ve cari bağlantısını tek panelden yönetin.</p></div>
      <p class="small" style="color:#8FA0CC;position:relative">Webizmo tarafından hazırlanan prototip. Gösterilen kayıtlar örnektir.</p>
    </div>
    <div class="form"><div class="box" id="lbox"></div></div></div>`;
  const box = $("#lbox");
  if (step === 1) {
    box.innerHTML = `<h2>Giriş yapın</h2><p class="muted" style="margin-bottom:22px">Panel iki adımlı girişle korunur.</p>
      <div class="field"><label for="em">E-posta</label><input id="em" class="input" value="${D.user.email}"></div>
      <div class="field"><label for="pw">Şifre</label><input id="pw" class="input" type="password" value="prototip"></div>
      <button class="btn primary" id="go" style="width:100%;justify-content:center;padding:12px">Devam et</button>`;
    $("#go").onclick = () => vLogin(2);
  } else {
    box.innerHTML = `<h2>Doğrulama kodu</h2><p class="muted">0532 *** ** 40 numaralı telefona gönderilen 6 haneli kodu girin. Prototipte herhangi bir kod geçerlidir.</p>
      <div class="codes">${"<input inputmode=numeric maxlength=1 aria-label='Kod hanesi'>".repeat(6)}</div>
      <button class="btn primary" id="go" style="width:100%;justify-content:center;padding:12px">Giriş yap</button>
      <button class="btn ghost" id="back" style="margin-top:10px">Geri dön</button>`;
    const ins = [...box.querySelectorAll(".codes input")];
    ins.forEach((inp, i) => inp.oninput = () => { if (inp.value && ins[i + 1]) ins[i + 1].focus(); if (ins.every(x => x.value)) $("#go").click(); });
    ins[0].focus();
    $("#go").onclick = () => { S.authed = true; sessionStorage.setItem("tf_auth", "1"); location.hash = "#genel"; route_(); };
    $("#back").onclick = () => vLogin(1);
  }
}

/* ---------- overview ---------- */
function vGenel() {
  const live = D.sites.filter(s => s.status === "yayinda").length;
  const newL = D.leads.filter(l => l.isNew);
  const body = head(`Günaydın Ferit Bey`, `Bugün ${newL.length} yeni başvuru var. ${live} siteniz yayında, ${D.sites.length - live} site taslakta ya da durdurulmuş.`, `<a class="btn primary" href="#yeni">Yeni site aç</a>`) +
  `<div class="today">
    <section class="panel"><div class="panel-h"><h2 class="grow">Bekleyen başvurular</h2><a class="btn sm" href="#basvurular">Tümü</a></div>
      <ul class="queue">${D.leads.slice(0, 4).map(l => `<li data-lead="${l.id}"><span class="${l.isNew ? "dot-new" : "dot-old"}"></span><div style="flex:1;min-width:0"><div style="display:flex;gap:8px"><b style="flex:1">${esc(l.name)}${l.company ? `<span class="muted" style="font-weight:400">, ${esc(l.company)}</span>` : ""}</b><span class="small muted">${l.at}</span></div><div class="small muted">${esc(siteById(l.site).name)} · ${esc(l.listing)}</div></div></li>`).join("")}</ul>
    </section>
    <section class="panel"><div class="panel-h"><h2 class="grow">Sistem durumu</h2><span class="tag ok">Her şey çalışıyor</span></div>
      <div class="health"><div><b>%99,98</b><span>Son 30 gün erişilebilirlik</span></div><div><b>5 / 5</b><span>Sitede SSL geçerli</span></div><div><b>03:00</b><span>Son yedek, sunucu dışında</span></div><div><b>1 bekleyen</b><span>Girus aktarımı, yeniden deneniyor</span></div></div>
    </section></div>
  <section class="panel"><div class="panel-h"><h2 class="grow">Siteleriniz</h2><a class="btn sm" href="#siteler">Siteleri yönet</a></div><div class="panel-b">${siteGrid(false)}</div></section>`;
  shell("genel", body);
  app.querySelectorAll("[data-lead]").forEach(li => li.onclick = () => { S.lead = li.dataset.lead; location.hash = "#basvurular"; });
  bindSiteActs();
}

/* ---------- sites ---------- */
function siteGrid(withAdd = true) {
  return `<div class="sitegrid">${D.sites.map(s => `<article class="sitecard ${s.status === "durduruldu" ? "off" : ""}">
    <div class="thumb"><div class="scale">${renderSite(s, s.langs.includes("ar") && s.status === "taslak" ? "tr" : "tr")}</div></div>
    <div class="meta"><div class="row"><h3 class="grow">${esc(s.name)}</h3><span class="status ${s.status}">${statusTxt[s.status]}</span></div>
      <div class="row"><span class="domain grow">${s.ssl ? "🔒 " : ""}${esc(s.domain)}</span>${langTags(s.langs)}</div>
      <div class="small muted">${s.owner === "Tifapo" ? "Kendi siteniz" : esc(s.owner)} · ${s.leads} başvuru</div>
      <div class="acts"><a class="btn sm" href="#duzenle" data-edit="${s.id}">Düzenle</a>${s.status === "yayinda" ? `<button class="btn sm" data-stop="${s.id}">Durdur</button>` : `<button class="btn sm navy" data-pub="${s.id}">Yayınla</button>`}</div>
    </div></article>`).join("")}${withAdd ? `<a class="addcard" href="#yeni"><span class="plus">+</span>Yeni site aç<span class="small muted" style="font-weight:400">Yazılımcıya gerek yok, 4 adım</span></a>` : ""}</div>`;
}
function fitThumbs() { app.querySelectorAll('.sitecard .thumb').forEach(t => t.firstElementChild.style.zoom = t.clientWidth / 1040); }
function bindSiteActs() {
  fitThumbs(); window.onresize = fitThumbs;
  app.querySelectorAll("[data-stop]").forEach(b => b.onclick = () => { const s = siteById(b.dataset.stop); if (!confirm(`${s.name} durdurulsun mu? Ziyaretçiler bakım sayfası görür.`)) return; s.status = "durduruldu"; D.audit.unshift({ at: "Şimdi", who: "Ferit Bakır", what: `${s.name} sitesini durdurdu` }); toast(`${s.name} durduruldu.`); route_(); });
  app.querySelectorAll("[data-pub]").forEach(b => b.onclick = () => { const s = siteById(b.dataset.pub); s.status = "yayinda"; D.audit.unshift({ at: "Şimdi", who: "Ferit Bakır", what: `${s.name} sitesini yayınladı` }); toast(`${s.name} yayınlandı.`); route_(); });
  app.querySelectorAll("[data-edit]").forEach(a => a.onclick = () => { S.editSite = a.dataset.edit; });
}
function vSiteler() {
  const body = head("Siteler", "Panelden açtığınız her site kendi alan adı, içeriği ve verisiyle ayrı çalışır. Bir sitenin kullanıcısı başka sitenin verisini göremez.", `<a class="btn primary" href="#yeni">Yeni site aç</a>`) + siteGrid(true) +
  `<section class="panel" style="margin-top:24px"><div class="panel-h"><h2 class="grow">Liste görünümü</h2></div><table><thead><tr><th>Site</th><th class="hide-m">Şablon</th><th>Durum</th><th class="hide-m">Diller</th><th class="hide-m">Son değişiklik</th></tr></thead><tbody>${D.sites.map(s => `<tr><td><b>${esc(s.name)}</b><div class="small muted">${esc(s.domain)}</div></td><td class="hide-m">${D.templates.find(t => t.id === s.template).name}</td><td><span class="status ${s.status}">${statusTxt[s.status]}</span></td><td class="hide-m">${langTags(s.langs)}</td><td class="hide-m small muted">${s.updated}</td></tr>`).join("")}</tbody></table></section>`;
  shell("siteler", body); bindSiteActs();
}

/* ---------- new site wizard ---------- */
const COLORS = ["#1B3A8C", "#0F6E66", "#6A3E9E", "#9A6B1E", "#B23A3A", "#1F2937"];
function vYeni() {
  if (!S.wiz) S.wiz = { step: 1, name: "Tifapo Ataşehir", domain: "atasehir.tifapo.com", own: "Tifapo", template: "kurumsal", color: COLORS[0], langs: ["tr"], previewLang: "tr", published: false };
  const w = S.wiz;
  const steps = ["Alan adı", "Şablon", "Diller", "Yayın"];
  let form = "";
  if (w.step === 1) form = `
    <div class="field"><label for="wn">Site adı</label><input id="wn" class="input" value="${esc(w.name)}"></div>
    <div class="field"><label for="wd">Alan adı</label><input id="wd" class="input" value="${esc(w.domain)}"><span class="hint">Kendi alan adınızı yazın. Yönlendirme ayarını panel size adım adım gösterir; SSL sertifikası kendiliğinden alınır.</span></div>
    <div class="field"><label for="wo">Site kimin için</label><select id="wo" class="input"><option ${w.own === "Tifapo" ? "selected" : ""}>Tifapo</option><option ${w.own !== "Tifapo" ? "selected" : ""}>Müşteri emlak ofisi</option></select><span class="hint">Emlak ofislerine açtığınız siteler kendi kullanıcılarıyla, ayrı veriyle çalışır.</span></div>`;
  if (w.step === 2) form = `<div class="field"><label>Şablon</label><div class="tplpick">${D.templates.map(t => `<button data-tpl="${t.id}" class="${w.template === t.id ? "on" : ""}"><span class="mini" style="background:${t.id === "vitrin" ? "#F2F4F8" : w.color}"></span><span><b>${t.name}</b><br><span class="small muted">${t.desc}</span></span></button>`).join("")}</div></div>
    <div class="field"><label>Ana renk</label><div class="swatches">${COLORS.map(c => `<button data-col="${c}" class="${w.color === c ? "on" : ""}" style="background:${c}" aria-label="Renk ${c}"></button>`).join("")}</div></div>`;
  if (w.step === 3) form = `<div class="field"><label>Yayın dilleri</label><div class="langpick">${[["tr", "Türkçe", "Ana dil, her sitede açık"], ["en", "İngilizce", "Aşama 8 ile yayına açılır"], ["ar", "Arapça", "Sağdan sola düzen, Aşama 8 ile yayına açılır"]].map(([k, n, h]) => `<label class="${w.langs.includes(k) ? "on" : ""}"><input type="checkbox" data-lang="${k}" ${w.langs.includes(k) ? "checked" : ""} ${k === "tr" ? "disabled" : ""}><span class="grow"><b>${n}</b><br><span class="small muted">${h}</span></span><button class="btn sm" data-pl="${k}">Önizle</button></label>`).join("")}</div></div>
    <p class="note">Üç dilin altyapısı ilk aşamada kurulur. Arapçayı önizlediğinizde sayfa sağdan sola döner; menü, form ve kartlar aynalanır.</p>`;
  if (w.step === 4) form = `<ul class="checklist" id="chk">${["Alan adı yönlendirmesi doğrulandı", "SSL sertifikası alındı", "Site verisi ayrı alanda oluşturuldu", "İlk yedek alındı", "Form başvuruları panele bağlandı"].map(x => `<li class="${w.published ? "ok" : ""}"><span class="ic">✓</span>${x}</li>`).join("")}</ul>
    ${w.published ? `<p class="note" style="margin-top:14px"><b>${esc(w.name)}</b> yayında. Sayfa ve formları "Sayfa ve form düzenleme" ekranından değiştirebilirsiniz.</p>` : `<p class="note" style="margin-top:14px">Yayınla dediğinizde site önce test ortamında açılır, kontroller geçince canlıya alınır.</p>`}`;
  const body = head("Yeni site aç", "Yazılımcı gerekmeden dört adımda yayına hazır site.") +
  `<div class="wizard"><section class="panel"><div class="panel-b">
    <div class="steps">${steps.map((s, i) => `<button data-step="${i + 1}" class="${w.step === i + 1 ? "on" : w.step > i + 1 ? "done" : ""}"><span>${i + 1}</span>${s}</button>`).join("")}</div>
    ${form}
    <div class="wiz-foot">${w.step > 1 && !w.published ? `<button class="btn" id="prev">Geri</button>` : "<span></span>"}${w.step < 4 ? `<button class="btn navy" id="next">Devam et</button>` : w.published ? `<a class="btn navy" href="#siteler" id="done">Sitelere dön</a>` : `<button class="btn primary" id="pub">Yayınla</button>`}</div>
  </div></section>
  <div><div class="browser ${S.device === "mob" ? "mobile" : ""}"><div class="bar"><i></i><i></i><i></i><div class="url"><b>🔒</b>${esc(w.domain)}${w.previewLang !== "tr" ? "/" + w.previewLang : ""}</div><div class="devtoggle"><button data-dev="desk" class="${S.device === "desk" ? "on" : ""}">Masaüstü</button><button data-dev="mob" class="${S.device === "mob" ? "on" : ""}">Telefon</button></div></div><div class="vp" id="vp"><div class="scale" id="pv"></div></div></div></div></div>`;
  shell("siteler", body);
  const paint = () => {
    $("#pv").innerHTML = renderSite({ name: w.name, domain: w.domain, template: w.template, color: w.color }, w.previewLang);
    const vp = $("#vp"), sc = $("#pv");
    if (S.device === "desk") { sc.style.zoom = vp.clientWidth / 1040; }
  };
  paint(); window.onresize = paint;
  const bindIn = (id, key) => { const el = $(id); if (el) el.oninput = () => { w[key] = el.value; paint(); $(".url").innerHTML = `<b>🔒</b>${esc(w.domain)}`; }; };
  bindIn("#wn", "name"); bindIn("#wd", "domain");
  const wo = $("#wo"); if (wo) wo.onchange = () => w.own = wo.value === "Tifapo" ? "Tifapo" : "Müşteri emlak ofisi";
  app.querySelectorAll("[data-tpl]").forEach(b => b.onclick = () => { w.template = b.dataset.tpl; vYeni(); });
  app.querySelectorAll("[data-col]").forEach(b => b.onclick = () => { w.color = b.dataset.col; vYeni(); });
  app.querySelectorAll("[data-lang]").forEach(c => c.onchange = () => { const k = c.dataset.lang; w.langs = c.checked ? [...new Set([...w.langs, k])] : w.langs.filter(x => x !== k); if (!w.langs.includes(w.previewLang)) w.previewLang = "tr"; vYeni(); });
  app.querySelectorAll("[data-pl]").forEach(b => b.onclick = e => { e.preventDefault(); w.previewLang = b.dataset.pl; vYeni(); });
  app.querySelectorAll("[data-dev]").forEach(b => b.onclick = () => { S.device = b.dataset.dev; vYeni(); });
  app.querySelectorAll("[data-step]").forEach(b => b.onclick = () => { if (!w.published) { w.step = +b.dataset.step; vYeni(); } });
  const nx = $("#next"); if (nx) nx.onclick = () => { w.step++; vYeni(); };
  const pv = $("#prev"); if (pv) pv.onclick = () => { w.step--; vYeni(); };
  const pb = $("#pub"); if (pb) pb.onclick = () => {
    pb.disabled = true; pb.textContent = "Yayınlanıyor…";
    const lis = [...app.querySelectorAll("#chk li")];
    lis.forEach((li, i) => { setTimeout(() => li.className = "run", i * 450); setTimeout(() => li.className = "ok", i * 450 + 420); });
    setTimeout(() => {
      w.published = true;
      const id = "s" + (D.sites.length + 1);
      D.sites.push({ id, name: w.name, domain: w.domain, template: w.template, color: w.color, status: "yayinda", langs: w.langs, owner: w.own, ssl: true, visits: 0, leads: 0, updated: "Şimdi" });
      D.audit.unshift({ at: "Şimdi", who: "Ferit Bakır", what: `${w.name} sitesini açtı ve yayınladı (${w.domain})` });
      S.editSite = id; toast(`${w.name} yayınlandı.`); vYeni();
    }, lis.length * 450 + 300);
  };
  const dn = $("#done"); if (dn) dn.onclick = () => { S.wiz = null; };
}

/* ---------- editor ---------- */
const PAGES = [["home", "Ana sayfa"], ["portfoy", "Portföy"], ["hakkimizda", "Hakkımızda"], ["iletisim", "İletişim ve form"]];
const EDITS = {};
function vDuzenle() {
  const s = siteById(S.editSite) || D.sites[0];
  const e = EDITS[s.id] ||= { heroA: s.template === "tek" ? D.i18n.tr.tek : D.i18n.tr.heroA, heroB: s.template === "tek" ? "" : D.i18n.tr.heroB, sub: s.template === "tek" ? D.i18n.tr.tekSub : D.i18n.tr.sub, fields: [true, true, true], menu: [true, true, true, true], dirty: false };
  let side = "";
  if (S.editPage === "home" || S.editPage === "portfoy" || S.editPage === "hakkimizda") side = `
    <div class="field"><label for="ha">Başlık, 1. satır</label><input id="ha" class="input" value="${esc(e.heroA)}"></div>
    <div class="field"><label for="hb">Başlık, 2. satır</label><input id="hb" class="input" value="${esc(e.heroB)}"></div>
    <div class="field"><label for="hs">Açıklama</label><textarea id="hs" class="input" rows="3">${esc(e.sub)}</textarea></div>
    <div class="field"><label>Görsel</label><button class="btn sm" id="img">Görsel yükle</button><span class="hint">Metin ve görselleri siz verirsiniz; panel boyutlandırmayı kendisi yapar.</span></div>`;
  else side = `<div class="field"><label>Form alanları</label><ul class="formfields">${["Ad soyad", "Telefon", "Mesaj"].map((f, i) => `<li><span class="grow">${f}</span><span class="small muted">${i < 2 ? "zorunlu" : "isteğe bağlı"}</span><button class="switch ${e.fields[i] ? "on" : ""}" data-ff="${i}" aria-label="${f} alanı"></button></li>`).join("")}<li><span class="grow">KVKK onay kutusu</span><span class="small muted">her formda</span><button class="switch on" disabled aria-label="KVKK"></button></li></ul></div>
    <div class="field"><label>Başvurular nereye düşsün</label><select class="input"><option>Form başvuruları gelen kutusu</option><option>Gelen kutusu + e-posta bildirimi</option></select></div>
    <p class="note">Aşama 2 ile bu formdan gelen her başvuru Girus Ticari'de cari kartına dönüşür.</p>`;
  const body = head("Sayfa ve form düzenleme", "Değişiklik önce taslak olarak kaydedilir; yayınla dediğinizde canlı siteye geçer.", `<select class="input" id="pick" style="width:auto">${D.sites.map(x => `<option value="${x.id}" ${x.id === s.id ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select><button class="btn primary" id="save" ${e.dirty ? "" : "disabled"}>Yayınla</button>`) +
  `<div class="editor"><section class="panel"><div class="panel-b" style="padding:10px"><div class="pagelist">${PAGES.map(p => `<button data-pg="${p[0]}" class="${S.editPage === p[0] ? "on" : ""}">${p[1]}</button>`).join("")}<button class="btn ghost sm" id="addpg" style="margin-top:6px">+ Sayfa ekle</button></div></div><div class="panel-b" style="border-top:1px solid var(--line)">${side}</div></section>
  <div class="browser"><div class="bar"><i></i><i></i><i></i><div class="url"><b>🔒</b>${esc(s.domain)}</div>${e.dirty ? `<span class="tag" style="background:#FFF6E8;color:#6B4A12">Taslak</span>` : `<span class="tag ok">Yayındaki hali</span>`}</div><div class="vp" id="vp"><div class="scale" id="pv"></div></div></div></div>`;
  shell("duzenle", body);
  const paint = () => { $("#pv").innerHTML = renderSite(s, "tr", e); $("#pv").style.zoom = $("#vp").clientWidth / 1040; if (S.editPage === "iletisim") setTimeout(() => $("#vp").scrollTop = 9999, 0); };
  paint(); window.onresize = paint;
  const dirty = () => { if (!e.dirty) { e.dirty = true; $("#save").disabled = false; const tg = app.querySelector(".browser .tag"); tg.textContent = "Taslak"; tg.className = "tag"; tg.style.cssText = "background:#FFF6E8;color:#6B4A12"; } };
  [["#ha", "heroA"], ["#hb", "heroB"], ["#hs", "sub"]].forEach(([id, k]) => { const el = $(id); if (el) el.oninput = () => { e[k] = el.value; dirty(); paint(); }; });
  app.querySelectorAll("[data-ff]").forEach(b => b.onclick = () => { const i = +b.dataset.ff; if (i < 2 && e.fields[i]) { toast("Ad soyad ve telefon, cari kartı için zorunlu alan olarak kalır."); return; } e.fields[i] = !e.fields[i]; dirty(); vDuzenle(); });
  app.querySelectorAll("[data-pg]").forEach(b => b.onclick = () => { S.editPage = b.dataset.pg; vDuzenle(); });
  $("#pick").onchange = ev => { S.editSite = ev.target.value; vDuzenle(); };
  $("#save").onclick = () => { e.dirty = false; D.audit.unshift({ at: "Şimdi", who: "Ferit Bakır", what: `${s.name} sitesinde ${PAGES.find(p => p[0] === S.editPage)[1].toLowerCase()} değişikliğini yayınladı` }); toast("Değişiklik yayınlandı."); vDuzenle(); };
  const img = $("#img"); if (img) img.onclick = () => toast("Prototipte görsel yükleme kapalı. Gerçek panelde sürükleyip bırakmanız yeterli.");
  $("#addpg").onclick = () => toast("Yeni sayfa: şablondan ya da boş sayfadan başlarsınız; menüye kendiliğinden eklenir.");
}

/* ---------- inbox + Girus flow (Aşama 2) ---------- */
const FLOW = [
  ["Başvuru geldi", "Sitedeki form doldu, kayıt panele düştü."],
  ["Girus'ta cari kartı", "Mükerrer kontrolünden sonra cari kartı açılır."],
  ["İş gerçekleşti", "Danışman işi tamamlandı olarak işaretler."],
  ["Fatura taslağı Girus'ta", "Fatura taslağı Girus'a gider; e-Fatura ya da e-Arşiv olarak kesilir."],
  ["Ödeme durumu", "Fatura ve ödeme durumu panele geri döner."]
];
function vBasvurular() {
  const l = D.leads.find(x => x.id === S.lead) || D.leads[0];
  l.isNew = false;
  const site = siteById(l.site);
  const st = l.stage;
  const flow = FLOW.map((f, i) => {
    let cls = i < st + 1 ? "done" : i === st + 1 ? "cur" : "";
    if (l.retry && i === st + 1) cls = "err";
    let act = "";
    if (i === st + 1 && !l.busy) {
      if (i === 1) act = l.vkn || !l.company ? `<div class="act"><button class="btn sm navy" data-do="cari">Girus'ta cari kartı aç</button></div>` : "";
      if (i === 1 && !l.vkn) act = `<p class="note warn" style="margin-top:10px">Kişisel başvuru: cari kartı ad, soyad ve T.C. kimlik numarasıyla açılır. Vergi numarası iş gerçekleşince istenir.</p><div class="act"><button class="btn sm navy" data-do="cari">Girus'ta cari kartı aç</button></div>`;
      if (i === 2) act = `<div class="act"><button class="btn sm navy" data-do="is">İş gerçekleşti olarak işaretle</button></div>`;
      if (i === 3) act = l.retry ? `<p class="note warn" style="margin-top:10px">Girus'a 14:02'de ulaşılamadı. Kayıt bekletiliyor; 1, 5 ve 15 dakika sonra kendiliğinden yeniden denenir. Mükerrer fatura oluşmaz.</p><div class="act"><button class="btn sm" data-do="retry">Şimdi yeniden dene</button></div>` : `<div class="act"><button class="btn sm navy" data-do="fatura">Fatura taslağını Girus'a gönder</button></div>`;
      if (i === 4) act = `<div class="act"><button class="btn sm" data-do="odeme">Ödeme durumunu Girus'tan çek</button></div>`;
    }
    if (l.busy && i === st + 1) act = `<p class="small" style="margin-top:8px;color:var(--amber)">Girus ile konuşuluyor…</p>`;
    let p = f[1];
    if (i === 1 && st >= 1) p = l.note || `Cari kodu 120.${l.id.slice(2)} ile açıldı. Aynı telefon ya da vergi numarasıyla başka kayıt yok.`;
    if (i === 3 && st >= 3) p = `Fatura taslağı FT-2026-${l.id.slice(2)} Girus'ta. ${l.vkn ? "e-Fatura" : "e-Arşiv"} olarak kesildi.`;
    if (i === 4 && st >= 4) p = "Ödendi: 15.12.2026, havale. Kayıt kapandı.";
    return `<li class="${cls}"><span class="b">${i < st + 1 ? "✓" : l.retry && i === st + 1 ? "!" : i + 1}</span><h3>${f[0]}</h3><p>${esc(p)}</p>${act}</li>`;
  }).join("");
  const body = head("Form başvuruları", "Bütün sitelerden gelen başvurular tek kutuda. Aşama 2 ile her başvuru Girus Ticari'de cariye, iş gerçekleşince faturaya dönüşür.") +
  `<section class="panel inbox"><div class="list">${D.leads.map(x => `<button class="item ${x.id === l.id ? "on" : ""}" data-l="${x.id}"><span class="${x.isNew ? "dot-new" : "dot-old"}"></span><span class="grow"><span class="line1"><b>${esc(x.name)}</b><span class="small muted">${x.at}</span></span><span class="snip" ${x.rtl ? 'dir="rtl"' : ""}>${esc(x.msg)}</span><span class="small muted">${esc(siteById(x.site).name)}</span></span></button>`).join("")}</div>
  <div class="detail"><div style="display:flex;gap:12px;align-items:flex-start;flex-wrap:wrap"><div style="flex:1;min-width:220px"><h2>${esc(l.name)}</h2><p class="muted small">${l.id} · ${esc(site.name)} · ${l.at}</p></div><span class="tag phase">Aşama 2 akışı</span><span class="girus"><i></i>Girus Ticari</span></div>
    <dl class="kv"><dt>Firma</dt><dd>${esc(l.company || "Bireysel")}</dd><dt>Telefon</dt><dd>${esc(l.phone)}</dd><dt>E-posta</dt><dd>${esc(l.email)}</dd><dt>İlgilendiği</dt><dd>${esc(l.listing)}</dd><dt>Vergi no</dt><dd>${l.vkn ? esc(l.vkn) : '<span class="muted">Yok</span>'}</dd></dl>
    <div class="quote" ${l.rtl ? 'dir="rtl"' : ""}>${esc(l.msg)}</div>
    <ol class="flow">${flow}</ol></div></section>`;
  shell("basvurular", body);
  app.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { S.lead = b.dataset.l; vBasvurular(); });
  app.querySelectorAll("[data-do]").forEach(b => b.onclick = () => {
    const kind = b.dataset.do;
    if (kind === "is") { l.stage = 2; D.audit.unshift({ at: "Şimdi", who: "Ferit Bakır", what: `${l.id} için iş gerçekleşti olarak işaretlendi` }); return vBasvurular(); }
    l.busy = true; vBasvurular();
    setTimeout(() => {
      l.busy = false;
      if (kind === "cari") { l.stage = 1; toast("Cari kartı Girus'ta açıldı."); D.audit.unshift({ at: "Şimdi", who: "Sistem", what: `${l.id} için Girus'ta cari kartı açıldı` }); }
      if (kind === "fatura") { l.stage = 3; toast("Fatura taslağı Girus'a gönderildi."); }
      if (kind === "retry") { l.retry = false; l.stage = 3; toast("Bağlantı geldi, bekleyen fatura aktarıldı."); D.audit.unshift({ at: "Şimdi", who: "Sistem", what: `${l.id}: bekleyen fatura Girus'a aktarıldı` }); }
      if (kind === "odeme") { l.stage = 4; toast("Ödeme bilgisi Girus'tan alındı."); }
      vBasvurular();
    }, 1100);
  });
}

/* ---------- users ---------- */
function vKullanicilar() {
  const body = head("Kullanıcılar ve yetkiler", "Her kullanıcı yalnız yetkili olduğu siteleri görür. Bütün girişler iki adımlıdır.", `<button class="btn primary" id="inv">Kullanıcı davet et</button>`) +
  `<section class="panel" style="margin-bottom:20px"><table><thead><tr><th>Kişi</th><th>Rol</th><th class="hide-m">Siteler</th><th class="hide-m">İki adımlı giriş</th><th class="hide-m">Son giriş</th></tr></thead><tbody>${D.users.map(u => `<tr><td><b>${esc(u.name)}</b></td><td>${u.role}</td><td class="hide-m small">${esc(u.sites)}</td><td class="hide-m">${u.twofa ? '<span class="tag ok">Açık</span>' : '<span class="tag" style="background:#FFF6E8;color:#6B4A12">Kurulum bekliyor</span>'}</td><td class="hide-m small muted">${u.last}</td></tr>`).join("")}</tbody></table></section>
  <section class="panel"><div class="panel-h"><h2 class="grow">İşlem kayıtları</h2><span class="small muted">Kim, ne zaman, ne yaptı</span></div><table><tbody>${D.audit.slice(0, 10).map(a => `<tr><td class="small muted" style="width:140px">${a.at}</td><td style="width:150px"><b>${esc(a.who)}</b></td><td>${esc(a.what)}</td></tr>`).join("")}</tbody></table></section>`;
  shell("kullanicilar", body);
  $("#inv").onclick = () => toast("Davet e-postası gider; kişi şifresini kendisi belirler ve iki adımlı girişi kurar.");
}

/* ---------- system ---------- */
function vSistem() {
  const body = head("Yedek ve güvenlik", "Siteler test ve canlı ortamda ayrı çalışır. Her gece şifreli yedek sunucu dışına alınır.") +
  `<div class="two">
    <section class="panel"><div class="panel-h"><h2 class="grow">Ortamlar</h2></div><div class="panel-b" style="display:flex;flex-direction:column;gap:18px">
      <div class="envcard"><span class="pill" style="background:#E3F4EC;color:#16704A">Canlı</span><div><b>Ziyaretçilerin gördüğü siteler</b><p class="small muted">Docker üzerinde, her site ayrı veriyle. Güvenlik duvarı açık, SSL kendiliğinden yenilenir.</p></div></div>
      <div class="envcard"><span class="pill" style="background:#FFF6E8;color:#6B4A12">Test</span><div><b>Değişikliklerin denendiği kopya</b><p class="small muted">Yeni sürümler önce burada açılır; sorun yoksa canlıya alınır.</p></div></div>
    </div></section>
    <section class="panel"><div class="panel-h"><h2 class="grow">İzleme</h2><span class="tag ok">Sağlıklı</span></div><div class="health"><div><b>%23</b><span>İşlemci</span></div><div><b>%41</b><span>Bellek</span></div><div><b>38 / 160 GB</b><span>Disk</span></div><div><b>212 ms</b><span>Ortalama yanıt</span></div></div></section>
  </div>
  <section class="panel"><div class="panel-h"><h2 class="grow">Yedekler</h2><button class="btn navy sm" id="restore">Geri dönüş provası yap</button></div>
    <table><thead><tr><th>Zaman</th><th>Boyut</th><th class="hide-m">Yer</th><th>Durum</th></tr></thead><tbody>${D.backups.map(b => `<tr><td>${b.at}</td><td>${b.size}</td><td class="hide-m small">${b.where}, şifreli</td><td><span class="tag ok">Doğrulandı</span></td></tr>`).join("")}</tbody></table>
    <div class="panel-b" id="rs" style="border-top:1px solid var(--line);display:none"></div></section>`;
  shell("sistem", body);
  $("#restore").onclick = () => {
    const rs = $("#rs"); rs.style.display = "block";
    const steps = ["Bugün 03:00 yedeği test ortamına açılıyor", "Site dosyaları ve veritabanı karşılaştırılıyor", "Beş site test ortamında açıldı, formlar çalışıyor"];
    rs.innerHTML = `<ul class="checklist">${steps.map(x => `<li><span class="ic">✓</span>${x}</li>`).join("")}</ul>`;
    const lis = [...rs.querySelectorAll("li")];
    lis.forEach((li, i) => { setTimeout(() => li.className = "run", i * 700); setTimeout(() => li.className = "ok", i * 700 + 650); });
    setTimeout(() => toast("Geri dönüş provası başarılı. Canlı siteler etkilenmedi."), lis.length * 700 + 100);
  };
}

/* ---------- roadmap ---------- */
function vYol() {
  const body = head("Aşamalar", "WBZ-2026-TFP-03 teklifindeki sıra. Şu an onayınıza sunulan yalnız Aşama 1; diğerlerini sırası geldikçe ayrı ayrı onaylarsınız.") +
  `<section class="panel road">${D.phases.map(p => `<div class="ph ${p.now ? "now" : ""} ${p.next ? "next" : ""}"><div class="num">${p.n}</div><div><h2>${p.name}</h2>${p.now ? '<span class="tag phase" style="margin-top:6px">Bu prototipte gösterilen</span>' : p.next ? '<span class="tag" style="margin-top:6px">Form başvuruları ekranında gösterilen</span>' : ""}<ul>${p.items.map(i => `<li>${i}</li>`).join("")}</ul></div><div class="price">${p.price}<span>${p.weeks} hafta</span></div></div>`).join("")}
  <div class="ph" style="background:var(--mute-bg)"><div></div><div><h2>Sekiz aşamanın tamamı</h2><p class="small muted" style="margin-top:4px">KDV hariç. Aşama 3 ve sonrasının sırası birlikte değiştirilebilir.</p></div><div class="price">220.000 ₺<span>22 hafta</span></div></div></section>`;
  shell("yol", body);
}

/* ---------- router ---------- */
function route_() {
  window.onresize = null;
  const r = (location.hash || "#genel").slice(1);
  if (!S.authed) return vLogin(1);
  ({ genel: vGenel, siteler: vSiteler, yeni: vYeni, duzenle: vDuzenle, basvurular: vBasvurular, kullanicilar: vKullanicilar, sistem: vSistem, yol: vYol }[r] || vGenel)();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route_);
route_();
})();
