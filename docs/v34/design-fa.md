# بررسی طراحی و آموزش
مبنای بررسی، مستندات عمومی و تصاویر رسمی منتشرشده توسط دولینگو بود. بررسی شامل کد داخلی، حساب پولی، آزمایش‌های اختصاصی و همهٔ نسخه‌های موبایل نیست. تصویرها، پرسش‌های جدید و کد محصول را برای لکسورا ساختیم. فایل‌های مرجع دولینگو در بستهٔ برنامه قرار ندارند.

## منابع رسمی

- [نوارهای اصلی و سلسله‌مراتب عنوان‌ها](https://blog.duolingo.com/core-tabs-redesign/)
- [یادگیری با مثال و پاسخ فعال](https://blog.duolingo.com/duolingo-teaching-method/)
- [بازگشت به بخش‌های قبلی](https://blog.duolingo.com/how-to-review-lessons-on-duolingo/)
- [مسیر درس و راهنمای هر بخش](https://blog.duolingo.com/new-duolingo-home-screen-design/)
- [مرور اشتباه‌ها و تمرین واژه‌ها](https://blog.duolingo.com/guide-to-duolingo-practice-hub/)
- [نمایش سطح چالش](https://blog.duolingo.com/duolingo-difficult-exercises/)
- [مرور فاصله‌دار](https://blog.duolingo.com/spaced-repetition-for-learning/)
- [بازیابی آموخته‌ها](https://blog.duolingo.com/review-exercises-help-measure-learner-recall/)
- [تطبیق تمرین با سابقه](https://blog.duolingo.com/keeping-you-at-the-frontier-of-learning-with-adaptive-lessons/)
- [حرکت و جشن پیشرفت](https://blog.duolingo.com/streak-milestone-design-animation/)
- [تنوع در شکل تمرین](https://blog.duolingo.com/ways-to-practice-in-duolingo/)

## پیاده‌سازی

|حوزه|رفتار در لکسورا|فایل|
|---|---|---|
|خانه|سه درس، ۳۳ مرحله، ادامهٔ جلسه، پیشرفت و پیشنهاد مرور|src/features/home.tsx|
|قالب مشترک|یک سؤال، انتخاب، نوشتن، تصویر یا کاشی‌های واژه|src/features/answer.tsx|
|تمرین و آزمون|بازخورد با بررسی صریح در تمرین و اعلام پاسخ پس از آزمون|src/features/index.tsx|
|مرور شخصی|اولویت سابقه، تنوع قالب پرسش و انتخاب بدون تکرار|src/engines/index.ts|
|جفت‌سازی|تطبیق دست‌کم دو و حداکثر پنج واژهٔ متمایز|src/features/pairs.tsx|
|هویت بصری|سطوح تخت، مرز رنگی، حذف سایهٔ تزئینی، حالت تاریک و کاهش حرکت|src/design/path.css|
|تصویرسازی|۱۸ تصویر واژگان و ۱۳ تصویر لکس با هندسهٔ برداری|build-tools/illustrations.cjs|
|محتوا|۱۸ پرسش تصویری و ۱۸ تمرین جمله‌سازی مکمل|build-tools/picture-bank.py|

برای بازتولید تصویرها از ریشهٔ مخزن دستور `node build-tools/illustrations.cjs` و سپس برای بازتولید سؤال‌های افزوده دستور `python build-tools/picture-bank.py` را اجرا کنید. شناسه‌های پیشین بانک حفظ شده‌اند.
