# مدیریت نمونه‌کارهای ALI.R

این سایت استاتیک است؛ برای افزودن نمونه‌کار، فایل را در مخزن بگذار و یک مورد به `works.json` اضافه کن. بعد از ثبت تغییرات، GitHub Pages سایت را خودکار به‌روز می‌کند.

## پوشهٔ فایل‌ها

ویدئوها، تصویرها و جلدها را در `assets/works/` قرار بده. اسم فایل را انگلیسی، کوتاه و بدون فاصله انتخاب کن؛ مانند `studio-intro.mp4` یا `studio-cover.webp`.

فایل‌های مخزن عمومی‌اند؛ اطلاعات محرمانه یا محتوایی که مجوز انتشارش را نداری بارگذاری نکن.

## افزودن ویدئو

ویدئو را با حجم مناسب، MP4 و کدگذاری H.264 خروجی بگیر. برای بارگذاری سریع‌تر، تصویر جلد WebP هم بساز. پلیر کنترل پخش دارد و ویدئو خودکار دانلود یا پخش نمی‌شود.

داخل آرایهٔ `works.json` یک مورد مثل نمونهٔ زیر اضافه کن:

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
  "altFa": "جلد ویدئوی معرفی استودیو",
  "altEn": "Studio introduction video cover"
}
```

## افزودن تصویر

فایل اصلی و کم‌حجم تصویر را آپلود کن. برای نمایش سریع‌تر، تصویر WebP پیشنهاد می‌شود. با انتخاب تصویر، فایل کامل باز می‌شود.

```json
{
  "id": "studio-poster",
  "type": "image",
  "titleFa": "پوستر معرفی استودیو",
  "titleEn": "Studio poster",
  "descriptionFa": "طراحی پوستر معرفی استودیو.",
  "descriptionEn": "A poster created to introduce the studio.",
  "cover": "assets/works/studio-poster.webp",
  "media": "assets/works/studio-poster.webp",
  "year": 2026,
  "altFa": "پوستر آبی معرفی استودیو",
  "altEn": "Blue studio introduction poster"
}
```

## افزودن وب‌سایت

یک تصویر WebP از صفحهٔ اصلی وب‌سایت به‌عنوان جلد بگذار و نشانی کامل سایت را در `url` بنویس:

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

## نکته‌های مهم

- `id` برای هر پروژه باید یکتا و انگلیسی باشد.
- `type` فقط یکی از `website`، `video` یا `image` است.
- عنوان و توضیحات فارسی و انگلیسی را هر دو وارد کن.
- آدرس فایل‌ها را از ریشهٔ مخزن و با مسیر `assets/works/...` بنویس.
- برای ویدئو، `cover` تصویر جلد و `media` فایل MP4 است.
- برای تصویر، `cover` و `media` معمولاً یک فایل‌اند.
- برای وب‌سایت، `cover` تصویر پیش‌نمایش و `url` نشانی مقصد است.
- بین دو مورد JSON ویرگول بگذار؛ بعد از آخرین مورد آرایه ویرگول نگذار.

## ثبت تغییر در گیت‌هاب

1. وارد مخزن `About-me` شو.
2. در `assets/works/` گزینهٔ **Add file → Upload files** را بزن و رسانه و جلدش را بارگذاری کن.
3. فایل `works.json` را باز کن و گزینهٔ ویرایش را بزن.
4. مورد جدید را به آرایه اضافه کن و تغییر را ثبت کن.
5. در صفحهٔ اصلی مخزن، وضعیت **Actions** را ببین. پس از پایان انتشار، نمونه در صفحهٔ نمونه‌کارها نمایش داده می‌شود.

صفحهٔ نمونه‌کارها خودش فیلتر نوع پروژه را نشان می‌دهد. ویدئوها با کنترل‌های خود مرورگر پخش می‌شوند؛ تصویرها با کلیک باز می‌شوند و کارت وب‌سایت به نشانی ثبت‌شده می‌رود.
