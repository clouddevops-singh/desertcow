'use strict';
const $ = selector => document.querySelector(selector);
const english = Object.fromEntries([...document.querySelectorAll('[data-i18n]')].map(el => [el.dataset.i18n, el.innerText]));
const hindi = {
  packagingEyebrow: 'DESERTCOW जार की नई झलक', packagingTitle: 'दो रूप। वही अपनापन।', packagingIntro: 'माटी से जुड़ा टेराकोटा, साथ में कांच के जार की एक झलक।\nराजस्थान से प्रेरित हमारी पहचान के दो रूप।', terracottaTitle: 'माटी का अपनापन', terracottaCopy: 'टेराकोटा, प्राकृतिक कपड़ा और जूट की डोरी। घर के रंगों से प्रेरित हमारी मुख्य पैकेजिंग दिशा।', terracottaStatus: 'मुख्य पैकेजिंग अवधारणा', glassTitle: 'सुनहरी झलक', glassCopy: 'गोल कांच के जार से झलकता घी का सुनहरा रंग, DesertCow के उसी माटी से जुड़े अंदाज़ में।', glassStatus: 'वैकल्पिक पैकेजिंग की झलक', packagingNote: 'दोनों चित्र पैकेजिंग की अवधारणाएं हैं। हर आकार का अंतिम जार, सामग्री और सील लॉन्च से पहले तय होंगे।',
  announcement: 'पधारो म्हारे देस · उदयपुर, जोधपुर और जयपुर में जल्द', preview: 'ब्रांड और दुकान की झलक · ऑर्डर अभी शुरू नहीं हुए हैं',
  shopNav: 'हमारा घी', storyNav: 'हमारी जड़ें', qualityNav: 'अपना बैच जानें', heroEyebrow: 'हमारी जड़ों से, आपकी रसोई तक',
  heroTitle: 'थोड़ा राजस्थान।\nभरपूर अपनापन।', heroDescription: 'अपनी रसोई की गर्माहट। गरम रोटी पर घी की पहली धार। मिलिए DesertCow से — घी के प्रति हमारा प्यार, राजस्थान के अपनेपन के साथ।',
  explore: 'हमारा घी देखें ↗', discover: 'हमारी कहानी जानें →', heroFootnote: 'एक A2 बिलोना गाय का घी।\nआपके परिवार के लिए तीन आकार।', conceptCaption: 'पैकेजिंग की अवधारणा · वास्तविक उत्पाद की तस्वीरें जल्द',
  value1: 'A2 गाय का घी', value2: 'बिलोना की परंपरा', value3: 'माटी और कांच, दोनों का अपनापन', value4: 'राजस्थान से जुड़ा',
  shopEyebrow: 'DESERTCOW का संग्रह', shopTitle: 'हर चम्मच में घर का स्वाद।', shopDescription: 'छोटी शुरुआत हो या पूरे परिवार के लिए।\nअपनी रसोई में DesertCow के लिए जगह बनाइए।',
  priceNote: 'दिखाए गए दाम प्रस्तावित लॉन्च मूल्य हैं। डिलीवरी शुल्क और कर का विवरण बिक्री शुरू होने से पहले तय होगा। चित्र पैकेजिंग की अवधारणा हैं; आकार अनुपात में नहीं दिखाए गए हैं।',
  storyArt: 'माटी से जुड़ा।\nमन से बनाया।', storyEyebrow: 'हमारा नाम। हमारा घर।', storyTitle: 'कुछ स्वाद\nघर ले आते हैं।',
  storyP1: 'हमारे लिए यह परिवार के साथ भोजन में घी का अपनापन है। DesertCow उसी रोज़मर्रा के स्नेह और राजस्थान की माटी की गर्माहट से प्रेरित है।',
  storyP2: 'माटी का अपनापन और पहचाना सा गोल कांच का जार। DesertCow के दोनों रूप साथ। शुरुआत अपनी जड़ों के पास — उदयपुर, जोधपुर और जयपुर से।', storyCta: 'अपने घी के बारे में जानें →',
  qualityEyebrow: 'भरोसे की पहचान, साफ जानकारी', qualityTitle: 'अपने मटके की कहानी जानें।', qualityDescription: 'साफ जानकारी। वास्तविक रिपोर्ट।\nआपके भरोसे के लिए पूरी पारदर्शिता।',
  quality1Title: 'उत्पाद की साफ पहचान', quality1Copy: 'हमारी प्रस्तावित रेंज बिलोना विधि से बना A2 गाय का घी है। बिक्री के दावे तय करने से पहले आपूर्तिकर्ता के दस्तावेज़ों की समीक्षा होगी।',
  quality2Title: 'बैच से जुड़ी जांच रिपोर्ट', quality2Copy: 'हर उत्पादन बैच और हर 100 जार के समूह की जांच की योजना है। समीक्षा के बाद रिपोर्ट आपके जार के बैच कोड से जोड़ी जाएगी।',
  quality3Title: 'सोच-समझकर पैकेजिंग', quality3Copy: 'गोल कांच का जार, भूरा ढक्कन, प्राकृतिक कपड़ा, डोरी और सादा काला प्रिंट। भराई, सीलिंग और परिवहन की जांच लॉन्च से पहले पूरी होगी।',
  batchEyebrow: 'जार से रिपोर्ट तक', batchTitle: 'अपना बैच खोजें', batchDescription: 'रिपोर्ट प्रकाशित होने पर जार पर दिए बैच कोड से उसकी जांच की जानकारी देखें।', batchLabel: 'बैच कोड', batchNote: 'इस झलक में अभी कोई लैब रिपोर्ट प्रकाशित नहीं है।',
  deliveryEyebrow: 'शुरुआत अपने घर के पास', deliveryTitle: 'तीन शहर।\nएक अपनापन।', deliveryCopy: 'हमारी पहली शुरुआत राजस्थान में।\nप्रस्तावित लॉन्च के लिए अपना शहर देखें।', deliveryLabel: 'आपकी रसोई कहां है?', selectCity: 'अपना शहर चुनें', otherCity: 'कोई अन्य शहर', deliveryNote: 'डिलीवरी क्षेत्र, समय और शुल्क अभी तय किए जा रहे हैं।',
  faqEyebrow: 'आपके कुछ सवाल', faqTitle: 'हमारी रसोई से\nआपके सवालों तक।', faq1Q: 'बिलोना घी क्या है?', faq1A: 'बिलोना आमतौर पर उस पारंपरिक विधि को कहते हैं जिसमें दही मथकर मक्खन निकाला जाता है और उसे गर्म करके घी बनाया जाता है। आपूर्तिकर्ता की पुष्टि की गई विधि लॉन्च से पहले साझा करेंगे।',
  faq2Q: 'A2 का क्या अर्थ है?', faq2A: 'A2 स्रोत दूध में बीटा-कैसीन प्रोटीन के एक प्रकार को दर्शाता है। यह दूध के स्रोत की पहचान है, घी बनाने की विधि नहीं। इस नाम के आधार पर हम स्वास्थ्य संबंधी वादे नहीं करते।',
  faq3Q: 'क्या अभी ऑर्डर कर सकते हैं?', faq3A: 'अभी यह ब्रांड और दुकान की झलक है। आकार देखें, बैग बनाएं और चेकआउट की झलक लें। कोई ऑर्डर दर्ज या भुगतान नहीं होता। प्रीपेड, COD और WhatsApp ऑर्डर की योजना है।',
  faq4Q: 'क्या हर जार की रिपोर्ट होगी?', faq4A: 'हर जार के बैच कोड को समीक्षा की गई जांच रिपोर्ट से जोड़ने की योजना है। जांच हर उत्पादन बैच और 100 जार के समूह को कवर करेगी। रिपोर्ट मिलने और समीक्षा के बाद ही प्रकाशित होगी।',
  faq5Q: 'घी कैसे रखें?', faq5A: 'अंतिम जार पर लिखे भंडारण और उपयोग-अवधि के निर्देश मानें। उत्पाद की शेल्फ लाइफ और पैकेजिंग के निर्देश बिक्री से पहले प्रकाशित होंगे।',
  closingTitle: 'परंपरा के लिए थोड़ी जगह बनाइए।', closingCta: 'अपना आकार चुनें ↗', footerDescription: 'थोड़ा राजस्थान। भरपूर अपनापन।', footerExplore: 'और जानें', footerLaunch: 'हमारी पहली शुरुआत', launchDetails: 'लॉन्च और नीतियों की जानकारी', footerNote: 'एक नई शुरुआत। पूरे मन से।', privacy: 'प्रिव्यू गोपनीयता',
  bagEyebrow: 'घर ले चलें थोड़ा अपनापन', bagTitle: 'आपका बैग', checkoutCity: 'लॉन्च शहर', paymentPreference: 'प्रस्तावित भुगतान विकल्प', prepaid: 'प्रीपेड (अभी जुड़ा नहीं)', cod: 'डिलीवरी पर भुगतान (प्रस्तावित)', whatsapp: 'WhatsApp ऑर्डर (प्रस्तावित)', checkoutNote: 'केवल झलक। व्यक्तिगत विवरण, भुगतान या वास्तविक ऑर्डर नहीं। डिलीवरी शुल्क और कर की जानकारी अभी बाकी है।', checkoutCta: 'चेकआउट की झलक देखें →'
};
let language = 'en';
let products = [];
let cart = {};
let toastTimer;
function money(paise) { return new Intl.NumberFormat(language === 'hi' ? 'hi-IN' : 'en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(paise / 100); }
function t(en, hi) { return language === 'hi' ? hi : en; }
function save() { try { localStorage.setItem('desertcow-cart-v1', JSON.stringify(cart)); } catch {} }
function toast(message) { $('#toast').textContent = message; $('#toast').classList.add('visible'); clearTimeout(toastTimer); toastTimer = setTimeout(() => $('#toast').classList.remove('visible'), 3000); }
function clearQuote() { $('#checkout-result').replaceChildren(); }
function productCard(product) {
  const article = document.createElement('article'); article.className = 'product';
  article.innerHTML = `<div class="product-image"><img src="/assets/desertcow-reference.png" alt="" loading="lazy" width="800" height="800"><span class="product-size"></span></div><span class="product-kicker"></span><h3></h3><p class="product-description"></p><div class="product-bottom"><div class="product-price"></div><button class="add-button" type="button"></button></div>`;
  article.querySelector('.product-size').textContent = product.size;
  article.querySelector('.product-kicker').textContent = t('A2 COW GHEE · BILONA', 'A2 गाय का घी · बिलोना');
  article.querySelector('h3').textContent = `DesertCow · ${product.size}`;
  article.querySelector('.product-description').textContent = language === 'hi' ? product.hindi : product.label;
  const price = article.querySelector('.product-price'); price.textContent = money(product.pricePaise);
  const small = document.createElement('small'); small.textContent = t('Planned launch price', 'प्रस्तावित लॉन्च मूल्य'); price.append(small);
  const button = article.querySelector('button'); button.textContent = t('Add to bag +', 'बैग में जोड़ें +'); button.setAttribute('aria-label', t(`Add ${product.size} to bag`, `${product.size} बैग में जोड़ें`));
  button.addEventListener('click', () => {
    if ((cart[product.id] || 0) >= 10) return toast(t('Maximum 10 jars of each size.', 'हर आकार के अधिकतम 10 जार।'));
    cart[product.id] = (cart[product.id] || 0) + 1; save(); renderCart(); clearQuote(); toast(t(`${product.size} added to your bag`, `${product.size} आपके बैग में जोड़ा गया`));
  }); return article;
}
function renderProducts() { $('#products').replaceChildren(...products.map(productCard)); }
function renderCart() {
  const entries = products.filter(p => cart[p.id]);
  $('#cart-count').textContent = Object.values(cart).reduce((sum, q) => sum + q, 0);
  $('#cart-open').setAttribute('aria-label', t(`Open bag, ${$('#cart-count').textContent} jars`, `बैग खोलें, ${$('#cart-count').textContent} जार`));
  $('#cart-items').replaceChildren();
  if (!entries.length) { const p = document.createElement('p'); p.className = 'cart-empty'; p.textContent = t('Your bag is waiting for a little goodness. Explore the three jar sizes to begin.', 'आपका बैग अभी खाली है। शुरुआत के लिए तीन आकार देखें।'); $('#cart-items').append(p); }
  for (const product of entries) {
    const line = document.createElement('article'); line.className = 'cart-line';
    line.innerHTML = '<img src="/assets/desertcow-reference.png" alt="" width="65" height="75"><div class="item-copy"><h3></h3><p></p><button class="remove-item" type="button"></button></div><div class="quantity"><button type="button">−</button><span></span><button type="button">+</button></div>';
    line.querySelector('h3').textContent = product.size;
    line.querySelector('p').textContent = money(product.pricePaise * cart[product.id]);
    const remove = line.querySelector('.remove-item'); remove.textContent = t('Remove', 'हटाएं'); remove.setAttribute('aria-label', t(`Remove ${product.size}`, `${product.size} हटाएं`)); remove.onclick = () => updateQuantity(product.id, 0);
    const [minus, plus] = line.querySelectorAll('.quantity button');
    minus.setAttribute('aria-label', t(`Decrease ${product.size} quantity`, `${product.size} की संख्या घटाएं`)); plus.setAttribute('aria-label', t(`Increase ${product.size} quantity`, `${product.size} की संख्या बढ़ाएं`));
    minus.onclick = () => updateQuantity(product.id, cart[product.id] - 1); plus.onclick = () => updateQuantity(product.id, cart[product.id] + 1); plus.disabled = cart[product.id] >= 10;
    line.querySelector('.quantity span').textContent = cart[product.id]; $('#cart-items').append(line);
  }
  const summary = document.createElement('div'); summary.className = 'subtotal';
  const label = document.createElement('span'); label.textContent = t('Product subtotal', 'उत्पाद का उप-योग');
  const amount = document.createElement('span'); amount.textContent = money(entries.reduce((sum, p) => sum + p.pricePaise * cart[p.id], 0)); summary.append(label, amount); $('#cart-summary').replaceChildren(summary);
  $('#checkout-button').disabled = !entries.length;
}
function updateQuantity(id, quantity) { if (!quantity) delete cart[id]; else if (quantity <= 10) cart[id] = quantity; save(); clearQuote(); renderCart(); }
function switchLanguage() {
  language = language === 'en' ? 'hi' : 'en'; document.documentElement.lang = language;
  for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = (language === 'hi' ? hindi[el.dataset.i18n] : english[el.dataset.i18n]) || english[el.dataset.i18n];
  $('#language').textContent = language === 'hi' ? 'English' : 'हिन्दी'; $('#language').setAttribute('aria-label', language === 'hi' ? 'Switch to English' : 'हिन्दी में देखें');
  $('#batch-result').textContent = language === 'hi' ? hindi.batchNote : english.batchNote; $('#delivery-result').textContent = language === 'hi' ? hindi.deliveryNote : english.deliveryNote;
  renderProducts(); renderCart(); clearQuote();
}
$('#language').addEventListener('click', switchLanguage);
$('#cart-open').addEventListener('click', () => $('#cart-dialog').showModal());
document.querySelectorAll('.close-dialog').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } }));
$('#checkout-city').addEventListener('change', clearQuote); $('#payment-method').addEventListener('change', clearQuote);
$('#batch-form').addEventListener('submit', async event => {
  event.preventDefault(); const output = $('#batch-result'); output.textContent = t('Looking up your batch…', 'बैच खोज रहे हैं…');
  try { const res = await fetch(`/api/batches/${encodeURIComponent($('#batch-code').value.trim())}`); const data = await res.json(); output.textContent = language === 'hi' ? (res.status === 404 ? 'इस बैच की कोई सत्यापित रिपोर्ट अभी प्रकाशित नहीं है। समीक्षा के बाद रिपोर्ट यहां जोड़ी जाएगी।' : 'कृपया सही बैच कोड भरें।') : data.message || data.error; }
  catch { output.textContent = t('Unable to look up reports. Please try again.', 'रिपोर्ट नहीं मिल सकी। फिर कोशिश करें।'); }
});
$('#delivery-form').addEventListener('submit', async event => {
  event.preventDefault(); const output = $('#delivery-result'); output.textContent = t('Checking your city…', 'शहर की जानकारी देख रहे हैं…');
  try { const data = await (await fetch(`/api/delivery?city=${encodeURIComponent($('#delivery-city').value)}`)).json(); output.textContent = language === 'hi' ? (data.available ? `${data.city} में लॉन्च की योजना है। पिन कोड, समय और शुल्क लॉन्च से पहले तय होंगे।` : 'अभी हमारी शुरुआत उदयपुर, जोधपुर और जयपुर में है।') : data.message; if (data.available) { $('#checkout-city').value = data.city; clearQuote(); } }
  catch { output.textContent = t('Could not check delivery. Please try again.', 'डिलीवरी की जानकारी नहीं मिल सकी। फिर कोशिश करें।'); }
});
$('#checkout-form').addEventListener('submit', async event => {
  event.preventDefault(); const button = $('#checkout-button'); button.disabled = true; const output = $('#checkout-result'); output.textContent = t('Preparing your preview…', 'आपकी झलक तैयार हो रही है…');
  try {
    const response = await fetch('/api/checkout/preview', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: Object.entries(cart).map(([productId, quantity]) => ({ productId, quantity })), city: $('#checkout-city').value, paymentMethod: $('#payment-method').value }) });
    const data = await response.json(); if (!response.ok) throw new Error(data.error);
    output.replaceChildren(); const title = document.createElement('strong'); title.textContent = t('Your checkout preview is ready.', 'चेकआउट की झलक तैयार है।');
    const details = document.createElement('p'); details.textContent = `${data.reference} · ${data.city} · ${money(data.subtotalPaise)}`;
    const note = document.createElement('p'); note.textContent = t('No order has been placed. No payment has been taken. Final delivery charges, taxes and payment methods will be available when the shop opens.', 'कोई ऑर्डर दर्ज नहीं हुआ और कोई भुगतान नहीं लिया गया। डिलीवरी शुल्क, कर और भुगतान विकल्प दुकान शुरू होने पर तय होंगे।'); output.append(title, details, note);
  } catch (e) { output.textContent = t(`Could not prepare checkout: ${e.message}`, 'चेकआउट की झलक नहीं बन सकी। कृपया फिर कोशिश करें।'); }
  finally { button.disabled = Object.keys(cart).length === 0; }
});
document.querySelectorAll('.policy-open').forEach(button => button.addEventListener('click', () => {
  const isPrivacy = button.dataset.policy === 'privacy';
  $('#info-title').textContent = isPrivacy ? t('Preview privacy', 'प्रिव्यू गोपनीयता') : t('Before our first delivery', 'पहली डिलीवरी से पहले');
  const paragraphs = isPrivacy ? [t('This preview stores only selected jar sizes and quantities in this browser using local storage. Removing all items clears the bag contents.', 'यह प्रिव्यू केवल चुने गए आकार और संख्या को इसी ब्राउज़र में रखता है। सभी उत्पाद हटाने पर बैग खाली हो जाता है।'), t('The preview checkout does not request names, phone numbers, addresses or payment details. It does not persist orders. No analytics or advertising trackers are included in this build.', 'चेकआउट की झलक नाम, फोन, पता या भुगतान विवरण नहीं मांगती। ऑर्डर सेव नहीं होते। इस संस्करण में एनालिटिक्स या विज्ञापन ट्रैकर नहीं हैं।'), t('A production privacy policy, retention rules and support contact must be published before live checkout is enabled. Hosting providers may independently process technical request information.', 'वास्तविक चेकआउट से पहले गोपनीयता नीति, जानकारी रखने के नियम और सहायता संपर्क प्रकाशित होंगे। होस्टिंग प्रदाता तकनीकी अनुरोध जानकारी संसाधित कर सकते हैं।')] : [t('DesertCow is preparing its first launch in Udaipur, Jodhpur and Jaipur. The site currently demonstrates our brand and planned product range.', 'DesertCow उदयपुर, जोधपुर और जयपुर में शुरुआत की तैयारी कर रहा है। यह साइट ब्रांड और प्रस्तावित उत्पाद की झलक है।'), t('Business identity, applicable registration/licence details, final packaging labels, reviewed supplier documents and lab reports, delivery coverage, taxes, refund terms and customer support will be finalized before orders open.', 'ऑर्डर शुरू होने से पहले व्यवसाय की पहचान, आवश्यक पंजीकरण/लाइसेंस, पैकेजिंग, दस्तावेज़, रिपोर्ट, डिलीवरी, कर, रिफंड नियम और सहायता संपर्क तय होंगे।'), t('Online payments, COD and WhatsApp ordering are planned. They are not operational in this preview. No dispatch date or shelf-life claim is promised here.', 'ऑनलाइन भुगतान, COD और WhatsApp ऑर्डर की योजना है। इस प्रिव्यू में ये चालू नहीं हैं। अभी प्रेषण समय या शेल्फ लाइफ का वादा नहीं है।')];
  $('#info-copy').replaceChildren(...paragraphs.map(text => { const p = document.createElement('p'); p.textContent = text; return p; })); $('#info-dialog').showModal();
}));
async function init() {
  try {
    const response = await fetch('/api/catalog'); if (!response.ok) throw new Error('Catalogue unavailable'); products = (await response.json()).products;
    try { const stored = JSON.parse(localStorage.getItem('desertcow-cart-v1') || '{}'); for (const p of products) if (Number.isInteger(stored?.[p.id]) && stored[p.id] > 0 && stored[p.id] <= 10) cart[p.id] = stored[p.id]; } catch {}
    renderProducts(); renderCart();
  } catch { $('#products').textContent = 'The collection could not load. Please refresh or try again shortly.'; $('#checkout-button').disabled = true; }
}
init();
