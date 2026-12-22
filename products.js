/* AS — ARTIST BRAND · قائمة الأعمال الفنية
   أضف كائناً واحداً لكل عمل. الحقول: id (رقم فريد)، name، category، price (رقم بالجنيه المصري)،
   oldPrice (رقم أو null)، image، description، dimensions ("60 × 80 سم" اختياري)،
   available (true/false)، featured (true/false)، date ("2026-01-31" اختياري للترتيب بالأحدث).
   price: 0 يعرض "السعر عند الطلب" إلى أن تكتب السعر الحقيقي. */
window.AS_PRODUCTS = [
  {
    id: 1,
    name: "الزهرة البيضاء",
    category: "لوحة زهور",
    price: 0,
    oldPrice: null,
    image: "assets/images/products/artwork-01.jpg",
    description: "ضربات فرشاة كثيفة ومنحوتة تُبرز زهوراً بيضاء بلمسات ذهبية على خلفية رمادية مزرقة هادئة.",
    dimensions: "",
    available: true,
    featured: true
  },
  {
    id: 2,
    name: "الأوراق الخضراء",
    category: "نحت بارز نباتي",
    price: 0,
    oldPrice: null,
    image: "assets/images/products/artwork-02.jpg",
    description: "لوحتان بنقش بارز لأوراق خضراء مريمية ترتفع من سطح كريمي دافئ.",
    dimensions: "",
    available: true,
    featured: true
  },
  {
    id: 3,
    name: "الورود الذهبية",
    category: "نحت بارز زهري",
    price: 0,
    oldPrice: null,
    image: "assets/images/products/artwork-03.jpg",
    description: "ورود منحوتة بدرجات الوردي والليلكي والذهبي على خلفية ذهبية مشعّة داخل إطار ذهبي متشقق.",
    dimensions: "",
    available: true,
    featured: true
  },
  {
    id: 4,
    name: "الزنبقة الذهبية",
    category: "نحت بارز زهري",
    price: 0,
    oldPrice: null,
    image: "assets/images/products/artwork-04.jpg",
    description: "زنبقة ذهبية منحوتة مع زهور ليلكية صغيرة على خلفية عاجية ملمّسة، داخل إطار أبيض وذهبي متشقق.",
    dimensions: "",
    available: true,
    featured: true
  },
  {
    id: 5,
    name: "الورود العتيقة",
    category: "نحت بارز زهري",
    price: 0,
    oldPrice: null,
    image: "assets/images/products/artwork-05.jpg",
    description: "ورود برونزية وعاجية منحوتة بارزاً على خلفية بيضاء ملمّسة رأسياً، داخل إطار كريمي وذهبي متشقق.",
    dimensions: "",
    available: true,
    featured: true
  }
];
