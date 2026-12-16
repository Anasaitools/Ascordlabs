/* ===== CONFIG – fill these in (see README.md). Public values only; never put secrets here. ===== */
const CONFIG = {
  EMAILJS_SERVICE_ID: "service_j1z67az",   // e.g. service_xxxxxxx
  EMAILJS_TEMPLATE_ID: "template_fpwvq7t",  // e.g. template_xxxxxxx
  EMAILJS_PUBLIC_KEY: "cv69P6_YrsT9M6FTu",   // EmailJS public key
  UPI_ID: "anasaitools-1@okicici",
  PAYEE: "Ascord Labs",
  WHATSAPP: "917239049795"
};

/* [name, price in INR, note]  price: number | null = custom quote | 0 = free */
const CATS = {
  "Digital Development": [["Business Website Development",4999],["Landing Page Development",1999],["E-commerce Website",9999],["Custom Web Application",7999],["Business Software Development",null],["CRM Development",4999],["Inventory Management System",2999],["Business Automation",1999]],
  "Creative & Branding": [["Logo Design",499],["Visiting Card Design",299],["Letterhead Design",299],["Business Brochure",499],["Product Catalogue",999],["Social Media Post",199],["Business Poster",199],["Complete Brand Identity",1999]],
  "Digital Marketing": [["Social Media Account Setup",499],["Social Media Management",2999,"/month"],["AI Advertisement Video (1 Minute)",99],["AI Advertisement Video (5 Minutes)",299],["Promotional Video",499],["Business Promotion Campaign",999],["Marketing Consultation",0]],
  "Tech Solutions": [["CCTV Installation Coordination",999,"onwards"],["CCTV AMC Coordination",null],["Biometric Attendance Setup",1499,"onwards"],["Access Control Solutions",null],["Computer & Laptop Setup",499],["Printer Setup",299],["Network & Wi-Fi Setup",499],["POS & Office Technology Solutions",null]],
  "Tech Support": [["Remote Technical Support",199],["Computer Troubleshooting",299],["Software Installation",199],["Data Backup Assistance",499],["Office IT Setup",999],["CCTV Troubleshooting Coordination",299],["Technology Consultation",0]],
  "Business & Industrial": [["Tally Prime Setup & Support",999],["Excel Business Management System",999],["Custom Excel Automation",1999],["Invoice & Quotation System",499],["Inventory Management Excel",999],["Business Digitalization Consultation",0],["Industrial Sourcing Assistance",null],["Business Documentation Assistance",499],["Accounting & ERP Support",null]]
};
const DESC = {"Digital Development":"Websites, apps and business software.","Creative & Branding":"Design for print and social media.","Digital Marketing":"Social media, video and promotion.","Tech Solutions":"Hardware and office technology setup.","Tech Support":"Remote and on-site help for your systems.","Business & Industrial":"Tally, Excel systems and business paperwork."};
const PRODUCTS = [
  {n:"Excel Business Management System",svc:"Excel Business Management System",cat:"Business & Industrial",d:"A ready Excel workbook to run daily business records.",f:["Sales and purchase records","Summary sheets","Easy to customise"]},
  {n:"Invoice & Quotation Generator",svc:"Invoice & Quotation System",cat:"Business & Industrial",d:"Create invoices and quotations from one workbook.",f:["Printable layouts","Auto totals","Reusable customer list"]},
  {n:"Inventory Management System",svc:"Inventory Management Excel",cat:"Business & Industrial",d:"Track stock in and out in Excel.",f:["Stock register","Low-stock view","Item master"]},
  {n:"Custom Excel Business Solutions",svc:"Custom Excel Automation",cat:"Business & Industrial",d:"An Excel solution built around how your business works.",f:["Built to your requirements","Automation of repeat tasks","Quoted after review"]}
];

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const inr = n => "₹" + Number(n).toLocaleString("en-IN");
const find = (c, n) => (CATS[c] || []).find(x => x[0] === n);
const priceTxt = s => s[1] === null ? "Custom Quote" : s[1] === 0 ? "FREE" : "From " + inr(s[1]) + (s[2] && s[2] !== "onwards" ? s[2] : "");
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---------- page chrome ---------- */
window.addEventListener("load", () => setTimeout(() => $("#loader").classList.add("off"), 400));
$("#yr").textContent = new Date().getFullYear();
$("#burger").onclick = () => { const o = $("#menu").classList.toggle("open"); $("#burger").setAttribute("aria-expanded", o); };
$$("#menu a").forEach(a => a.onclick = () => $("#menu").classList.remove("open"));
window.addEventListener("scroll", () => $("#toTop").classList.toggle("show", scrollY > 600), {passive:true});
$("#toTop").onclick = () => scrollTo({top:0});

