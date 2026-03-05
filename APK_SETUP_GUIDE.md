# 📱 كيفية الحصول على ملف APK

## الطريقة السريعة (موصى بها) ⚡

### للينكس/ماك:
```bash
chmod +x build-apk.sh
./build-apk.sh
```

### للويندوز:
انقر مرتين على ملف `build-apk.bat`

---

## الطريقة اليدوية خطوة بخطوة

### 1️⃣ التحضير

#### أ) تثبيت البرامج المطلوبة:
- **Node.js**: حمّل من https://nodejs.org/
- **Git** (اختياري): حمّل من https://git-scm.com/

#### ب) إنشاء حساب Expo:
- اذهب إلى: https://expo.dev/signup
- سجل حساب جديد (مجاني)
- تذكر البريد الإلكتروني وكلمة المرور

---

### 2️⃣ تثبيت الأدوات

افتح Terminal (أو Command Prompt في ويندوز) واكتب:

```bash
npm install -g expo-cli eas-cli
```

انتظر حتى يكتمل التثبيت...

---

### 3️⃣ فك ضغط المشروع

```bash
cd MuqaddimahApp
```

---

### 4️⃣ تثبيت متطلبات المشروع

```bash
npm install
```

---

### 5️⃣ تسجيل الدخول

```bash
eas login
```

أدخل:
- البريد الإلكتروني
- كلمة المرور

---

### 6️⃣ تهيئة البناء

```bash
eas build:configure
```

اضغط Enter عند السؤال (اترك الإعدادات الافتراضية)

---

### 7️⃣ بناء ملف APK 🚀

#### للاختبار (أسرع):
```bash
npm run build:apk
```

أو:
```bash
eas build -p android --profile preview
```

#### للإنتاج (محسّن):
```bash
npm run build:production
```

---

### 8️⃣ انتظر البناء

- الوقت المتوقع: **10-15 دقيقة**
- ستحصل على رابط لمتابعة التقدم
- افتح الرابط في المتصفح

---

### 9️⃣ تحميل APK

بعد اكتمال البناء:
1. افتح الرابط الذي أرسله لك Expo
2. اضغط على "Download"
3. احفظ ملف APK

---

### 🔟 تثبيت على الهاتف

1. انقل ملف APK إلى هاتف الأندرويد (عبر USB أو بريد إلكتروني)
2. افتح ملف APK على الهاتف
3. إذا ظهرت رسالة "مصدر غير معروف":
   - اذهب إلى **الإعدادات** > **الأمان**
   - فعّل **السماح من مصادر غير معروفة**
4. اضغط **تثبيت**
5. افتح التطبيق

---

## الأوامر المختصرة 📋

```bash
# تثبيت كل شيء دفعة واحدة
npm install -g expo-cli eas-cli && cd MuqaddimahApp && npm install

# تسجيل الدخول
eas login

# بناء APK
eas build -p android --profile preview

# بناء للإنتاج
eas build -p android --profile production
```

---

## استكشاف الأخطاء 🔧

### ❌ "eas: command not found"
**الحل:**
```bash
npm install -g eas-cli
```

### ❌ "You need to be logged in"
**الحل:**
```bash
eas login
```

### ❌ "Build failed"
**الحل:**
```bash
# امسح الملفات المؤقتة وأعد التثبيت
rm -rf node_modules package-lock.json
npm install
```

### ❌ "Invalid credentials"
**الحل:**
- تأكد من البريد الإلكتروني وكلمة المرور
- جرب إعادة تعيين كلمة المرور من: https://expo.dev/forgot-password

### ❌ التطبيق لا يعمل على الهاتف
**الحل:**
1. تأكد من أن نظام الأندرويد 5.0 أو أحدث
2. فعّل "المصادر غير المعروفة"
3. أعد تشغيل الهاتف وحاول مرة أخرى

---

## معلومات مفيدة 💡

### حجم APK المتوقع:
- **Preview**: 50-80 ميجابايت
- **Production**: 30-50 ميجابايت

### متطلبات النظام:
- **الأندرويد**: 5.0 (API 21) أو أحدث
- **المساحة المطلوبة**: ~100 ميجابايت

### الأذونات:
- لا توجد أذونات خاصة
- التطبيق يعمل بدون إنترنت

---

## روابط مهمة 🔗

- **Expo Dashboard**: https://expo.dev/accounts/[username]/projects
- **Build Status**: تحقق من البناء في لوحة التحكم
- **Documentation**: https://docs.expo.dev/build/introduction/
- **Support**: https://forums.expo.dev/

---

## بدائل أخرى 🔄

### إذا لم تستطع استخدام EAS Build:

#### 1. استخدام Expo Go (للتجربة فقط):
```bash
npm start
```
ثم امسح QR code بتطبيق Expo Go

#### 2. بناء محلي (يتطلب Android Studio):
```bash
expo prebuild
cd android
./gradlew assembleRelease
```

#### 3. استخدام خدمة Expo القديمة:
```bash
expo build:android -t apk
```

---

## ملاحظات نهائية 📝

### ✅ مزايا استخدام EAS:
- سريع وسهل
- بناء على السحابة (لا يحمّل جهازك)
- يعمل على أي نظام تشغيل
- مجاني للمشاريع الصغيرة

### ⚠️ تذكر:
- احتفظ ببيانات حساب Expo
- يمكنك بناء 30 مشروع مجاناً شهرياً
- البناء يحدث على خوادم Expo (يتطلب إنترنت)

---

## احصل على المساعدة 🆘

إذا واجهت مشاكل:

1. **تحقق من السجلات (Logs)**:
   ```bash
   eas build:list
   ```

2. **تحديث كل شيء**:
   ```bash
   npm update
   npm install -g expo-cli eas-cli
   ```

3. **تواصل مع المجتمع**:
   - منتدى Expo: https://forums.expo.dev/
   - Discord: https://chat.expo.dev/

---

**بالتوفيق! إن شاء الله سيعمل التطبيق بنجاح 🎉**

﴿ إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ ﴾
