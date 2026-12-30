# افزودن نمونه‌کار به ALI.R

نمونه‌کارها از فایل `works.json` خوانده می‌شوند. فایل‌های رسانه را در `assets/works/` بارگذاری کن، سپس مشخصات و مسیر فایل‌ها را در آرایهٔ JSON ثبت کن. پس از ثبت تغییر، GitHub Pages سایت را خودکار منتشر می‌کند.

## پیش‌نمایش‌ها

برای هر پروژه یک تصویر جلد بساز و آن را در پوشهٔ `assets/works/` بگذار. این تصویر به‌عنوان پیش‌نمایش کارت نشان داده می‌شود. WebP با عرض حدود 1200 پیکسل برای جلدها مناسب است. نام فایل را انگلیسی، کوتاه و بدون فاصله انتخاب کن.

رفتار دکمهٔ کارت با نوع پروژه فرق دارد:
- **وب‌سایت:** تصویر جلد دیده می‌شود؛ کلیک، وب‌سایت را باز می‌کند.
- **ویدئو:** تصویر جلد دیده می‌شود؛ کلیک، پلیر ویدئو را در پنجرهٔ همان صفحه باز می‌کند.
- **تصویر:** جلد دیده می‌شود؛ کلیک، فایل تصویر کامل را در زبانهٔ تازه باز می‌کند.

## ویدئو

فایل را کم‌حجم و با فرمت MP4 و کدگذاری H.264 خروجی بگیر. جلد را جداگانه و در قالب WebP آماده کن. ویدئو فقط پس از انتخاب کاربر وارد پلیر می‌شود و خودکار پخش نمی‌شود.

```json
{
  "id": "studio-intro",
  "type": "video",
  "titleFa": "ساخت ویدئوی معرفی استودیو",
  "titleEn": "Studio introduction video",
  "descriptionFa": "ایده‌پردازی، تدوین و ساخت ویدئوی معرفی استودیو.",
  "descriptionEn": "Concept, editing and production of a studio introduction video.",
  "cover": "assets/works/studio-cover.webp",
  "media": "assets/works/studio-intro.mp4",
  "year": 2026,
  "altFa": "تصویر پیش‌نمایش ویدئوی معرفی استودیو",
  "altEn": "Preview image for the studio introduction video"
}
```

## تصویر

`cover` تصویر کوچک پیش‌نمایش و `media` فایل کامل است. این دو می‌توانند یک فایل باشند یا دو خروجی متفاوت.

```json
{
  "id": "studio-poster",
  "type": "image",
  "titleFa": "پوستر معرفی استودیو",
  "titleEn": "Studio introduction poster",
  "descriptionFa": "طراحی پوستر معرفی استودیو.",
  "descriptionEn": "A poster designed to introduce the studio.",
  "cover": "assets/works/studio-poster-preview.webp",
  "media": "assets/works/studio-poster-full.webp",
  "year": 2026,
  "altFa": "پوستر آبی معرفی استودیو",
  "altEn": "Blue studio introduction poster"
}
```

## وب‌سایت

از صفحهٔ اصلی پروژه یک تصویر پیش‌نمایش WebP بگیر و مسیرش را در `cover` بگذار. نشانی کامل وب‌سایت را در `url` وارد کن.

```json
{
  "id": "studio-website",
  "type": "website",
  "titleFa": "طراحی وب‌سایت استودیو",
  "titleEn": "Studio website design",
  "descriptionFa": "طراحی و پیاده‌سازی وب‌سایت معرفی استودیو.",
  "descriptionEn": "Design and development of the studio showcase website.",
  "cover": "assets/works/studio-website.webp",
  "url": "https://example.com/",
  "year": 2026,
  "altFa": "نمای صفحهٔ اصلی وب‌سایت استودیو",
  "altEn": "Studio website homepage preview"
}
```

## ثبت در گیت‌هاب

1. مخزن `About-me` را باز کن.
2. در پوشهٔ `assets/works/` گزینهٔ **Add file → Upload files** را بزن و فایل رسانه و پیش‌نمایش را بارگذاری کن.
3. فایل `works.json` را باز و ویرایش کن؛ نمونهٔ همان نوع کار را کپی کن و مقدارها را عوض کن.
4. در `id` از نام انگلیسی یکتا استفاده کن. مسیر فایل‌ها را از ریشهٔ مخزن بنویس.
5. عنوان و توضیح فارسی و انگلیسی را وارد کن. نوع فقط یکی از `website`، `video` یا `image` باشد.
6. تغییر را ثبت کن و بعد از موفقیت انتشار در بخش Actions، صفحهٔ نمونه‌کارها را باز کن.

بین موردهای JSON ویرگول بگذار؛ بعد از آخرین مورد آرایه ویرگول نگذار. فایل‌های مخزن عمومی‌اند، پس اطلاعات محرمانه بارگذاری نکن.
