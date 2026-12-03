// PlateView Interactive Three.js WebGL2 PBR Showcase Controller
(function () {
  const DISHES = [
    {
      id: "butter-chicken",
      modelKey: "copper-handi",
      category: { en: "SIGNATURE MAIN · HIGH MARGIN", hi: "सिग्नेचर मेन · हाई-मार्जिन", fr: "PLAT SIGNATURE · MARGE ÉLEVÉE", ja: "シグネチャー料理" },
      title: {
        en: "Old Delhi Smoked Butter Chicken",
        hi: "पुरानी दिल्ली स्मोक्ड बटर चिकन",
        fr: "Poulet au Beurre Fumé de Delhi",
        ja: "オールドデリー・スモークバターチキン"
      },
      price: 2450,
      isVeg: false,
      isSignature: true,
      modeGroup: "dining",
      assetSize: "2.3 MB (.glb / .usdz)",
      polys: "38,400 tris",
      loadSec: "1.8s",
      kcal: "740 kcal",
      serving: "380g",
      allergens: ["Milk / Ghee", "Tree Nuts (Cashew)", "Wheat Gluten (Naan)"],
      chefApproved: true,
      available: true,
      desc: {
        en: "24-hour tandoor-charred chicken tikka simmered in velvety heirloom tomato, Kasuri methi, and smoked white-butter gravy, finished in a hand-hammered copper handi with garlic naan.",
        hi: "24 घंटे तंदूर में भुने चिकन टिक्का को मखमली टमाटर, कसूरी मेथी और स्मोक्ड सफेद मक्खन की ग्रेवी में पकाया गया, तांबे की हांडी और गार्लिक नान के साथ परोसा गया।",
        fr: "Tikka de poulet fumé au tandoor mijoté dans une sauce veloutée aux tomates, fenugrec et beurre blanc fumé, servi en handi de cuivre avec mini naans.",
        ja: "24時間タンドールで焼き上げたチキンティッカをトマトとスモークバターの濃厚ソースで仕上げ、ミニガーリックナンを添えた銅鍋仕立て。"
      },
      chefNote: {
        en: "Captured at the pass in 2m 40s via cross-polarized turntable. Line-plated at true 26 cm diameter—approved by the Executive Chef.",
        hi: "क्रॉस-पोलराइज्ड टर्नटेबल से 2 मिनट 40 सेकंड में किचन पास पर कैप्चर। 26 सेमी प्लेट पर सटीक 1:1 स्केल।",
        fr: "Capturé en cuisine en 2 min 40 s sur plateau polarisé. Présentation réelle à l'échelle 1:1 (26 cm).",
        ja: "キッチンで偏光ターンテーブル撮影（2分40秒）。26cmプレートの正確な1:1スケール。"
      },
      pairing: { name: "Grover Zampa La Réserve Shiraz (150 ml)", price: 1150, why: "Soft plum & spice balance rich makhani gravy" },
      sopSteps: [
        "1. Base: 26 cm gold-rimmed charger on Matte SLAM Coaster",
        "2. Vessel: Pre-warmed hammered copper handi (centered)",
        "3. Core: 380g makhani gravy + 6 charred tikka pieces",
        "4. Finish: 12g butter pat, cream swirl, 2 garlic naan wedges"
      ],
      hotspots: [
        { num: 1, layer: 2, pos: [0.0, 0.56, 0.08], title: "Makhani Glaze & Smoked Butter", body: "Cross-polarized capture preserves glossy butter sheen without white glare. Contains Dairy & Cashew." },
        { num: 2, layer: 1, pos: [-0.72, 0.36, 0.12], title: "Hand-Hammered Copper Handi", body: "PBR metallic bump map renders authentic copper reflections at 1:1 true dining scale." },
        { num: 3, layer: 3, pos: [0.92, 0.14, 0.22], title: "Blistered Garlic Naan", body: "Contains Wheat Gluten. Served warm alongside the handi on a 26 cm porcelain charger." },
        { num: 4, layer: 0, pos: [-1.15, -0.20, 0.85], title: "Matte Coaster SLAM Anchor", body: "High-contrast matte coaster locks mobile AR tracking reliably on white linen or candlelight tables." }
      ]
    },
    {
      id: "truffle-risotto",
      modelKey: "truffle-risotto",
      category: { en: "CHEF'S TASTING · VEGETARIAN", hi: "शेफ टेस्टिंग · शाकाहारी", fr: "DÉGUSTATION CHEF · VÉGÉTARIEN", ja: "シェフ特選・ベジタリアン" },
      title: {
        en: "Wild Mushroom & Black Truffle Risotto",
        hi: "वाइल्ड मशरूम और ब्लैक ट्रफल रिसोट्टो",
        fr: "Risotto aux Champignons et Truffe Noire",
        ja: "野生キノコと黒トリュフのリゾット"
      },
      price: 2150,
      isVeg: true,
      isSignature: true,
      modeGroup: "dining",
      assetSize: "2.1 MB (.glb / .usdz)",
      polys: "34,200 tris",
      loadSec: "1.6s",
      kcal: "610 kcal",
      serving: "320g",
      allergens: ["Milk / Parmigiano", "Sulphites (White Wine reduction)"],
      chefApproved: true,
      available: true,
      desc: {
        en: "Aged Acquerello carnaroli rice slowly folded with Himalayan morels, roasted porcini, crispy Parmigiano tuile, and freshly shaved Périgord black truffle.",
        hi: "हिमालयन गुच्छी, भुने पोर्सिनी मशरूम, पारमेज़ान क्रिस्प और ताजा ब्लैक ट्रफल के साथ धीमी आंच पर पका क्रीमी रिसोट्टो।",
        fr: "Riz Carnaroli Acquerello crémeux aux morilles de l'Himalaya, cèpes rôtis, tuile de parmesan et truffe noire râpée.",
        ja: "ヒマラヤ産モリーユ茸とポルチーニ、熟成パルミジャーノのチュイル、黒トリュフを添えたリゾット。"
      },
      chefNote: {
        en: "Waiter-tablet favorite for guests unfamiliar with Himalayan guchhi (morel) plating and portion size.",
        hi: "पहली बार गुच्छी मशरूम आज़माने वाले मेहमानों के लिए सबसे अधिक देखा जाने वाला व्यंजन।",
        fr: "Idéal sur tablette pour illustrer la texture des morilles de l'Himalaya.",
        ja: "初めてモリーユ茸を注文されるゲストへの説明時間を半減。"
      },
      pairing: { name: "Chablis Premier Cru (150 ml)", price: 1450, why: "Crisp minerality lifts earthy black truffle aroma" },
      sopSteps: [
        "1. Base: Warm 26 cm bone-china coupe plate",
        "2. Core: 260g creamy Acquerello risotto spread evenly",
        "3. Topping: 7 roasted porcini & Himalayan morel caps",
        "4. Finish: Curved Parmesan tuile, 3 truffle slices, herb oil"
      ],
      hotspots: [
        { num: 1, layer: 3, pos: [-0.08, 0.34, -0.05], title: "Aged Parmigiano Tuile", body: "Baked crisp wafer angled at 35° for height. Contains Dairy." },
        { num: 2, layer: 2, pos: [0.32, 0.22, 0.16], title: "Himalayan Morels & Porcini", body: "Seven roasted wild mushrooms arranged evenly around the risotto crown." },
        { num: 3, layer: 3, pos: [0.72, -0.04, 0.08], title: "Cold-Pressed Herb Oil", body: "Six emerald parsley-chive oil drops placed on the clean porcelain rim." }
      ]
    },
    {
      id: "gold-dome",
      modelKey: "gold-chocolate-dome",
      category: { en: "SIGNATURE DESSERT · TABLE UPSELL", hi: "सिग्नेचर डेज़र्ट · अपसेल", fr: "DESSERT SIGNATURE", ja: "シグネチャーデザート" },
      title: {
        en: "24K Gold-Leaf Hazelnut Gianduja Sphere",
        hi: "24K गोल्ड-लीफ हेज़लनट चॉकलेट डोम",
        fr: "Sphère Gianduja Noisette & Or 24K",
        ja: "24K金箔ヘーゼルナッツ・ジャンドゥーヤ"
      },
      price: 1650,
      isVeg: true,
      isSignature: true,
      modeGroup: "dining",
      assetSize: "1.9 MB (.glb / .usdz)",
      polys: "29,800 tris",
      loadSec: "1.4s",
      kcal: "490 kcal",
      serving: "190g",
      allergens: ["Milk", "Tree Nuts (Hazelnut)", "Soy Lecithin", "Wheat Gluten"],
      chefApproved: true,
      available: true,
      desc: {
        en: "70% single-origin Valrhona dark chocolate mirror-glaze sphere crowned with edible 24K gold leaf, roasted Piedmont hazelnut praline soil, and raspberry coulis pearls.",
        hi: "70% डार्क चॉकलेट डोम जिस पर खाने योग्य 24K गोल्ड लीफ, रोस्टेड हेज़लनट प्रालिन और रास्पबेरी कौलिस सजाया गया है।",
        fr: "Sphère de chocolat noir 70% couronnée d'or 24K comestible, praliné noisette et perles de coulis de framboise.",
        ja: "70%ダークチョコレートドームに食用24K金箔、ヘーゼルナッツプラリネ、ラズベリークーリを添えた一品。"
      },
      chefNote: {
        en: "High-clearcoat chocolate reflections captured cleanly via cross-polarization; drives highest post-dinner dessert upsell.",
        hi: "स्पेक्युलर चॉकलेट शाइन को क्रॉस-पोलराइजेशन से कैप्चर किया गया; सबसे अधिक डेज़र्ट अपसेल।",
        fr: "Brillance miroir capturée sans reflets ; fort taux d'ajout en fin de repas.",
        ja: "偏光撮影で光沢を忠実に再現。食後のデザート追加注文率が最も高い人気モデル。"
      },
      pairing: { name: "Single Malt Espresso Martini", price: 1300, why: "Roasted coffee bitterness balances rich gianduja" },
      sopSteps: [
        "1. Base: Chilled matte black ceramic plate with gold rim",
        "2. Core: 35g hazelnut praline soil + 70% mirror-glaze dome",
        "3. Accent: Angled tempered chocolate halo collar",
        "4. Finish: Edible 24K gold leaf crown + 6 raspberry pearls"
      ],
      hotspots: [
        { num: 1, layer: 3, pos: [0.05, 0.80, 0.04], title: "24K Edible Gold Leaf Crown", body: "Full PBR metallic reflection demonstrates fine-dining theatrical plating." },
        { num: 2, layer: 1, pos: [0.36, 0.42, 0.25], title: "Valrhona 70% Mirror Glaze", body: "Clearcoat PBR shader replicates glossy tempered chocolate without glare washout." },
        { num: 3, layer: 3, pos: [0.74, -0.05, 0.24], title: "Raspberry Coulis Pearls", body: "Six balanced acidity dots placed cleanly around the perimeter." }
      ]
    },
    {
      id: "saffron-lobster",
      modelKey: "saffron-lobster",
      category: { en: "COASTAL LUXURY · CHEF SPECIAL", hi: "कोस्टल लक्ज़री · शेफ स्पेशल", fr: "SPÉCIALITÉ CÔTIÈRE", ja: "コースタル・シェフ特製" },
      title: {
        en: "Malabar Saffron Butter-Poached Lobster",
        hi: "मालाबार केसर बटर-पोच्ड लॉबस्टर",
        fr: "Homard Poché au Beurre de Safran",
        ja: "マラバール産サフランバターのロブスター"
      },
      price: 3850,
      isVeg: false,
      isSignature: false,
      modeGroup: "dining",
      assetSize: "2.4 MB (.glb / .usdz)",
      polys: "41,100 tris",
      loadSec: "1.9s",
      kcal: "540 kcal",
      serving: "310g",
      allergens: ["Crustaceans (Lobster)", "Milk (Butter)", "Mustard"],
      chefApproved: true,
      available: true,
      desc: {
        en: "Butter-poached Indian spiny lobster medallions glazed in Kashmiri saffron beurre blanc, Tellicherry pepper oil pearls, and charred Meyer lemon.",
        hi: "कश्मीरी केसर बटर सॉस, तेलीचेरी काली मिर्च ऑयल और भुने नींबू के साथ पोच्ड इंडियन लॉबस्टर।",
        fr: "Médaillons de langouste pochés au beurre blanc au safran du Cachemire et perles d'huile au poivre.",
        ja: "カシミール産サフランのブールブランソースと黒胡椒オイルを纏わせたロブスター。"
      },
      chefNote: {
        en: "Shows exact 5-medallion portion scale—eliminating diner hesitation on ₹3,850 signature mains.",
        hi: "सटीक 5-मेडैलियन पोर्शन आकार दिखाता है—₹3,850 के ऑर्डर में झिझक दूर करता है।",
        fr: "Montre la taille exacte des 5 médaillons pour rassurer sur un plat à forte valeur.",
        ja: "実際のポーションサイズを事前確認できるため高価格帯の注文不安を解消。"
      },
      pairing: { name: "Sula Rāsa Brut Reserve", price: 1250, why: "Bright acidity cuts rich Kashmiri saffron emulsion" },
      sopSteps: [
        "1. Base: Warm cobalt-rimmed porcelain charger",
        "2. Sauce: 65 ml Kashmiri saffron beurre blanc pool",
        "3. Main: 5 butter-poached lobster medallions in S-curve",
        "4. Finish: Charred Meyer lemon half + 3 herb oil drops"
      ],
      hotspots: [
        { num: 1, layer: 2, pos: [0.0, 0.19, 0.08], title: "5 Poached Tail Medallions", body: "True 1:1 scale lets guests confirm portion value before ordering a ₹3,850 main." },
        { num: 2, layer: 1, pos: [0.46, -0.06, 0.34], title: "Kashmiri Saffron Emulsion", body: "Contains Dairy & Mustard. Glossy clearcoat shader shows sauce richness." },
        { num: 3, layer: 3, pos: [-0.68, 0.08, 0.36], title: "Charred Meyer Lemon", body: "Caramelized face-up for subtle smoky citrus aroma at the table." }
      ]
    },
    {
      id: "royal-banquet",
      modelKey: "banquet-spread",
      category: { en: "WEDDING BANQUET · 30–50 SPREADS", hi: "शाही वेडिंग बैंक्वेट · 3D शोकेस", fr: "BANQUET ROYAL · MARIAGES", ja: "ロイヤル婚礼バンケット" },
      title: {
        en: "Royal Mewar Wedding Live Spread (Per Guest)",
        hi: "रॉयल मेवाड़ वेडिंग लाइव बुफे (प्रति गेस्ट)",
        fr: "Buffet Royal de Mariage Mewar",
        ja: "ロイヤル・メワール婚礼ビュッフェ"
      },
      price: 6500,
      isVeg: true,
      isSignature: true,
      modeGroup: "banquet",
      assetSize: "2.8 MB (.glb / .usdz)",
      polys: "46,900 tris",
      loadSec: "2.2s",
      kcal: "1,420 kcal",
      serving: "Full 7-Counter Setup",
      allergens: ["Milk / Ghee", "Tree Nuts", "Wheat Gluten", "Sesame"],
      chefApproved: true,
      available: true,
      desc: {
        en: "Interactive 3D wedding banquet spread featuring hammered copper & brass chafing stations, veined marble live counter, ceremonial diyas, and marigold floral centerpiece for remote NRI & metro families.",
        hi: "दूर बैठे NRI और मेट्रो परिवारों के लिए 3D वेडिंग बुफे, तांबे के शेफिंग स्टेशन और मार्बल लाइव काउंटर का प्रीव्यू।",
        fr: "Présentation 3D complète de banquet royal avec stations en cuivre et comptoir en marbre pour familles à distance.",
        ja: "遠方のご家族向けに銅製チェーフィングと大理石ライブカウンターを3Dで事前確認。"
      },
      chefNote: {
        en: "Closing just ONE extra ₹20L–₹60L destination wedding pays for PlateView 5×–10× over; annual menu refresh keeps Year 2 margins above 80%.",
        hi: "सिर्फ 1 अतिरिक्त ₹20–60 लाख की शादी बुक होने से PlateView का पूरा खर्च 5×–10× निकल आता है।",
        fr: "Un seul mariage supplémentaire rentabilise PlateView 5× à 10×.",
        ja: "追加1件の婚礼成約で年間導入費の5〜10倍のリターン。"
      },
      pairing: { name: "Bespoke Welcome Thandai & Rose Bar", price: 950, why: "Signature royal arrival experience for 300+ guests" },
      sopSteps: [
        "1. Counter: Teakwood frame + Carrara veined marble slab",
        "2. Warmers: 3 hammered copper & brass royal chafing stations",
        "3. Tasting: Brass welcome platters + 2 glowing diyas",
        "4. Decor: Elevated marigold & rose brass floral centerpiece"
      ],
      hotspots: [
        { num: 1, layer: 1, pos: [0.0, 0.48, -0.18], title: "Hammered Copper Chafing Stations", body: "Three royal domed warmers shown at true spatial spacing for remote wedding planners." },
        { num: 2, layer: 2, pos: [0.0, 0.08, 0.42], title: "Brass Welcome Tasting Platters", body: "Enables NRI families to preview hospitality presentation 6–10 months remotely." },
        { num: 3, layer: 3, pos: [0.0, 0.46, -0.58], title: "Floral Marigold Centerpiece", body: "Customizable floral color palettes before site setup." }
      ]
    }
  ];

  let currentMode = "tablet";
  let currentLang = "en";
  let selectedId = "butter-chicken";
  let spinOn = true;
  let arActive = false;
  let pinsOn = true;
  let rulerOn = false;
  let sopOn = false;
  let previewCount = 1;
  let mediaStream = null;
  let roiTier = "hotel";
  const tray = [];

  const el = (id) => document.getElementById(id);
  const canvas = el("dishCanvas");
  const renderer = window.PlateView3D ? window.PlateView3D.createRenderer(canvas) : null;

  function getVisibleDishes() {
    if (currentMode === "banquet") {
      return [
        ...DISHES.filter(d => d.modeGroup === "banquet"),
        ...DISHES.filter(d => d.id === "gold-dome")
      ];
    }
    return DISHES.filter(d => d.modeGroup === "dining");
  }

  function buildHotspotDOM(dish) {
    const layer = el("hotspotLayer");
    layer.innerHTML = "";
    el("hotspotCard").classList.add("hidden");
    const pins = [];
    (dish.hotspots || []).forEach((hs, idx) => {
      const btn = document.createElement("button");
      btn.className = "hs-pin";
      btn.textContent = hs.num;
      btn.title = hs.title;
      btn.onclick = (e) => {
        e.stopPropagation();
        pins.forEach(p => p.classList.remove("active"));
        btn.classList.add("active");
        el("hcTitle").textContent = `${hs.num}. ${hs.title}`;
        el("hcBody").textContent = hs.body;
        el("hotspotCard").classList.remove("hidden");
        if (renderer) {
          renderer.focusHotspot(idx);
          spinOn = false;
          el("spinBtn").textContent = "Spin: OFF";
        }
      };
      layer.appendChild(btn);
      pins.push(btn);
    });

    if (renderer) {
      renderer.onHotspotProject((coords) => {
        coords.forEach((pt, idx) => {
          const pin = pins[idx];
          if (!pin) return;
          if (!pinsOn || !pt.visible) {
            pin.style.display = "none";
          } else {
            pin.style.display = "grid";
            pin.style.left = `${pt.x}px`;
            pin.style.top = `${pt.y}px`;
          }
        });
      });
    }
  }

  function renderDishList() {
    const list = el("dishList");
    list.innerHTML = "";
    const items = getVisibleDishes();
    if (!items.find(d => d.id === selectedId)) selectedId = items[0].id;

    items.forEach(d => {
      const div = document.createElement("div");
      div.className = "dish-item" + (d.id === selectedId ? " active" : "") + (!d.available ? " unavailable" : "");
      div.innerHTML = `
        <div class="dish-item-top">
          <span>${d.title[currentLang]}</span>
          <span>₹${d.price.toLocaleString("en-IN")}</span>
        </div>
        <div class="dish-item-meta">
          <span>${d.kcal} &middot; ${d.assetSize.split(" ")[0]} MB</span>
          <span>${d.available ? (d.chefApproved ? "&#10003; Chef Signed" : "Pending Sign-Off") : "Unavailable"}</span>
        </div>
        ${d.isSignature ? '<span class="sig-tag">High-Margin Signature</span>' : ""}
      `;
      div.onclick = () => {
        selectedId = d.id;
        previewCount++;
        el("previewStatVal").textContent = `${previewCount} previews logged`;
        renderDishList();
        renderDetail();
      };
      list.appendChild(div);
    });
  }

  function renderDetail() {
    const d = DISHES.find(x => x.id === selectedId) || DISHES[0];
    if (renderer) renderer.loadModel(d.modelKey, d.hotspots);
    buildHotspotDOM(d);

    el("dishCategory").textContent = d.category[currentLang];
    el("dishTitle").textContent = d.title[currentLang];
    el("dishPrice").textContent = `₹${d.price.toLocaleString("en-IN")}`;
    el("dietBadge").innerHTML = `<span class="veg-dot ${d.isVeg ? "" : "nonveg"}"></span> ${d.isVeg ? "Veg" : "Non-Veg"}`;
    el("dishDesc").textContent = d.desc[currentLang];
    el("chefNote").textContent = d.chefNote[currentLang];
    el("kcalVal").textContent = d.kcal;
    el("servingVal").textContent = d.serving;
    el("assetMeta").textContent = d.assetSize;
    el("loadTimeVal").textContent = d.loadSec;
    el("polyVal").textContent = d.polys;

    el("chefSignBadge").innerHTML = d.chefApproved
      ? "&#10003; Chef Approved &middot; Line-Plated"
      : "&#9888; Pending Head Chef Sign-Off";

    const alBox = el("allergenList");
    alBox.innerHTML = "";
    d.allergens.forEach(a => {
      const span = document.createElement("span");
      span.className = "allergen-tag";
      span.textContent = a;
      alBox.appendChild(span);
    });

    el("pairingName").textContent = `${d.pairing.name} (₹${d.pairing.price})`;
    el("pairingWhy").textContent = d.pairing.why;

    const sopList = el("sopSteps");
    sopList.innerHTML = "";
    (d.sopSteps || []).forEach(s => {
      const li = document.createElement("li");
      li.textContent = s.replace(/^\d+\.\s*/, "");
      sopList.appendChild(li);
    });

    el("addDishBtn").disabled = !d.available;
    el("addDishBtn").textContent = d.available
      ? `+ Add "${d.title[currentLang].slice(0, 26)}..." to Selection`
      : "Temporarily Unavailable in CMS";

    updateWedgeCallout();
  }

  function updateWedgeCallout() {
    const banner = el("contextBanner");
    const modePill = el("modePill");
    const cTitle = el("wedgeCalloutTitle");
    const cBody = el("wedgeCalloutBody");
    const cta = el("actionCtaBtn");

    if (currentMode === "tablet") {
      el("venueLabel").textContent = "THE IMPERIAL PAVILION · 5-STAR SPECIALTY";
      el("menuHeading").textContent = "Signature 3D Selections";
      modePill.textContent = "45% Tablet Upsell";
      banner.innerHTML = "<strong>Waiter-Tablet Co-Pilot:</strong> Captain guides undecided tables using an offline 40 MB cache—zero plastic tabletop QR standees.";
      cTitle.textContent = "Why Captain Tablets Beat Tabletop QR";
      cBody.textContent = "At a 45% captain-tablet preview rate, 5-star hotels need only a 0.31% total outlet AOV lift (8.3 extra covers/month) to cover ₹15,000/mo SaaS with 100% GST ITC recovery.";
      cta.textContent = "Send to Table POS";
    } else if (currentMode === "prebook") {
      el("venueLabel").textContent = "DIRECT WEBSITE / WHATSAPP BOOKING EMBED";
      el("menuHeading").textContent = "Preview Before You Book";
      modePill.textContent = "Save 25–42% Cut";
      banner.innerHTML = "<strong>Pre-Booking Growth Wedge:</strong> Diners inspect signature 3D courses directly on your website or WhatsApp link and reserve commission-free.";
      cTitle.textContent = "Commission-Free Direct Booking ROI";
      cBody.textContent = "Shifting just 6–8 fine-dining tables per month from aggregators to direct bookings saves ₹12,000–₹22,000/mo in Zomato & Swiggy commissions.";
      cta.textContent = "Reserve Direct (0% Fee)";
    } else if (currentMode === "banquet") {
      el("venueLabel").textContent = "PALACE BANQUETS & DESTINATION WEDDINGS";
      el("menuHeading").textContent = "3D Banquet & Event Showcase";
      modePill.textContent = "₹15L–₹4Cr Weddings";
      banner.innerHTML = "<strong>Remote Family Pitch:</strong> Share private 3D banquet spread links with NRI & metro families 6–10 months ahead of the event.";
      cTitle.textContent = "Banquet Sales Leverage";
      cBody.textContent = "Closing a single additional ₹20L–₹60L destination wedding pays for PlateView 5×–10× over, with once-yearly menu updates (80%+ Year 2 GM).";
      cta.textContent = "Share Proposal Link";
    }
  }

  function updateTrayUI() {
    el("trayCount").textContent = tray.length;
    const total = tray.reduce((s, x) => s + x.price, 0);
    const saved = Math.round(total * 0.30);
    el("traySavings").textContent = tray.length
      ? `Total ₹${total.toLocaleString("en-IN")} · ~₹${saved.toLocaleString("en-IN")} aggregator cut saved`
      : "0 items queued · Track direct ROI";
  }

  // Live Venue ROI & Break-Even Calculator (100% synced with verified financial model)
  function recalcROI() {
    const covers = Number(el("roiCovers").value);
    const aov = Number(el("roiAov").value);
    const directTables = Number(el("roiDirect").value);
    el("roiCoversVal").textContent = `${covers.toLocaleString("en-IN")} covers`;
    el("roiAovVal").textContent = `₹${aov.toLocaleString("en-IN")}`;
    el("roiDirectVal").textContent = `${directTables} tables`;

    let effCost, gm;
    if (roiTier === "hotel") {
      effCost = Math.round(65000 / 12 + 15000); // ₹20,417 (100% GST ITC)
      gm = 0.70;
    } else if (roiTier === "standalone") {
      effCost = Math.round((40000 / 12 + 8500) * 1.18); // ₹13,963 (18% GST, no ITC)
      gm = 0.68;
    } else {
      effCost = Math.round(((40000 + 85000) / 12) * 1.18); // ₹12,292 (₹85k/yr prepay)
      gm = 0.68;
    }

    const contribPerCover = aov * gm;
    const bepCovers = effCost / contribPerCover;
    const monthlyGrossProfit = covers * contribPerCover;
    const bepLiftPct = (effCost / monthlyGrossProfit) * 100;
    const aggSaved = Math.round(directTables * 3 * aov * 0.30); // avg 3 guests/table, 30% aggregator cut

    el("outEffCost").textContent = `₹${effCost.toLocaleString("en-IN")}`;
    el("outBepCovers").textContent = `${bepCovers.toFixed(1)} covers`;
    el("outBepLift").textContent = `${bepLiftPct.toFixed(2)}%`;
    el("outAggSave").textContent = `₹${aggSaved.toLocaleString("en-IN")}`;
  }

  function renderCMS() {
    const tbody = el("cmsTableBody");
    tbody.innerHTML = "";
    DISHES.forEach(d => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${d.title.en}</strong><br><span style="font-size:11px; color:#64748B;">${d.kcal} &middot; ₹${d.price.toLocaleString("en-IN")}</span></td>
        <td>${d.modeGroup === "banquet" ? "Wedding / Banquet" : (d.isSignature ? "High-Margin Signature" : "Chef Special")}</td>
        <td>${d.assetSize}</td>
        <td>${d.allergens.join(", ")}</td>
        <td><button class="btn-outline" data-act="sign" data-id="${d.id}">${d.chefApproved ? "&#10003; Approved" : "Approve"}</button></td>
        <td><button class="btn-outline" data-act="avail" data-id="${d.id}">${d.available ? "Active" : "Paused"}</button></td>
        <td><button class="btn-primary" style="padding:5px 10px; font-size:11.5px;" data-act="preview" data-id="${d.id}">Inspect 3D</button></td>
      `;
      tbody.appendChild(tr);
    });

    tbody.querySelectorAll("button").forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.id;
        const act = btn.dataset.act;
        const item = DISHES.find(x => x.id === id);
        if (!item) return;
        if (act === "sign") item.chefApproved = !item.chefApproved;
        if (act === "avail") item.available = !item.available;
        if (act === "preview") {
          switchMode(item.modeGroup === "banquet" ? "banquet" : "tablet");
          selectedId = id;
        }
        renderCMS();
        renderDishList();
        renderDetail();
      };
    });
  }

  function switchMode(mode) {
    currentMode = mode;
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.mode === mode));
    if (mode === "dashboard") {
      el("showcaseView").classList.add("hidden");
      el("dashboardView").classList.remove("hidden");
      recalcROI();
      renderCMS();
    } else {
      el("dashboardView").classList.add("hidden");
      el("showcaseView").classList.remove("hidden");
      renderDishList();
      renderDetail();
    }
  }

  async function toggleAR() {
    arActive = !arActive;
    el("arModeBtn").classList.toggle("active", arActive);
    el("arModeBtn").textContent = arActive ? "Exit AR View" : "Table AR View";
    if (renderer) renderer.setARTransparent(arActive);

    if (arActive) {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
          mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
          el("arWebcam").srcObject = mediaStream;
          el("arWebcam").classList.remove("hidden");
          el("arSimBackdrop").classList.add("hidden");
          return;
        } catch (err) {
          // Fallback to candlelit table + Matte Coaster SLAM simulator
        }
      }
      el("arSimBackdrop").classList.remove("hidden");
      el("arWebcam").classList.add("hidden");
    } else {
      if (mediaStream) {
        mediaStream.getTracks().forEach(t => t.stop());
        mediaStream = null;
      }
      el("arWebcam").classList.add("hidden");
      el("arSimBackdrop").classList.add("hidden");
    }
  }

  // Event wiring
  document.querySelectorAll(".tab-btn").forEach(btn => { btn.onclick = () => switchMode(btn.dataset.mode); });
  el("langSelect").onchange = (e) => { currentLang = e.target.value; renderDishList(); renderDetail(); };
  el("lightSelect").onchange = (e) => { if (renderer) renderer.setLighting(e.target.value); };
  el("hotspotBtn").onclick = () => {
    pinsOn = !pinsOn;
    el("hotspotBtn").classList.toggle("active", pinsOn);
    el("hotspotBtn").textContent = pinsOn ? "3D Pins: ON" : "3D Pins: OFF";
    if (!pinsOn) el("hotspotCard").classList.add("hidden");
  };
  el("hcClose").onclick = () => el("hotspotCard").classList.add("hidden");
  el("rulerBtn").onclick = () => {
    rulerOn = !rulerOn;
    el("rulerBtn").classList.toggle("active", rulerOn);
    if (renderer) renderer.setRuler(rulerOn);
  };
  el("sopBtn").onclick = () => {
    sopOn = !sopOn;
    el("sopBtn").classList.toggle("active", sopOn);
    el("sopLegend").classList.toggle("hidden", !sopOn);
    if (renderer) renderer.setExplode(sopOn ? 1 : 0);
  };
  el("spinBtn").onclick = () => {
    spinOn = !spinOn;
    if (renderer) renderer.setSpin(spinOn);
    el("spinBtn").textContent = spinOn ? "Spin: ON" : "Spin: OFF";
  };
  el("resetCamBtn").onclick = () => renderer && renderer.reset();
  el("arModeBtn").onclick = toggleAR;

  // ROI calculator tier buttons & sliders
  document.querySelectorAll(".tier-switch .ctrl-btn").forEach(btn => {
    btn.onclick = () => {
      roiTier = btn.dataset.tier;
      document.querySelectorAll(".tier-switch .ctrl-btn").forEach(b => b.classList.toggle("active", b === btn));
      if (roiTier === "hotel") {
        el("roiCovers").value = 2700; el("roiAov").value = 3500;
      } else {
        el("roiCovers").value = 1950; el("roiAov").value = 2200;
      }
      recalcROI();
    };
  });
  ["roiCovers", "roiAov", "roiDirect"].forEach(id => { el(id).oninput = recalcROI; });

  el("addDishBtn").onclick = () => {
    const d = DISHES.find(x => x.id === selectedId);
    if (!d || !d.available) return;
    tray.push({ name: d.title[currentLang], price: d.price });
    updateTrayUI();
  };
  el("addPairingBtn").onclick = () => {
    const d = DISHES.find(x => x.id === selectedId);
    if (!d) return;
    tray.push({ name: d.pairing.name, price: d.pairing.price });
    updateTrayUI();
  };
  el("actionCtaBtn").onclick = () => {
    const total = tray.reduce((s, x) => s + x.price, 0);
    const itemsTxt = tray.length ? tray.map(x => `${x.name} (₹${x.price.toLocaleString("en-IN")})`).join(", ") : "No items queued yet—add a dish or pairing first.";
    el("modalTitle").textContent = currentMode === "prebook"
      ? "Commission-Free Direct Booking Confirmed"
      : (currentMode === "banquet" ? "Private Banquet 3D Proposal Link Ready" : "Sent to Table POS");
    el("modalBody").innerHTML = `<strong>Mode:</strong> ${currentMode.toUpperCase()}<br><strong>Items:</strong> ${itemsTxt}<br><strong>Total:</strong> ₹${total.toLocaleString("en-IN")}<br><br><em>This Three.js WebGL2 prototype demonstrates PlateView's 1:1 PBR dish visualization, Kitchen SOP explode view, FSSAI Rule 2.4.6 allergen verification, and direct reservation workflow.</em>`;
    el("modalOverlay").classList.remove("hidden");
  };
  el("closeModalBtn").onclick = () => el("modalOverlay").classList.add("hidden");

  // Support URL query params for instant showcase presets (?mode=dashboard, ?sop=1, ?light=candle, ?dish=gold-dome)
  const params = new URLSearchParams(window.location.search);
  if (params.get("dish")) selectedId = params.get("dish");
  renderDishList();
  renderDetail();
  updateTrayUI();
  recalcROI();
  if (params.get("light") && renderer) {
    el("lightSelect").value = params.get("light");
    renderer.setLighting(params.get("light"));
  }
  if (params.get("ruler") === "1") el("rulerBtn").click();
  if (params.get("sop") === "1") el("sopBtn").click();
  if (params.get("mode")) switchMode(params.get("mode"));
})();
