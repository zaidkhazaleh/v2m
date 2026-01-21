# 🎨 دليل التخصيص

دليل شامل لتخصيص الموقع حسب احتياجاتك.

## 🎯 تغيير المعلومات الأساسية

### تغيير الاسم والوصف
في `index.html`:

```html
<title>Zaid Khaza'leh | Tech Portfolio</title>
<meta name="description" content="Zaid Khaza'leh - موقع شخصي بتصميم تقني مستقبلي">
```

### تغيير الصورة الشخصية
في `index.html`:

```html
<img src="https://your-image-url.com/image.jpg" 
     alt="Your Name" 
     class="profile-image"
     loading="lazy">
```

### تغيير النص الترحيبي
في `index.html`:

```html
<h1 class="main-title">
    <span class="title-text">Your Name</span>
    <span class="title-glow"></span>
</h1>
<p class="subtitle">Your bio or description here</p>
```

## 🎨 تخصيص الألوان

### الألوان الأساسية
في `styles.css`:

```css
:root {
    /* Colors */
    --primary-color: #00d9ff;      /* اللون الأساسي */
    --secondary-color: #ff006e;    /* اللون الثانوي */
    --accent-color: #8338ec;       /* اللون الثالث */
    --dark-bg: #0a0e27;            /* لون الخلفية */
    --dark-secondary: #16213e;     /* لون ثانوي للخلفية */
    --dark-tertiary: #1f3a5f;      /* لون ثالث للخلفية */
    --light-text: #e0e0e0;         /* لون النص */
    --text-muted: #a0a0a0;         /* لون النص الخافت */
    --neon-cyan: #00d9ff;          /* النيون الأزرق */
    --neon-pink: #ff006e;          /* النيون الوردي */
    --neon-purple: #8338ec;        /* النيون البنفسجي */
    --neon-green: #06ffa5;         /* النيون الأخضر */
}
```

### مثال: تغيير المخطط اللوني إلى أحمر وأزرق
```css
:root {
    --primary-color: #ff0000;      /* أحمر */
    --secondary-color: #0066ff;    /* أزرق */
    --accent-color: #ffaa00;       /* برتقالي */
    --neon-cyan: #0066ff;          /* أزرق نيون */
    --neon-pink: #ff0000;          /* أحمر نيون */
    --neon-purple: #ff00ff;        /* بنفسجي نيون */
    --neon-green: #00ff00;         /* أخضر نيون */
}
```

## 🔤 تخصيص الخطوط

### تغيير الخط الرئيسي
في `index.html`:

```html
<!-- أضف الخط الجديد من Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=YOUR_FONT:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

في `styles.css`:

```css
body {
    font-family: 'YOUR_FONT', sans-serif;
}
```

### خطوط موصى بها
- **Poppins**: حديثة وسهلة القراءة (الحالية)
- **Inter**: احترافية وحديثة
- **Roboto**: موثوقة وسهلة
- **Montserrat**: جريئة وحديثة
- **Playfair Display**: أنيقة وفاخرة

## 🔗 إضافة روابط جديدة

### إضافة رابط جديد
في `index.html`، أضف داخل `<div class="links-container">`:

```html
<a href="https://your-link.com" target="_blank" rel="noopener noreferrer" class="link-card" data-link="unique-name">
    <div class="link-card-bg"></div>
    <div class="link-card-border"></div>
    <div class="link-icon">
        <i class="fas fa-icon-name"></i>  <!-- اختر أيقونة من Font Awesome -->
    </div>
    <div class="link-content">
        <h3>Link Title</h3>
        <p>Link Description</p>
    </div>
    <div class="link-arrow">
        <i class="fas fa-arrow-left"></i>
    </div>
</a>
```

### أيقونات Font Awesome الشهيرة
```html
<!-- وسائل التواصل -->
<i class="fab fa-instagram"></i>      <!-- Instagram -->
<i class="fab fa-facebook"></i>       <!-- Facebook -->
<i class="fab fa-twitter"></i>        <!-- Twitter -->
<i class="fab fa-linkedin"></i>       <!-- LinkedIn -->
<i class="fab fa-github"></i>         <!-- GitHub -->
<i class="fab fa-youtube"></i>        <!-- YouTube -->
<i class="fab fa-tiktok"></i>         <!-- TikTok -->
<i class="fab fa-discord"></i>        <!-- Discord -->

<!-- عام -->
<i class="fas fa-globe"></i>          <!-- Website -->
<i class="fas fa-envelope"></i>       <!-- Email -->
<i class="fas fa-phone"></i>          <!-- Phone -->
<i class="fas fa-briefcase"></i>      <!-- Portfolio -->
<i class="fas fa-code"></i>           <!-- Code -->
<i class="fas fa-download"></i>       <!-- Download -->
```

## 🎬 تخصيص الحركات

### تغيير سرعة الحركات
في `styles.css`:

```css
:root {
    --transition-fast: 0.2s ease;      /* سريع جداً */
    --transition-normal: 0.3s ease;    /* عادي */
    --transition-slow: 0.5s ease;      /* بطيء */
}
```

### تعطيل حركات معينة
في `styles.css`:

```css
/* تعطيل حركة الخلفية */
.grid-background {
    animation: none !important;
}

