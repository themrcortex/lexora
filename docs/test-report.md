# PARTIAL | 2026-12-28 UTC
تاریخ همه ردیف‌ها تاریخ بالا است. مسیرها نسبت به docs هستند. Chromium 156 Debian. هر دو مجموعه نهایی ۷ موفق، ۰ ناموفق، ۰ رد شده. اعتبارسنج محتوای رسمی exit 1. ابتدا تزریق inline آزمون axe با CSP مسدود شد (browser-first.log)، بارگذاری از مسیر شبیه‌سازی‌شده هم موفق نبود. در اجراهای نهایی خود Playwright کد ممیزی را ارزیابی کرد. CSP برنامه تغییر نکرد. Firefox، WebKit و آیپد واقعی تست نشده‌اند.

|ID|وضعیت|شاهد و نقص|
|---|---|---|
|A01|BLOCKED|source-register.md منابع در دسترس نبودند|
|A02|BLOCKED|phase3 صفر سؤال رسمی|
|A03|BLOCKED|content-audit.md بدون مبحث تأییدشده|
|A04|BLOCKED|final.log جامع demo گذشت، بارم ندارد|
|A05|FAIL|final.log پاسخ و نتیجه بازیابی شد، استمرار دقیق زمان assertion ندارد|
|A06|PASS|phase4 و ../src/tests/core.test.ts محاسبه و وضعیت بدون داده، بدون اعتبارسنجی آموزشی|
|A07|PASS|final.log due و مرور در tools، سناریوهای طولانی محدود|
|A08|FAIL|final.log چهار حالت باز شد، تکمیل هر چهار و مدال تست نشد|
|A09|FAIL|final.log افزودن کارت، نبود صدای محلی آزمایش نشد|
|A10|FAIL|final.log یادداشت و تمرکز، مسیر کامل رفع اشتباه تست نشد|
|A11|FAIL|final.log آزمون و export آفلاین، نصب و update دستی بررسی نشد|
|A12|FAIL|final.log رفت و برگشت و تست مهاجرت، خرابی هنگام commit تست نشد|
|A13|PASS|fa390.png، fa820.png، fa1440.png و معادل en، صفحه خانه|
|A14|FAIL|../src/features/tools.tsx و final.log، Flip محدود، morph و نشت بررسی نشد|
|A15|FAIL|axe.json خانه بدون تخلف گزارش‌شده، ../THIRD_PARTY_NOTICES، ممیزی کامل نیست|
|A16|PASS|ci.log و final.log ساخت و تست نرم‌افزار، گیت محتوایی جداگانه مردود|
|A17|PASS|archive.log و ../README.md|
