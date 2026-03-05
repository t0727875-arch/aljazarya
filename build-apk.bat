@echo off
chcp 65001 >nul
cls

echo ======================================
echo    المقدمة الجزرية - بناء APK
echo    Muqaddimah Jazariyyah - Build APK
echo ======================================
echo.

REM التحقق من تثبيت Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js غير مثبت. يرجى تثبيت Node.js أولاً من:
    echo    https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js مثبت
node -v
echo.

REM التحقق من تثبيت npm
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ npm غير مثبت
    pause
    exit /b 1
)

echo ✅ npm مثبت
npm -v
echo.

REM تثبيت expo-cli
echo 📦 تثبيت Expo CLI...
call npm install -g expo-cli
echo.

REM تثبيت eas-cli
echo 📦 تثبيت EAS CLI...
call npm install -g eas-cli
echo.

echo ======================================
echo    تثبيت المتطلبات
echo ======================================
echo.

REM تثبيت المتطلبات
call npm install

echo.
echo ======================================
echo    تسجيل الدخول إلى Expo
echo ======================================
echo.
echo يرجى تسجيل الدخول باستخدام حساب Expo الخاص بك
echo إذا لم يكن لديك حساب، سجل من: https://expo.dev/signup
echo.

call eas login

echo.
echo ======================================
echo    تهيئة المشروع
echo ======================================
echo.

REM تهيئة EAS Build
call eas build:configure

echo.
echo ======================================
echo    بناء ملف APK
echo ======================================
echo.
echo اختر نوع البناء:
echo 1) Preview (للاختبار - أسرع)
echo 2) Production (للنشر - محسّن)
echo.
set /p choice="اختر (1 أو 2): "

if "%choice%"=="1" (
    echo.
    echo 🚀 بدء بناء APK للاختبار...
    call eas build --platform android --profile preview
) else if "%choice%"=="2" (
    echo.
    echo 🚀 بدء بناء APK للإنتاج...
    call eas build --platform android --profile production
) else (
    echo.
    echo ❌ اختيار غير صحيح. استخدام الوضع الافتراضي (Preview)...
    call eas build --platform android --profile preview
)

echo.
echo ======================================
echo    اكتمل! ✅
echo ======================================
echo.
echo سيتم إرسال رابط تحميل APK إلى بريدك الإلكتروني
echo أو يمكنك متابعة البناء على:
echo https://expo.dev/
echo.
echo بعد التحميل:
echo 1. انقل ملف APK إلى هاتف الأندرويد
echo 2. افتح الملف وثبت التطبيق
echo 3. قد تحتاج لتفعيل 'المصادر غير المعروفة' في الإعدادات
echo.
echo بالتوفيق! 🎉
echo.
pause
