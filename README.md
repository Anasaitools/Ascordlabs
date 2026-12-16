# Ascord Labs website

Files: `index.html`, `style.css`, `script.js`, `assets/logo/ascord-logo.png` (official logo, unchanged), `assets/payment/official-qr.jpg` (official QR screenshot, unchanged).

## 1. EmailJS (required for inquiries to reach ascordlabs@gmail.com)
1. Create a free account at emailjs.com and add an Email Service connected to ascordlabs@gmail.com. Copy the **Service ID**.
2. Create a Template. Set "To email" to `ascordlabs@gmail.com` and Subject to `{{subject}}`. Body:
   Order ID {{order_id}}, Name {{customer_name}}, Mobile {{mobile}}, Email {{customer_email}}, Location {{location}}, Service {{service}}, Category {{category}}, Quantity {{quantity}}, Amount {{amount}}, Payment method {{payment_method}}, UTR {{utr}}, Requirements {{requirements}}, Submitted {{submitted_at}}.
   Copy the **Template ID**.
3. Copy your **Public Key** (Account page).
4. Paste the three values into `CONFIG` at the top of `script.js`. The public key is designed to be public; never add a private key or password.
5. In EmailJS, restrict allowed domains to your website domain and enable reCAPTCHA if you want stronger spam protection.
Until all three values are set, the form shows an error and does NOT claim success.

## 2. Payments
- UPI ID and payee are in `CONFIG`. The link format is `upi://pay?pa=...&pn=Ascord%20Labs&am=AMOUNT&cu=INR&tn=...` with the exact order total.
- Payments are never auto-verified. Check each UTR in your bank/UPI app before confirming an order.
- Personal UPI IDs may be limited for business collections; a payment gateway (Razorpay etc.) needs a backend and is not included.

## 3. Deploy
Static site: upload the folder to Netlify, Vercel, GitHub Pages or any hosting. HTTPS is required for clipboard copy. The dynamic QR and EmailJS load from CDNs, so test online.

## 4. Test checklist
Menu on mobile; search and filters; Order Now and Request Quote for each category; invalid inputs; paid order with UTR; custom-quote order (no payment); free service; Pay via UPI app on Android; Copy UPI ID/link; download QR; failed send (turn off internet) then retry; WhatsApp links; policies open.
