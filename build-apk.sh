#!/bin/bash

# المقدمة الجزرية - سكريبت بناء APK
# Muqaddimah Jazariyyah - APK Build Script

echo "======================================"
echo "   المقدمة الجزرية - بناء APK"
echo "   Muqaddimah Jazariyyah - Build APK"
echo "======================================"
echo ""

# التحقق من تثبيت Node.js
if ! command -v node &> /dev/null
then
    echo "❌ Node.js غير مثبت. يرجى تثبيت Node.js أولاً من:"
    echo "   https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js مثبت: $(node -v)"
echo ""

# التحقق من تثبيت npm
if ! command -v npm &> /dev/null
then
    echo "❌ npm غير مثبت"
    exit 1
fi

echo "✅ npm مثبت: $(npm -v)"
echo ""

# تثبيت expo-cli إذا لم يكن مثبتاً
if ! command -v expo &> /dev/null
then
    echo "📦 تثبيت Expo CLI..."
    npm install -g expo-cli
else
    echo "✅ Expo CLI مثبت"
fi

# تثبيت eas-cli إذا لم يكن مثبتاً
if ! command -v eas &> /dev/null
then
    echo "📦 تثبيت EAS CLI..."
    npm install -g eas-cli
else
    echo "✅ EAS CLI مثبت"
fi

echo ""
echo "======================================"
echo "   تثبيت المتطلبات"
echo "======================================"
echo ""

# تثبيت المتطلبات
npm install

echo ""
echo "======================================"
echo "   تسجيل الدخول إلى Expo"
echo "======================================"
echo ""
echo "يرجى تسجيل الدخول باستخدام حساب Expo الخاص بك"
echo "إذا لم يكن لديك حساب، سجل من: https://expo.dev/signup"
echo ""

eas login

echo ""
echo "======================================"
echo "   تهيئة المشروع"
echo "======================================"
echo ""

# تهيئة EAS Build
eas build:configure

echo ""
echo "======================================"
echo "   بناء ملف APK"
echo "======================================"
echo ""
echo "اختر نوع البناء:"
echo "1) Preview (للاختبار - أسرع)"
echo "2) Production (للنشر - محسّن)"
echo ""
read -p "اختر (1 أو 2): " choice

case $choice in
    1)
        echo ""
        echo "🚀 بدء بناء APK للاختبار..."
        eas build --platform android --profile preview
        ;;
    2)
        echo ""
        echo "🚀 بدء بناء APK للإنتاج..."
        eas build --platform android --profile production
        ;;
    *)
        echo ""
        echo "❌ اختيار غير صحيح. استخدام الوضع الافتراضي (Preview)..."
        eas build --platform android --profile preview
        ;;
esac

echo ""
echo "======================================"
echo "   اكتمل! ✅"
echo "======================================"
echo ""
echo "سيتم إرسال رابط تحميل APK إلى بريدك الإلكتروني"
echo "أو يمكنك متابعة البناء على:"
echo "https://expo.dev/"
echo ""
echo "بعد التحميل:"
echo "1. انقل ملف APK إلى هاتف الأندرويد"
echo "2. افتح الملف وثبت التطبيق"
echo "3. قد تحتاج لتفعيل 'المصادر غير المعروفة' في الإعدادات"
echo ""
echo "بالتوفيق! 🎉"
