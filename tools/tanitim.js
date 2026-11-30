// Tanıtım görselleri (1600×900, sosyal medya için): gerçek ekran görüntülerinden kart üretir.
// Önce o dilde keskin önizleme al:  PREVIEW_DIL=en PREVIEW_OLCEK=3 PREVIEW_BOLUM=1 npm run preview   Sonra:  node tools/tanitim.js en [yazı-tipi-klasörü]
// Çıktı: docs/tanitim/<dil>-1-kapak.jpg … Ekran görüntülerindeki sayılar örnek veridir.
const { chromium } = require("playwright");
const path = require("node:path");
const fs = require("node:fs");

const dil = process.argv[2] || "en";
const yaziKlasoru = process.argv[3] || "";
const kok = path.join(__dirname, "..");
const goruntu = (ad) => `file://${path.join(kok, "preview", dil === "tr" ? "" : dil, ad)}`;
const veri = (dosya) => `data:image/png;base64,${fs.readFileSync(dosya).toString("base64")}`;

const M = {
  en: {
    ust: "macOS menu bar app", baslik: "Your apps’ numbers,<br>at the <i>edge</i> of your Mac.", alt: "Users, traffic, subscribers, revenue, reviews and YouTube stats for every app you make.",
    etiketler: ["Free", "Open source", "No account, no server"], adres: "uclergnlts.com/appati",
    b2: "Know what changed<br><i>this week</i>", a2: "Visitors, sign-ups, search clicks, subscribers and revenue against the week before. Delivered as a notification every Monday.",
    b5: "See where people<br><i>drop off</i>", a5: "A funnel from visit to payment, the searches that bring people in, and how each YouTube video performs.",
    b3: "Today’s numbers,<br>in the <i>notch</i>", a3: "Move the pointer to the notch. Your numbers drop down, next to the song you’re playing.",
    b4: "Works with what<br>you <i>already</i> use", a4: "Connect only the services you have. A read-only key is enough, and it never leaves your Mac.",
    gruplar: [["Users", ["Supabase", "Firebase", "Custom endpoint"]], ["Site traffic", ["Umami", "Plausible", "Google Analytics"]], ["Revenue", ["RevenueCat", "Stripe"]], ["Stores", ["App Store Connect", "Google Play"]], ["Search and video", ["Search Console", "YouTube"]]],
    ornek: "Screens show sample data",
  },
  tr: {
    ust: "macOS menü çubuğu uygulaması", baslik: "Uygulamalarının rakamları,<br>Mac’inin <i>kenarında.</i>", alt: "Yaptığın her uygulamanın kullanıcı, trafik, abone, gelir, yorum ve YouTube rakamları.",
    etiketler: ["Ücretsiz", "Açık kaynak", "Hesap yok, sunucu yok"], adres: "uclergnlts.com/appati",
    b2: "Bu hafta ne değişti,<br><i>tek bakışta</i>", a2: "Ziyaretçi, kayıt, aramadan tıklama, abone ve gelir; önceki haftayla karşılaştırmalı. Her pazartesi bildirim olarak gelir.",
    b5: "İnsanlar nerede<br><i>düşüyor?</i>", a5: "Ziyaretten ödemeye huni, seni bulduran aramalar ve her YouTube videosunun performansı.",
    b3: "Bugünün rakamları<br><i>çentikte</i>", a3: "Fareyi çentiğe götür. Rakamların, çalan şarkının yanında açılsın.",
    b4: "Zaten kullandığın<br>servislerle <i>çalışır</i>", a4: "Yalnızca elindeki servisleri bağla. Salt okunur bir anahtar yeter; Mac’inden dışarı çıkmaz.",
    gruplar: [["Kullanıcılar", ["Supabase", "Firebase", "Özel uç nokta"]], ["Site trafiği", ["Umami", "Plausible", "Google Analytics"]], ["Gelir", ["RevenueCat", "Stripe"]], ["Mağazalar", ["App Store Connect", "Google Play"]], ["Arama ve video", ["Search Console", "YouTube"]]],
    ornek: "Ekranlar örnek veri gösterir",
  },
}[dil];

const yazi = yaziKlasoru ? `
@font-face{font-family:G;font-weight:100 900;src:url(file://${path.join(yaziKlasoru, "geist-latin-ext-wght-normal.woff2")}) format("woff2");unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:G;font-weight:100 900;src:url(file://${path.join(yaziKlasoru, "geist-latin-wght-normal.woff2")}) format("woff2")}` : "";

