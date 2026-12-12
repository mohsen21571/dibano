/* =====================================================================
   site.js — تنظیماتِ کلیِ دیبانو
   ⚠️ موارد «TODO مالک» نمونه‌اند و باید با اطلاعاتِ واقعی جایگزین شوند.
   ===================================================================== */
window.SITE = {
  brand: {
    name: "دیبانو",
    nameEn: "DIBANO · AI VISUAL STUDIO",
    tagline: "استودیوی تصویر و فرهنگ، با همراهیِ هوش مصنوعی",
    description:
      "دیبانو، برآمده از نما نگاره دیبا، ایده‌های تصویری و فرهنگی را با کمکِ هوش مصنوعی و زیرِ نظرِ هنرمندان به اثر تبدیل می‌کند.",
    logo: "", // TODO مالک: نشانیِ فایلِ لوگو، مثلاً "assets/img/logo.svg"
  },

  nav: [
    { id: "home", label: "خانه", href: "index.html" },
    { id: "services", label: "خدمات", href: "services.html" },
    { id: "portfolio", label: "نمونه‌کارها", href: "portfolio.html" },
    { id: "academy", label: "آکادمی", href: "academy.html" },
    { id: "news", label: "تازه‌ها", href: "news.html" },
    { id: "about", label: "درباره ما", href: "about.html" },
    { id: "contact", label: "تماس", href: "contact.html" },
  ],

  cta: { label: "شروعِ پروژه", href: "contact.html#brief" },

  // متنِ هیروی صفحهٔ اصلی
  hero: {
    eyebrow: "استودیوی تصویر با هوش مصنوعی",
    title: "ایده از شما،<br>ساخت با ما و هوش مصنوعی",
    lead: "از فیلم‌نامه و استوری‌بورد تا ویدیو، انیمیشن، صدا و بازسازیِ آرشیو؛ سریع‌تر، با کیفیتِ هنری و همیشه با نظارتِ انسان.",
    promptPlaceholder: "مثلاً: یک تیزرِ ۳۰ ثانیه‌ای برای جشنوارهٔ فیلمِ کوتاه…",
    chips: ["ویدیو با هوش مصنوعی", "انیمیشن", "دوبله و صدا", "پوستر و هویت بصری", "بازسازیِ آرشیو"],
  },

  // خانوادهٔ دیبا (لوگوهای دایره‌ای). href خالی = بدونِ لینک.
  family: [
    { name: "نما نگاره دیبا", note: "تولید فیلم و محتوای رسانه‌ای", href: "https://mohsen21571.github.io/nama-diba/", colors: ["#3b0d18", "#c23b4e"] }, // TODO مالک: نشانیِ سایتِ دیبا
    { name: "دیبانو", note: "استودیوی تصویر با هوش مصنوعی", href: "index.html", colors: ["#3b2bb0", "#14c8d9"] },
  ],

  social: [
    { name: "اینستاگرام", icon: "instagram", href: "" },
    { name: "تلگرام", icon: "telegram", href: "" },
    { name: "یوتیوب", icon: "youtube", href: "" },
    { name: "آپارات", icon: "aparat", href: "" },
  ],

  // TODO مالک: اطلاعاتِ تماسِ واقعی
  contact: {
    address: "تهران، خیابان نمونه، پلاک ۰ (نمونه)",
    phones: ["021-00000000"],
    email: "hello@example.com",
    hours: "شنبه تا چهارشنبه، ۹ تا ۱۷",
    mapLink: "",
    formEndpoint: "", // خالی = فرم چیزی نمی‌فرستد و صادقانه اعلام می‌کند
  },

  copyright: "تمامی حقوقِ این وب‌سایت متعلق به دیبانو است.",
};