/* تعطيل حركة النجوم */
.stars {
    animation: none !important;
}

/* تعطيل حركة الكرات */
.gradient-orb {
    animation: none !important;
}
```

### إضافة حركات جديدة
في `animations.css`:

```css
@keyframes myCustomAnimation {
    0% {
        opacity: 0;
        transform: translateY(-20px);
    }
    100% {
        opacity: 1;
        transform: translateY(0);
    }
}

/* استخدم الحركة */
.my-element {
    animation: myCustomAnimation 0.6s ease-out;
}
```

## 📐 تخصيص التخطيط

### تغيير حجم الصورة الشخصية
في `styles.css`:

```css
.profile-wrapper {
    width: 200px;   /* غيّر الحجم */
    height: 200px;
}
```

### تغيير عدد الأعمدة في الروابط
في `styles.css`:

```css
.links-container {
    grid-template-columns: repeat(2, 1fr);  /* عمودين */
    /* أو */
    grid-template-columns: repeat(3, 1fr);  /* ثلاثة أعمدة */
    /* أو */
    grid-template-columns: 1fr;             /* عمود واحد */
}
```

### تغيير المسافات
في `styles.css`:

```css
:root {
    --spacing-xs: 0.5rem;      /* صغير جداً */
    --spacing-sm: 1rem;        /* صغير */
    --spacing-md: 1.5rem;      /* متوسط */
    --spacing-lg: 2rem;        /* كبير */
    --spacing-xl: 3rem;        /* كبير جداً */
    --spacing-2xl: 4rem;       /* ضخم */
}
```

## 🌙 تخصيص الوضع الليلي

### إضافة مبدل الوضع الليلي
في `script.js`:

```javascript
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// تحقق من الوضع المحفوظ
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}
```

في `index.html`:

```html
<button onclick="toggleDarkMode()" class="dark-mode-toggle">
    <i class="fas fa-moon"></i>
</button>
```

## 🔊 تخصيص الأصوات

### تعطيل الأصوات
في `script.js`:

```javascript
// علّق أو احذف هذا السطر
// addSoundFeedback();
```

### تغيير تردد الصوت
في `script.js`:

```javascript
linkCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        playTone(audioContext, 1200, 0.05);  /* غيّر 1200 للتردد المطلوب */
    });
});
```

## 📱 تخصيص الاستجابة

### تغيير نقاط الفاصل
في `styles.css`:

```css
/* Tablet */
@media (max-width: 1024px) {
    /* أضف تخصيصاتك */
}

/* Mobile */
@media (max-width: 768px) {
    /* أضف تخصيصاتك */
}

/* Small Mobile */
@media (max-width: 480px) {
    /* أضف تخصيصاتك */
}
```

## 🔍 تخصيص SEO

### تحديث Meta Tags
في `index.html`:

```html
<meta name="description" content="وصفك الخاص">
<meta name="keywords" content="كلماتك المفتاحية">
<meta name="author" content="اسمك">
<meta property="og:title" content="عنوان الموقع">
<meta property="og:description" content="وصف الموقع">
<meta property="og:image" content="رابط الصورة">
<meta property="og:url" content="رابط الموقع">
```

### تحديث Manifest
في `manifest.json`:

```json
{
  "name": "اسم الموقع الكامل",
  "short_name": "الاسم المختصر",
  "description": "وصف الموقع",
  "start_url": "/",
  "background_color": "#0a0e27",
  "theme_color": "#00d9ff"
}
```

## 🎯 تخصيصات متقدمة

### إضافة نموذج اتصال
```html
<form class="contact-form">
    <input type="email" placeholder="بريدك الإلكتروني" required>
    <textarea placeholder="رسالتك" required></textarea>
    <button type="submit">إرسال</button>
</form>
```

### إضافة قسم المشاريع
```html
<section class="projects-section">
    <h2>المشاريع</h2>
    <div class="projects-grid">
        <!-- أضف بطاقات المشاريع -->
    </div>
</section>
```

### إضافة قسم المهارات
```html
<section class="skills-section">
    <h2>المهارات</h2>
    <div class="skills-grid">
        <!-- أضف بطاقات المهارات -->
    </div>
</section>
```

## 💾 حفظ التخصيصات

### استخدام Git
```bash
git add .
git commit -m "تخصيص الموقع"
git push origin main
```

### النسخ الاحتياطي
```bash
# احفظ نسخة من الملفات الأصلية
cp -r futuristic-web futuristic-web-backup
```

## 🧪 اختبار التخصيصات

### اختبار على أجهزة مختلفة
```bash
# استخدم Chrome DevTools
# اختبر على الهاتف الفعلي
# اختبر على متصفحات مختلفة
```

### اختبار الأداء
```bash
# استخدم Lighthouse
# اختبر سرعة التحميل
# اختبر الحركات
```

---

**نصائح:**
- احفظ نسخة من الملفات الأصلية قبل التخصيص
- اختبر التغييرات على أجهزة مختلفة
- استخدم أدوات المطورين (F12) للتصحيح
- اقرأ التوثيق في README.md

**تم إنشاؤه بـ ❤️**
