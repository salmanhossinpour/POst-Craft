# 🚀 پست‌کرفت | PostCraft

<div align="center">

![PostCraft Banner](https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop)

**سامانه جامع و هوشمند طراحی و ساخت پست‌های اسلایدی، کروسل (Carousel) و تصاویر شبکه‌های اجتماعی (اینستاگرام، لینکدین و توییتر)**

[![React](https://img.shields.io/badge/React-19.0-61dafb?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.1-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-4.21-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Gemini AI](https://img.shields.io/badge/Google_Gemini-2.5_Flash-8e75ff?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
[![Database](https://img.shields.io/badge/NeDB-Embedded_NoSQL-00ed64?style=for-the-badge&logo=databricks&logoColor=white)](https://github.com/louischatriot/nedb)
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/940f8136-6b43-4427-9c86-23f64eff5fa3" />


[ویژگی‌های کلیدی](#-ویژگی‌های-کلیدی) •
[پیش‌نمایش](#-پیش‌نمایش-و-دمو) •
[نصب و راه‌اندازی](#-نصب-و-راه‌اندازی) •
[معماری و تکنولوژی‌ها](#-معماری-فنی) •
[خروجی‌ها](#-فرمت‌های-خروجی) •
[مشارکت](#-مشارکت)

</div>

---

## ✨ معرفی پروژه

**پست‌کرفت (PostCraft)** یک پلتفرم وب مدرن، فول‌استک و سبک برای تولید محتوای گرافیکی و اسلایدی است. این ابزار به کاربران و تولیدکنندگان محتوا اجازه می‌دهد تا پست‌های اسلایدی تعاملی و متنی-تصویری را با بالاترین کیفیت، فونت‌های فارسی استاندارد و با کمک هوش مصنوعی Gemini طراحی کرده و به صورت فایل‌های تصویری، پکیج ZIP یا سند PDF اسلایدی لینکدین دانلود نمایند.

---

## 🌟 ویژگی‌های کلیدی

### 🤖 ۱. تولید هوشمند محتوا با هوش مصنوعی (Gemini AI)
- تولید سناریو، تیترها و محتوای اسلایدی بر اساس ایده، موضوع یا مقاله ورودی
- بهینه‌سازی لحن محتوا (آموزشی، داستانی، خبری، جذاب و متقاعدکننده)
- ساختاربندی خودکار اسلایدها (اسلاید کاور، اسلایدهای بدنه و اسلاید دعوت به اقدام / CTA)

### 🎨 ۲. موتور طراحی پیشرفته و قالب‌های آماده
- **انواع نسبت ابعاد تصویر**:
  - مربعی ۱:۱ (Instagram Post / LinkedIn)
  - پرتره ۴:۵ (Instagram Portrait Standard)
  - عمودی ۹:۱۶ (Instagram Story / Reels / TikTok)
  - افقی ۱۶:۹ (Twitter / LinkedIn Landscape)
- **پشتیبانی کامل از فونت‌های استاندارد فارسی و انگلیسی**:
  - فونت‌های فارسی: وزیرمتن (Vazirmatn)، لاله‌زار (Lalezar)، روبیک (Rubik)، چنگا (Changa)، امیری (Amiri)، مرکز متن (Markazi Text)
  - فونت‌های بین‌المللی: Outfit, Plus Jakarta Sans, Playfair Display, Montserrat, Space Grotesk, Cinzel
- **پالت‌های رنگی جذاب و ترند** با پشتیبانی از گرادینت‌های مدرن، تم تاریک و روشن
- **تنظیمات دقیق و اختصاصی کادر و حاشیه (Border)**: حالت‌های Solid، Dashed و Neon Glow با ضخامت دلخواه

### 📱 ۳. کنترل هوشمند نشانگرها
- شماره‌گذاری و شمارنده اسلایدها (مثلاً `۱ از ۷`)
- نشانگر تعاملی **«ورق بزنید»** با قابلیت شخصی‌سازی متن و جهت آیکون
- کیت اختصاصی برند (Brand Kit) شامل درج نام کاربری، آواتار و لینک وب‌سایت در هدر/فوتر

### 💾 ۴. ذخیره‌سازی ابری و دیتابیس NeDB
- ذخیره‌سازی بی‌درنگ و دائم پروژه‌ها روی دیتابیس توکار و چابک **NeDB**
- مدیریت پیش‌نویس‌ها، بازیابی آسان، ویرایش و حذف پروژه‌های قبلی

### 🖨️ ۵. موتور رندر و خروجی با کیفیت فوق‌العاده بالا (Pixel-Perfect)
- جاسازی مستقیم کدهای فونت در قالب **Base64 Data URI** برای جلوگیری از به هم ریختگی در رندرینگ SVG
- پشتیبانی از خروجی‌های:
  - تصاویر تکی **PNG** / **JPEG** با رزولوشن بالا
  - بسته کامل تصاویر به صورت فایل فشرده **ZIP**
  - فایل **PDF استاندارد کروسل لینکدین** با صفحه‌بندی متناسب و دقیق

---

## 🛠️ معماری فنی

```
postcraft/
├── src/
│   ├── components/            # کامپوننت‌های رابط کاربری
│   │   ├── SlideCanvas.tsx    # موتور اصلی ترسیم و رندر اسلایدها
│   │   ├── SlideEditor.tsx    # پنل ویرایش محتوا و متون اسلاید فعال
│   │   ├── DesignSettingsPanel.tsx # پنل تنظیمات بصری، کادر و تم
│   │   ├── ExportModal.tsx    # مودال مدیریت و تولید خروجی‌ها
│   │   ├── BrandKitModal.tsx  # تنظیمات برندسازی و پروفایل
│   │   ├── TemplatesDrawer.tsx# گالری قالب‌های آماده
│   │   └── MobileBottomNav.tsx# نوار دسترسی سریع نسخه موبایل
│   ├── utils/
│   │   └── export.ts          # الگوریتم‌های رندرینگ تصویر، Base64 Font Embed و PDF
│   ├── data/                  # قالب‌ها و پالت‌های پیش‌فرض
│   ├── types.ts               # تعاریف و تایپ‌های TypeScript
│   └── App.tsx                # کامپوننت ریشه و مدیریت استیت
├── server.ts                  # سرور Express + NeDB Database + Gemini API Gateway
├── metadata.json              # مشخصات و دسترسی‌های سامانه
└── package.json
```

---

## 🚀 نصب و راه‌اندازی

### پیش‌نیازها
- نسخه [Node.js](https://nodejs.org/) ۱۸ یا بالاتر
- کلید دسترسی گوگل جمینای `GEMINI_API_KEY` (اختیاری برای هوش مصنوعی)

### مراحل گام‌به‌گام

۱. **کلون کردن مخزن:**
```bash
git clone https://github.com/your-username/postcraft.git
cd postcraft
```

۲. **نصب وابستگی‌ها:**
```bash
npm install
```

۳. **تنظیم متغیرهای محیطی:**
فایل `.env` را ایجاد کرده یا از `.env.example` کپی بگیرید:
```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000
```

۴. **اجرای پروژه در محیط توسعه:**
```bash
npm run dev
```
اکنون برنامه روی `http://localhost:3000` آماده استفاده است.

۵. **بیلد پروژه برای محیط پروداکشن:**
```bash
npm run build
npm start
```

---

## 📦 فرمت‌های خروجی

| فرمت | کاربرد | ویژگی |
| :--- | :--- | :--- |
| **PNG / JPEG** | پست اینستاگرام، توییتر، تریدز | رزولوشن ۲X شفاف با حفظ کیفیت فونت‌ها |
| **ZIP Package** | دانلود دسته‌ای تمام اسلایدها | سازمان‌دهی نام‌گذاری عددی فایل‌ها (`slide-01.png`, ...) |
| **LinkedIn PDF** | کروسل اسلایدی در لینکدین | برداری، چندصفحه‌ای با ابعاد دقیق ۱:۱ یا ۴:۵ |

---

## 📱 رابط کاربری ریسپانسیو و موبایل
- طراحی شده با رویکرد Mobile-First
- مجهز به نوار ناوبری پایین صفحه (**Mobile Bottom Bar**) جهت دسترسی سریع به پنل‌ها در صفحات لمسی گوشی و تبلت

---

## 🤝 مشارکت (Contributing)

مشارکت‌ها همیشه با آغوش باز پذیرفته می‌شوند! اگر ایده، ویژگی جدید یا رفع باگی دارید:
1. مخزن را فورک (Fork) کنید.
2. یک برنچ جدید برای ویژگی خود بسازید (`git checkout -b feature/NewFeature`).
3. تغییرات خود را کامیت کنید (`git commit -m 'Add some NewFeature'`).
4. به برنچ پوش کنید (`git push origin feature/NewFeature`).
5. یک **Pull Request** ارسال کنید.

---

## 📄 لایسنس

این پروژه تحت مجوز [MIT](LICENSE) منتشر شده است.
