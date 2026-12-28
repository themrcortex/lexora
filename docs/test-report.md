# Lexora 3.1 • PARTIAL • 2026-12-28 UTC
همه ردیف‌ها مربوط به تاریخ بالا و مسیرها زیر docs/v31 هستند. ۱۲ واحد و ۱۶ تست Chromium موفق. در زمان بسته‌بندی Firefox و WebKit کامل نشده‌اند. برای توقف زودتر بنا به درخواست کاربر، گزارش در حال اجرا ثبت شد. در Firefox و WebKit انتظار فعال شدن Service Worker در نشست خصوصی از مهلت گذشت. در پروفایل موقت مستقل فعال شد. راه‌اندازی تست آفلاین برای این دو مرورگر به پروفایل مستقل تغییر یافت ولی اجرای مجدد تأیید نشده است. در WebKit تعامل کارت به مهلت خورد و در Firefox تست پیمایش سریع موفق نبود. نتایج ماتریس عرض و جهت جدا از تست عملکرد هستند.

|ID|وضعیت|شاهد|
|---|---|---|
|A01|BLOCKED|../source-register.md بارم نامعلوم|
|A02|FAIL|final.log و similar.tsv ساختار موفق، بررسی انسانی و تشابه باز|
|A03|FAIL|۳۳ مبحث و آزمون دارند، عمق محتوا و استثناها کامل نیست|
|A04|BLOCKED|chromium-interactions.log جامع ۵۰ موفق، ۲۰ بسته|
|A05|PASS|chromium-interactions.log زمان و بازیابی|
|A06|PASS|final.log تسلط و اطمینان|
|A07|PASS|chromium-interactions.log کارت و مرور|
|A08|FAIL|chromium-interactions.log چهار بازی و یکتایی موفق، مدال جدا تست نشده|
|A09|FAIL|chromium-interactions.log صوت محلی موفق، نبود صدا کامل تست نشده|
|A10|FAIL|chromium-interactions.log مسیرهای اصلی موفق، گزارش کامل بررسی نشده|
|A11|FAIL|update.log و chromium-interactions.log آفلاین موفق، دو مرورگر دیگر باز|
|A12|PASS|fixture.log و chromium-interactions.log و final.log|
|A13|PASS|before و after و سه فایل jsonl، شبیه‌سازی|
|A14|FAIL|chromium-interactions.log کاهش حرکت، ممیزی نشت ناقص|
|A15|FAIL|axe-routes.json بدون خطای خودکار، دستی ناقص|
|A16|FAIL|final.log ساخت موفق، رگرسیون بین مرورگرها باز|
|A17|PASS|archive.log و README|