/* ---------- services ---------- */
let filter = "All";
function renderChips() {
  $("#chips").innerHTML = ["All", ...Object.keys(CATS)].map(c => `<button class="chip ${c===filter?"on":""}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
  $$(".chip").forEach(b => b.onclick = () => { filter = b.dataset.c; renderChips(); renderServices(); });
}
function renderServices() {
  const q = $("#search").value.trim().toLowerCase();
  let h = "";
  for (const [cat, list] of Object.entries(CATS)) {
    if (filter !== "All" && filter !== cat) continue;
    for (const s of list) {
      if (q && !(s[0] + " " + cat).toLowerCase().includes(q)) continue;
      const custom = s[1] === null;
      h += `<article class="glass card"><small class="muted">${esc(cat)}</small><h3>${esc(s[0])}</h3><p class="muted">${esc(DESC[cat])}</p><div class="price">${priceTxt(s)}</div>
        <details><summary>Details</summary><p class="muted">Indicative price. Final cost depends on requirements, complexity, hardware and delivery scope.</p></details>
        <div class="btns"><button class="btn primary" data-o="${esc(cat)}|${esc(s[0])}">${custom?"Request Quote":"Order Now"}</button>${custom?"":`<button class="btn" data-o="${esc(cat)}|${esc(s[0])}" data-q>Request Quote</button>`}</div></article>`;
    }
  }
  $("#svcGrid").innerHTML = h || `<p class="muted">No services match your search. Try a different word or clear the filter.</p>`;
  $$("#svcGrid [data-o]").forEach(b => b.onclick = () => startOrder(...b.dataset.o.split("|")));
}
$("#search").oninput = renderServices;

function renderProducts() {
  $("#prodGrid").innerHTML = PRODUCTS.map((p, i) => {
    const s = find(p.cat, p.svc);
    return `<article class="glass card"><div style="height:110px;border-radius:10px;background:repeating-linear-gradient(#142050 0 18px,#0d1636 18px 20px),#0d1636;border:1px solid var(--line)" role="img" aria-label="Illustrative mockup"></div>
      <h3>${esc(p.n)}</h3><p class="muted">${esc(p.d)}</p><ul class="muted">${p.f.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
      <div class="price">${priceTxt(s)}</div>
      <div class="btns"><button class="btn primary" data-p="${i}">Purchase</button><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent("Hello Ascord Labs, I have a question about: "+p.n)}">Product Inquiry</a></div></article>`;
  }).join("");
  $$("[data-p]").forEach(b => b.onclick = () => { const p = PRODUCTS[b.dataset.p]; startOrder(p.cat, p.svc); });
}

/* ---------- order wizard ---------- */
let step = 1, orderId = newId(), submitting = false;
function newId() { const d = new Date(); return "ASC-" + d.getFullYear().toString().slice(2) + String(d.getMonth()+1).padStart(2,"0") + String(d.getDate()).padStart(2,"0") + "-" + Math.random().toString(36).slice(2,7).toUpperCase(); }
$("#fCat").innerHTML = Object.keys(CATS).map(c => `<option>${esc(c)}</option>`).join("");
function fillSvc() { $("#fSvc").innerHTML = CATS[$("#fCat").value].map(s => `<option>${esc(s[0])}</option>`).join(""); upd(); }
function cur() { return find($("#fCat").value, $("#fSvc").value); }
function qty() { return Math.min(100, Math.max(1, parseInt($("#fQty").value) || 1)); }
function total() { const s = cur(); return s && s[1] ? Math.round(s[1] * qty() * 100) / 100 : 0; }
function upd() {
  const s = cur(); if (!s) return;
  $("#priceNote").textContent = s[1] === null ? "Custom quote: no payment needed to send your request." : s[1] === 0 ? "Free service: no payment needed." : `Starting price ${inr(s[1])} × ${qty()} = ${inr(total())} (final price confirmed after review).`;
}
$("#fCat").onchange = fillSvc; $("#fSvc").onchange = upd; $("#fQty").oninput = upd;
function startOrder(cat, svc) { $("#done").hidden = true; $("#fCat").value = cat; fillSvc(); $("#fSvc").value = svc; upd(); go(1); location.hash = "#order"; }
$$("[data-consult]").forEach(a => a.onclick = () => startOrder("Digital Marketing", "Marketing Consultation"));

