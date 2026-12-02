# Mezrab App - PWA
**نام:** Mezrab App | **دامنه پیشنهادی:** mezrab.app / mezrab.ir

## چی ساختی؟
- PWA کامل قابل نصب روی اندروید/iOS/دسکتاپ
- تیونر با Web Audio API
- مترونوم 30-240 BPM + 6/8 ایرانی
- آرشیو آکورد با جستجو + Transpose + اسکرول
- پنل ادمین با پسورد (mezrab123)

## اجرای لوکال
```bash
cd mezrab-pwa
npx serve .
# یا
python -m http.server 8000
```
بعد برو http://localhost:8000 - چون PWA هست باید روی https یا localhost باشه تا نصب بیاد.

## انتشار روی Vercel (رایگان - 2 دقیقه)
1. برو vercel.com با گیت‌لب لاگین کن
2. Add New Project → Import از GitLab (mezrab)
3. Root Directory رو بذار `mezrab-pwa`
4. Deploy → لینکت میشه https://mezrab-app.vercel.app

## اتصال به Supabase (اختیاری - برای آنلاین)
الان دیتا تو localStorage هست. برای اینکه همه کاربرا یه دیتابیس مشترک داشته باشن:
1. همون جدول‌های songs و chord_requests رو بساز
2. تو index.html جای save() به supabase.from('songs').select() وصل کن
- فایل نمونه اتصال: mezrab-pwa/js/supabase.js (باید بسازی)

## تغییر پسورد ادمین
تو index.html خط `if(document.getElementById('adminPass').value==="mezrab123")` رو عوض کن.

## آیکون
تو icons/ هست. برای عوض کردن برو realfavicongenerator.net
