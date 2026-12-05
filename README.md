<div align="center">

<img src="docs/icon.png" width="96" alt="">

# Hisn Al-Muslim | حصن المسلم

Morning and evening adhkar and the daily remembrances in a light app with a calm design.

<div dir="rtl">أذكار الصباح والمساء وأذكار اليوم والليلة في تطبيق خفيف بتصميم هادي.</div>

[![Download](https://img.shields.io/badge/Download-Android-3ddc84?style=for-the-badge)](https://github.com/abochaomer/hisnalmuslim2/releases/latest/download/HisnAlMuslim.apk)
[![Details](https://img.shields.io/badge/App_page-omer--osman.web.app-1d2433?style=for-the-badge)](https://omer-osman.web.app/#app=hisnalmuslim2)

![Version](https://img.shields.io/badge/version-1.0.0-blue) ![Ads](https://img.shields.io/badge/ads-none-brightgreen) ![Size](https://img.shields.io/badge/size-0.2_MB-lightgrey)

</div>

## Screenshots | صور من التطبيق

<img src="docs/screenshots/ar-1.webp" width="220" alt="">
<img src="docs/screenshots/ar-2.webp" width="220" alt="">
<img src="docs/screenshots/ar-3.webp" width="220" alt="">
<img src="docs/screenshots/ar-4.webp" width="220" alt="">

---

<div dir="rtl">

## عن التطبيق

أذكار الصباح والمساء وأذكار اليوم والليلة في تطبيق خفيف بتصميم هادي. اقرأ الذكر بخط واضح، واعرف مصدره وفضله، وعدّ التكرار بضغطة، وخلي التطبيق يذكّرك بأذكار الصباح والمساء في الوقت البيناسبك.

### المميزات

- أذكار الصباح والمساء والنوم والاستيقاظ والطعام والمسجد والمنزل والسفر والكرب
- مصدر كل ذكر وفضله
- عدّاد لكل ذكر يوريك كم فاضل
- سبحة إلكترونية مع اهتزاز كل مية
- تذكير يومي بأذكار الصباح والمساء في الوقت الدايرو
- نسخ الذكر بضغطة لمشاركته
- خلفيات طبيعية وملء الشاشة

### الخصوصية

ما فيهو إعلانات وما بيجمع أي بيانات. بيستعمل الإنترنت بس عشان الخطوط وصور الخلفيات.

### التثبيت

نزّل ملف التثبيت وافتحو في جوالك. لو الجوال طلب السماح بالتثبيت من مصادر غير معروفة، وافق، ده طبيعي لأي تطبيق من خارج المتجر.

**يحتاج:** أندرويد ٦ أو أحدث

</div>

---

## About

Morning and evening adhkar and the daily remembrances in a light app with a calm design. Read each dhikr in clear type with its source and virtue, count repetitions with a tap, and let the app remind you of the morning and evening adhkar at the time that suits you.

### Features

- Morning, evening, sleep, waking, food, mosque, home, travel and distress adhkar
- Source and virtue for every dhikr
- A counter for each dhikr showing how many are left
- Electronic tasbih with a vibration every hundred
- Daily morning and evening reminders at your chosen time
- Copy any dhikr with one tap to share it
- Natural backgrounds and full screen

### Privacy

No ads and no data collection. It uses the internet only for fonts and background photos.

### Install

Download the APK and open it on your phone. If Android asks to allow installs from unknown sources, allow it; that is normal for apps outside the store.

**Requires:** Android 6 or newer

---

## For developers

- The web app lives in `index.html` and is served on GitHub Pages: https://abochaomer.github.io/Hisnalmuslim2/
- `dist/HisnAlMuslim.apk` is the published Android build. Changing `dist/VERSION` and the APK publishes a new release automatically (`.github/workflows/release-apk.yml`).
- `android/` holds an offline WebView wrapper (`com.omerosman.hisnalmuslim`). `tools/bundle.mjs` packs `index.html` with its fonts and icons into the app assets:

```bash
cd tools && npm ci && node bundle.mjs
cd ../android && gradle assembleDebug
```

---

<div align="center">

Made by **Omer Osman** · [omer-osman.web.app](https://omer-osman.web.app)

</div>