const DUVAR = "linear-gradient(160deg,#f0b072,#d2607f 38%,#4674bd 72%,#1d3557)";
const stil = `${yazi}
*{box-sizing:border-box;margin:0}
body{width:1600px;height:900px;overflow:hidden;font-family:G,-apple-system,"Helvetica Neue",Arial,sans-serif;color:#f6f4f0;-webkit-font-smoothing:antialiased;
  background:radial-gradient(1000px 680px at 92% 0%,rgba(70,116,189,.50),transparent 62%),radial-gradient(820px 600px at 0% 105%,rgba(210,96,127,.34),transparent 60%),radial-gradient(600px 460px at 55% 115%,rgba(240,176,114,.22),transparent 60%),#090a0e}
.sayfa{position:absolute;inset:0;padding:72px 84px}
.marka{display:flex;align-items:center;gap:16px;font-size:30px;font-weight:650;letter-spacing:-.02em}
.marka img{width:56px;height:56px;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.4)}
.marka span{font-size:19px;font-weight:450;color:#b4b3be;letter-spacing:0;margin-left:6px}
h1{font-size:88px;line-height:1;letter-spacing:-.05em;font-weight:680;margin-top:58px}
h1.orta{font-size:76px}
h1 i{font-style:normal;background:linear-gradient(100deg,#ffd3a1,#ff9bb8 45%,#9cc4ff);-webkit-background-clip:text;background-clip:text;color:transparent}
p.alt{font-size:27px;line-height:1.42;color:#c4c3ce;margin-top:28px;max-width:600px}
.etiketler{display:flex;gap:12px;margin-top:40px;flex-wrap:wrap}
.etiketler span{font-size:22px;padding:12px 22px;border-radius:999px;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.18)}
.etiketler span.ana{background:#f6f4f0;color:#090a0e;border-color:transparent;font-weight:680}
.adres{position:absolute;left:84px;bottom:62px;font-size:26px;font-weight:620;letter-spacing:-.01em}
.adres::before{content:"";display:inline-block;width:10px;height:10px;border-radius:50%;background:#7ee08a;margin-right:12px;vertical-align:middle;box-shadow:0 0 0 6px rgba(126,224,138,.18)}
.ornek{position:absolute;right:84px;bottom:66px;font-size:16px;color:#8f8e99}
/* MacBook ekranı: çerçeve, duvar kâğıdı, menü çubuğu, çentik */
.mac{position:absolute;border-radius:34px 34px 0 0;padding:14px 14px 0;background:#15161b;box-shadow:0 0 0 1.5px rgba(255,255,255,.16),0 70px 160px rgba(0,0,0,.65)}
.mac .ic{position:relative;width:100%;height:100%;border-radius:22px 22px 0 0;overflow:hidden;background:${DUVAR}}
.mac .cubuk{position:absolute;inset:0 0 auto 0;background:rgba(18,18,24,.26);backdrop-filter:blur(24px);display:flex;align-items:center;gap:22px;padding:0 20px;font-size:13px;font-weight:600;color:rgba(255,255,255,.92)}
.mac .cubuk b{font-weight:700}
.mac .cubuk span{font-weight:500;opacity:.9}
.mac .centik{position:absolute;top:0;left:50%;transform:translateX(-50%);background:#000;border-radius:0 0 12px 12px}
.mac img.ada{position:absolute;top:0;left:50%;transform:translateX(-50%)}
.mac .panel{position:absolute;border-radius:16px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.5),0 0 0 1px rgba(255,255,255,.18)}
.mac .panel img{display:block;width:100%}
/* Cam kart: panelin bir bölümü, büyütülmüş */
.cam{position:absolute;border-radius:28px;padding:22px 10px 10px;background:linear-gradient(rgba(20,20,25,.6),rgba(20,20,25,.6)),${DUVAR};box-shadow:0 50px 120px rgba(0,0,0,.55),0 0 0 1px rgba(255,255,255,.16)}
.cam img{display:block;width:100%}
.tablo{position:absolute;right:84px;top:118px;width:780px;display:grid;gap:14px}
.grup{display:grid;grid-template-columns:200px 1fr;align-items:center;gap:18px;padding:22px 26px;border-radius:24px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14)}
.grup b{font-size:22px;font-weight:600;color:#b4b3be}
.grup div{display:flex;flex-wrap:wrap;gap:10px}
.grup span{font-size:23px;font-weight:560;padding:10px 17px;border-radius:13px;background:rgba(255,255,255,.11)}
`;
const marka = (ikon) => `<div class="marka"><img src="${ikon}" alt="">Appati<span>${M.ust}</span></div>`;
const cubuk = (h) => `<div class="cubuk" style="height:${h}px"><b></b><b>Finder</b><span>File</span><span>Edit</span><span>View</span></div>`;
const cam = (dosya, stil_) => `<div class="cam" style="${stil_}"><img src="${goruntu(dosya)}"></div>`;

