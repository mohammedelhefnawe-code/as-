# AS — ARTIST BRAND · علي شرف
موقع تجارة إلكترونية فاخر للفن، مبني بـ HTML5 و CSS3 وجافاسكريبت نقية، بالكامل بالعربية (من اليمين لليسار). لا يحتاج Node.js ولا npm ولا أي مكتبات.

## 1) تشغيل الموقع
1. فك الضغط وافتح المجلد في Visual Studio Code.
2. افتح `index.html` في Google Chrome (نقرتان، أو كليك يمين ← Open with ← Chrome).
   اختياري: إضافة "Live Server" ثم Go Live.

كل المسارات نسبية فيعمل الموقع من أي مكان. الخطوط (Amiri، Tajawal) تُحمَّل من Google Fonts عند الاتصال بالإنترنت، ويوجد بديل أنيق من خطوط النظام بدون إنترنت.

## 2) إضافة صور الأعمال
ضع الصور في `assets/images/products/` (مثل `artwork-06.jpg`). يفضّل JPG أو WebP بعرض نحو 1600 بكسل وحجم أقل من 500 كيلوبايت.

## 3) إضافة بيانات الأعمال وتعديل الأسعار
افتح `assets/js/products.js`. الأعمال الخمسة الحالية موجودة بأسمائها وأوصافها. لتعديل السعر غيّر قيمة `price` (بالجنيه المصري). القيمة `0` تعرض "السعر عند الطلب".

```js
{
  id: 6,                       // رقم فريد
  name: "اسم العمل",
  category: "نحت بارز زهري",   // يظهر كفلتر في صفحة المجموعة
  price: 1200,                 // بالجنيه المصري
  oldPrice: null,              // أو سعر أعلى ليظهر مشطوباً
  image: "assets/images/products/artwork-06.jpg",
  description: "وصف العمل",
  dimensions: "60 × 80 سم",    // اختياري
  available: true,             // false تعرض "تم البيع"
  featured: true,              // يظهر في الصفحة الرئيسية
  date: "2026-01-31"           // اختياري، للترتيب بالأحدث
}
```
السطر "رسم وتصميم علي شرف" يظهر تحت كل عمل، ويمكن تغييره أو حذفه من `config.js` (`artistCredit`)، أو تخصيصه لعمل بعينه بإضافة `credit: "..."` داخل العمل.

## 4) تغيير رقم واتساب
افتح `assets/js/config.js` واكتب `whatsappNumber` بالصيغة الدولية أرقاماً فقط، مثل `"201001234567"` (كود الدولة + الرقم بدون الصفر الأول).
قبل كتابة رقم صحيح يكون الطلب معطلاً ويظهر للزائر "الطلب سيُفتح قريباً". رسالة الطلب بالعربية وتتضمن بيانات العميل والأعمال والكميات والأسعار والإجمالي والملاحظات، ويكفي العميل الضغط على إرسال.
ملاحظة: الموقع لا يستطيع معرفة هل ضغط العميل إرسال فعلاً، لذلك لا تُفرَّغ الحقيبة تلقائياً.

## 5) تحديث بيانات التواصل
في `config.js` اكتب `phone` و`email` و`address` و`businessHours` وروابط `social`. القيم الفارغة لا تظهر. تظهر تلقائياً في صفحة التواصل والفوتر.

## 6) النشر
أي استضافة ملفات ثابتة تعمل. ارفع المجلد كما هو:
- **Netlify**: اسحب المجلد إلى app.netlify.com/drop.
- **GitHub Pages**: ارفعه إلى مستودع ثم Settings ← Pages.
- **Cloudflare Pages / Vercel / أي استضافة cPanel**: ارفع الملفات في الجذر.
صفحة 404 هي `404.html`.

## هيكل المشروع
```
index.html  shop.html  product.html  cart.html  about.html  contact.html  404.html
assets/css   style.css · components.css · animations.css · responsive.css · rtl.css
assets/js    config.js · products.js · tracking.js · layout.js · cart.js · animations.js · checkout.js · app.js
assets/images/products   صور الأعمال
assets/images/branding   monogram.svg, logo-horizontal.svg, logo-mobile.svg, logo-footer.svg
assets/images/icons      favicon.svg
```
`rtl.css` مسؤول عن الاتجاه العربي والخطوط. شعار AS ARTIST BRAND يبقى بالأحرف اللاتينية كهوية رسمية للعلامة.

## التتبع (مجهول ومحلي فقط)
`assets/js/tracking.js` يسجل مشاهدات الصفحات والأعمال والبحث والتصنيفات والإضافة والحذف من الحقيبة وبدء الطلب والضغط على واتساب، داخل متصفح الزائر فقط (localStorage بالمفتاح `as_events`). لا يجمع بيانات شخصية ولا يرسل شيئاً لأي خادم، فهو ليس تحليلات عن بُعد. لربط مزوّد لاحقاً: `AS_TRACK.setProvider(function (name, data) { /* ... */ })`.

## حدود معروفة
- بدون خادم، تُنجز الطلبات عبر واتساب والحقيبة محفوظة في متصفح الزائر فقط.
- صفحة العمل واحدة `product.html?id=…` لكل الأعمال.

© 2026 AS — ARTIST BRAND. جميع الحقوق محفوظة.
