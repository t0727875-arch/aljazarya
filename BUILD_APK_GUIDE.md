# دليل بناء ملف APK للمقدمة الجزرية

## الطريقة الأولى: باستخدام Expo (الأسهل) ⭐

### المتطلبات:
- حساب على Expo (مجاني)
- Node.js مثبت على جهازك

### الخطوات:

#### 1. تثبيت Expo CLI و EAS CLI

```bash
npm install -g expo-cli eas-cli
```

#### 2. تسجيل الدخول إلى Expo

```bash
eas login
```

سيطلب منك:
- اسم المستخدم (أو البريد الإلكتروني)
- كلمة المرور

إذا لم يكن لديك حساب، سجل من هنا: https://expo.dev/signup

#### 3. تهيئة المشروع

```bash
cd MuqaddimahApp
npm install
eas build:configure
```

#### 4. بناء ملف APK

```bash
# بناء APK للاختبار (Preview)
eas build --platform android --profile preview

# أو بناء APK للإنتاج (Production)
eas build --platform android --profile production
```

#### 5. تحميل APK

بعد اكتمال البناء (يستغرق 10-15 دقيقة):
- ستحصل على رابط لتحميل ملف APK
- افتح الرابط في المتصفح وحمل الملف
- انقل الملف إلى هاتفك الأندرويد
- ثبت التطبيق

---

## الطريقة الثانية: بناء محلي باستخدام Expo (بدون حساب)

### المتطلبات:
- Android Studio مثبت
- Java Development Kit (JDK)

### الخطوات:

#### 1. تثبيت المتطلبات

```bash
cd MuqaddimahApp
npm install
```

#### 2. بناء APK محلياً

```bash
expo build:android -t apk
```

اختر:
- `Let Expo handle the process` للبناء على خوادم Expo
- `I want to upload my own keystore` إذا كان لديك مفتاح خاص

#### 3. انتظر حتى يكتمل البناء

ستحصل على رابط لتحميل APK عند الانتهاء.

---

## الطريقة الثالثة: بناء بدون Expo (React Native CLI)

### التحويل من Expo إلى React Native

#### 1. إخراج المشروع من Expo

```bash
cd MuqaddimahApp
expo eject
```

اختر اسم التطبيق واسم الحزمة.

#### 2. تثبيت المتطلبات

```bash
npm install
cd android
./gradlew clean
cd ..
```

#### 3. بناء APK

```bash
cd android
./gradlew assembleRelease
```

ملف APK سيكون في:
```
android/app/build/outputs/apk/release/app-release.apk
```

---

## الطريقة الرابعة: استخدام خدمة بناء عبر الإنترنت

### استخدام Expo Snack (للاختبار السريع)

1. افتح: https://snack.expo.dev
2. الصق محتوى `App.js` في المحرر
3. انسخ `package.json`
4. اضغط على "Run on Android"
5. امسح رمز QR باستخدام تطبيق Expo Go

---

## الطريقة الخامسة: بناء APK مباشر (الأسرع) 🚀

### استخدام EAS Build

```bash
# 1. تسجيل الدخول
eas login

# 2. تهيئة المشروع
cd MuqaddimahApp
eas build:configure

# 3. بناء APK فوراً
eas build -p android --profile preview

# 4. تتبع عملية البناء
# سيعطيك رابط لمتابعة البناء على الموقع
```

**الوقت المتوقع:** 10-15 دقيقة

---

## إعدادات مهمة قبل البناء

### تحديث `app.json`:

```json
{
  "expo": {
    "name": "المقدمة الجزرية",
    "slug": "muqaddimah-jazariyyah",
    "version": "1.0.0",
    "android": {
      "package": "com.muqaddimah.jazariyyah",
      "versionCode": 1,
      "permissions": [],
      "adaptiveIcon": {
        "backgroundColor": "#1a4d2e"
      }
    }
  }
}
```

### تحديث `package.json`:

أضف النصوص التالية:

```json
{
  "scripts": {
    "build:android": "eas build --platform android --profile preview",
    "build:production": "eas build --platform android --profile production"
  }
}
```

---

## استكشاف الأخطاء

### خطأ: "Expo account required"
**الحل:** سجل الدخول باستخدام `eas login`

### خطأ: "Build failed"
**الحل:** 
```bash
npm install
expo doctor
```

### خطأ: "Invalid package name"
**الحل:** تأكد من أن `package` في `app.json` لا يحتوي على أحرف خاصة

### التطبيق لا يعمل على الهاتف
**الحل:**
- تأكد من تفعيل "المصادر غير المعروفة" في إعدادات الأندرويد
- امنح الأذونات المطلوبة

---

## الأمر السريع (نسخ ولصق) ⚡

```bash
# تثبيت كل شيء وبناء APK
npm install -g expo-cli eas-cli
cd MuqaddimahApp
npm install
eas login
eas build:configure
eas build -p android --profile preview
```

---

## ملاحظات مهمة

### حجم APK المتوقع:
- **Development Build:** ~50-80 MB
- **Production Build:** ~30-50 MB

### الأذونات المطلوبة:
- لا توجد أذونات خاصة مطلوبة
- التطبيق لا يحتاج للإنترنت (يعمل offline)

### التوافق:
- Android 5.0 (API 21) وأحدث
- يعمل على معظم هواتف الأندرويد

---

## بناء ملف AAB (للنشر على Google Play)

```bash
eas build -p android --profile production
```

سيتم بناء ملف `.aab` بدلاً من `.apk`

---

## روابط مفيدة

- **Expo Documentation:** https://docs.expo.dev
- **EAS Build Guide:** https://docs.expo.dev/build/introduction/
- **Expo Account:** https://expo.dev/signup
- **Build Status:** https://expo.dev/accounts/[your-username]/projects/muqaddimah-jazariyyah/builds

---

## الدعم الفني

إذا واجهت مشاكل:
1. تحقق من الأخطاء في سجل البناء (Build Logs)
2. تأكد من تحديث جميع الحزم: `npm update`
3. جرب إعادة تثبيت: `rm -rf node_modules && npm install`

---

**بالتوفيق! 🎉**

بعد البناء، ستحصل على ملف APK جاهز للتثبيت على أي هاتف أندرويد.