function kartlar(ikon) {
  const etiket = M.etiketler.map((e, i) => `<span class="${i ? "" : "ana"}">${e}</span>`).join("");
  return {
    // 1. Kapak: ürün yerinde görünür; MacBook ekranında açık ada ve sağ kenarda panel.
    "1-kapak": `<div class="sayfa">${marka(ikon)}<h1 style="font-size:80px;max-width:700px">${M.baslik.replace("<br>", " ")}</h1><p class="alt" style="max-width:560px">${M.alt}</p><div class="etiketler">${etiket}</div></div>
      <div class="mac" style="left:800px;top:150px;width:760px;height:820px"><div class="ic">${cubuk(26)}<div class="centik" style="width:150px;height:26px"></div>
        <img class="ada" src="${goruntu("8-centik-calan.png")}" style="width:300px">
        <div class="panel" style="right:10px;top:36px;width:206px;border-radius:11px"><img src="${goruntu("3-ozet.png")}"></div></div></div>
      <div class="adres">${M.adres}</div>`,
    // 2. Bu hafta: rakam kutuları ve haftalık karşılaştırma, okunacak büyüklükte.
    "2-hafta": `<div class="sayfa">${marka(ikon)}<h1 class="orta" style="max-width:640px">${M.b2.replace("<br>", " ")}</h1><p class="alt" style="max-width:540px">${M.a2}</p></div>
      ${cam("b-ozet-1.png", "left:790px;top:64px;width:380px;rotate:-2deg")}
      ${cam("b-ozet-2.png", "left:1130px;top:270px;width:430px;rotate:1.5deg")}
      <div class="adres">${M.adres}</div><div class="ornek">${M.ornek}</div>`,
    // 3. Çentik: adanın büyük yakın çekimi.
    "3-centik": `<div class="sayfa">${marka(ikon)}<h1 class="orta">${M.b3}</h1><p class="alt" style="max-width:640px">${M.a3}</p></div>
      <div class="mac" style="left:150px;top:500px;width:1300px;height:520px"><div class="ic">${cubuk(62)}<div class="centik" style="width:360px;height:62px"></div>
        <img class="ada" src="${goruntu("8-centik-calan.png")}" style="width:1010px"></div></div>
      <div class="etiketler" style="position:absolute;right:84px;top:92px;margin:0"><span>Spotify</span><span>YouTube</span></div>`,
    // 4. Huni, arama, video.
    "4-huni": `<div class="sayfa">${marka(ikon)}<h1 class="orta" style="max-width:600px">${M.b5.replace("<br>", " ")}</h1><p class="alt" style="max-width:520px">${M.a5}</p></div>
      ${cam("b-ozet-4.png", "left:690px;top:350px;width:430px;rotate:-1.5deg")}
      ${cam("b-arama-2.png", "left:1110px;top:50px;width:430px;rotate:1.5deg")}
      ${cam("b-youtube-1.png", "left:1140px;top:540px;width:430px;rotate:-1deg")}
      <div class="adres">${M.adres}</div>`,
    "5-kaynaklar": `<div class="sayfa">${marka(ikon)}<h1 class="orta">${M.b4}</h1><p class="alt" style="max-width:520px">${M.a4}</p></div>
      <div class="tablo">${M.gruplar.map(([g, k]) => `<div class="grup"><b>${g}</b><div>${k.map((x) => `<span>${x}</span>`).join("")}</div></div>`).join("")}</div>
      <div class="adres">${M.adres}</div>`,
  };
}

(async () => {
  const cikti = path.join(kok, "docs", "tanitim");
  fs.mkdirSync(cikti, { recursive: true });
  const ikon = veri(path.join(kok, "assets", "icon.png"));
  const tarayici = await chromium.launch({ args: ["--allow-file-access-from-files"] });
  for (const [ad, govde] of Object.entries(kartlar(ikon))) {
    const sayfa = await tarayici.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 });
    const dosya = path.join(cikti, `.${dil}-${ad}.html`);
    fs.writeFileSync(dosya, `<!doctype html><html lang="${dil}"><meta charset="utf-8"><style>${stil}</style><body>${govde}</body></html>`);
    await sayfa.goto(`file://${dosya}`, { waitUntil: "networkidle" });
    await sayfa.evaluate(() => document.fonts.ready);
    await sayfa.screenshot({ path: path.join(cikti, `${dil}-${ad}.jpg`), type: "jpeg", quality: 90 });
    fs.unlinkSync(dosya);
    await sayfa.close();
  }
  await tarayici.close();
  console.log("Görseller:", cikti);
})();