function go(n) {
  step = n; $("#msg").hidden = true;
  $$(".step").forEach(e => e.hidden = +e.dataset.s !== n);
  $("#stepBar").innerHTML = [1,2,3].map(i => `<span class="${i<=n?"on":""}"></span>`).join("");
  $("#back").style.visibility = n === 1 ? "hidden" : "visible";
  $("#next").textContent = n === 3 ? (total() > 0 ? "Submit order & payment reference" : "Send request") : "Next";
  if (n === 3) renderSummary();
}
function say(t, ok) { const m = $("#msg"); m.textContent = t; m.className = "msg" + (ok ? " ok" : ""); m.hidden = false; }
function validate2() {
  if ($("#fName").value.trim().length < 2) return "Enter your full name.";
  if (!/^[6-9]\d{9}$/.test($("#fPhone").value.trim())) return "Enter a valid 10-digit Indian mobile number.";
  const e = $("#fEmail").value.trim(); if (e && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return "Enter a valid email address or leave it empty.";
  if ($("#fLoc").value.trim().length < 2) return "Enter your city and state.";
  if ($("#fReq").value.trim().length < 10) return "Describe your project in at least 10 characters.";
  return "";
}
const upiLink = () => `upi://pay?pa=${CONFIG.UPI_ID}&pn=${encodeURIComponent(CONFIG.PAYEE)}&am=${total().toFixed(2)}&cu=INR&tn=${encodeURIComponent("ASCORD LABS ORDER " + orderId)}`;
function renderSummary() {
  const s = cur(), amt = total(), pay = amt > 0;
  $("#summary").innerHTML = `<p>Order ID: <b>${orderId}</b></p><p>${esc($("#fCat").value)} → <b>${esc(s[0])}</b></p><p>Quantity: ${qty()}</p>
    <p>${pay ? `Total: <b class="total">${inr(amt)}</b>` : s[1] === 0 ? "Total: <b>FREE</b>" : "Total: <b>Custom quote</b> (we will reply with a price)"}</p>`;
  $("#payChoice").hidden = !pay;
  if (!pay) return;
  $("#payApp").href = upiLink();
  const q = $("#qrDyn"); q.innerHTML = "";
  if (window.QRCode) new QRCode(q, {text: upiLink(), width: 184, height: 184, correctLevel: QRCode.CorrectLevel.M});
  else q.innerHTML = '<small style="color:#000">Dynamic QR unavailable offline. Use the official QR or UPI button.</small>';
  $("#fPaid").value = amt.toFixed(2);
}
$("#next").onclick = () => {
  if (step === 1) { if (!cur()) return say("Select a service."); return go(2); }
  if (step === 2) { const e = validate2(); return e ? say(e) : go(3); }
  submit();
};
$("#back").onclick = () => go(step - 1);
const copy = (t, label) => navigator.clipboard.writeText(t).then(() => say(label + " copied.", true), () => say("Copy failed. Please copy it manually: " + t));
$("#cpUpi").onclick = () => copy(CONFIG.UPI_ID, "UPI ID");
$("#cpLink").onclick = () => copy(upiLink(), "Payment link");
$("#dlQr").onclick = () => { const el = $("#qrDyn canvas") || $("#qrDyn img"); if (!el) return say("QR not ready."); const a = document.createElement("a"); a.download = orderId + "-upi-qr.png"; a.href = el.toDataURL ? el.toDataURL("image/png") : el.src; a.click(); };

function waLink(status) {
  const t = `Hello Ascord Labs,\nOrder ID: ${orderId}\nService: ${cur()[0]}\nName: ${$("#fName").value.trim()}\nRequirements: ${$("#fReq").value.trim()}\nPayment status: ${status}`;
  return `https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(t)}`;
}
async function submit() {
  if (submitting) return;
  const amt = total(), pay = amt > 0;
  if ($("#fHp").value) return;                                  // honeypot: bots only
  const last = +sessionStorage.getItem("asc_last") || 0;
  if (Date.now() - last < 30000) return say("Please wait 30 seconds before sending another request.");
  let utr = "", paidAmt = "", payDate = "";
  if (pay) {
    utr = $("#fUtr").value.trim(); paidAmt = parseFloat($("#fPaid").value); payDate = $("#fPayDate").value;
    if (!/^[A-Za-z0-9]{6,30}$/.test(utr)) return say("Enter the UTR / transaction reference (6–30 letters or digits) from your UPI app.");
    if (!(paidAmt > 0)) return say("Payment amount must be greater than zero.");
    if (!payDate) return say("Select the payment date.");
  }
  if (!CONFIG.EMAILJS_SERVICE_ID || !CONFIG.EMAILJS_TEMPLATE_ID || !CONFIG.EMAILJS_PUBLIC_KEY || !window.emailjs)
    return say("Email delivery is not configured yet, so your request was NOT sent. Please use the WhatsApp button to contact us.");
  submitting = true; $("#next").disabled = true; $("#next").textContent = "Sending…";
  const s = cur();
  const params = {
    subject: "New Inquiry / Order – Ascord Labs", order_id: orderId, customer_name: $("#fName").value.trim(), mobile: $("#fPhone").value.trim(),
    customer_email: $("#fEmail").value.trim() || "Not provided", location: $("#fLoc").value.trim(), service: s[0], category: $("#fCat").value, quantity: qty(),
    amount: pay ? inr(amt) : (s[1] === 0 ? "FREE" : "Custom quote"), payment_method: pay ? $("#fMethod").value : "N/A",
    utr: pay ? utr + " (paid ₹" + paidAmt + " on " + payDate + ") – VERIFICATION PENDING" : "N/A", requirements: $("#fReq").value.trim(),
    submitted_at: new Date().toLocaleString("en-IN", {timeZone: "Asia/Kolkata"}) + " IST"
  };
  try {
    await emailjs.send(CONFIG.EMAILJS_SERVICE_ID, CONFIG.EMAILJS_TEMPLATE_ID, params, {publicKey: CONFIG.EMAILJS_PUBLIC_KEY});
    sessionStorage.setItem("asc_last", Date.now());
    const status = pay ? "Payment Verification Pending" : "No payment required";
    $(".wiz").hidden = true; const d = $("#done"); d.hidden = false;
    d.innerHTML = `<h3>Request received</h3><p>Order ID: <b>${orderId}</b></p><p>${pay ? "Payment status: <b>Verification Pending</b>. We confirm payments manually." : "We will contact you on " + esc(params.mobile) + "."}</p><p class="muted">Save your Order ID as your tracking reference.</p>
      <div class="btns"><a class="btn wa" target="_blank" rel="noopener" href="${waLink(status)}">Message us on WhatsApp</a><button class="btn" id="again">New request</button></div>`;
    $("#again").onclick = () => { orderId = newId(); $(".wiz").hidden = false; d.hidden = true; ["fName","fPhone","fEmail","fLoc","fReq","fUtr"].forEach(i => $("#"+i).value = ""); go(1); };
  } catch (err) {
    console.error(err);
    say("Your request could not be sent. Check your internet connection and press the button again to retry, or contact us on WhatsApp.");
    $("#next").textContent = "Retry sending";
  } finally { submitting = false; $("#next").disabled = false; }
}

/* ---------- policies ---------- */
const POL = {
  privacy: ["Privacy Policy", "Ascord Labs collects the details you enter in forms (name, mobile, email, location, requirements and payment reference) only to respond to your inquiry or order. They are emailed to Ascord Labs and are not sold or published. Contact ascordlabs@gmail.com to request correction or deletion."],
  terms: ["Terms & Conditions", "Prices shown are indicative starting prices in INR. Final price and scope are confirmed with you before work begins. A payment reference is not a confirmed payment until Ascord Labs verifies it. Hardware and on-site services depend on location and availability."],
  refund: ["Refund & Cancellation", "Contact Ascord Labs as early as possible to cancel. Refund eligibility depends on whether work has started and on the scope delivered, and is decided case by case. Verified payments for work not yet started can be reviewed for refund."]
};
$$("[data-pol]").forEach(a => a.onclick = e => { e.preventDefault(); const p = POL[a.dataset.pol]; $("#polBody").innerHTML = `<h3>${p[0]}</h3><p>${esc(p[1])}</p><p class="muted">Template wording: review with a legal adviser before relying on it.</p>`; $("#pol").showModal(); });

renderChips(); renderServices(); renderProducts(); fillSvc(); go(1);
