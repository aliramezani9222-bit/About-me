# افزودن نمونه‌کار به ALI.R

این راهنما برای اضافه‌کردن ویدئو، تصویر و لینک وب‌سایت از داخل همین مخزن است. فایل‌ها و اطلاعاتی که اینجا می‌گذاری عمومی هستند.

## مراحل

1. فایل کم‌حجم را در پوشهٔ [assets/works](assets/works/) آپلود کن. نام فایل را کوتاه، انگلیسی و بدون فاصله بگذار؛ مثلاً `company-intro-cover.webp`.
2. فایل [works.json](works.json) را باز کن و یک شیء جدید داخل آرایه اضافه کن.
3. تغییرات را در شاخهٔ `main` ذخیره کن. بعد از انتشار GitHub Pages، کارت به صفحهٔ «نمونه‌کارها» اضافه می‌شود.

## ویدئو

برای سرعت و سازگاری از MP4 با کدگذاری H.264 استفاده کن. فایل ویدئو را فشرده کن و یک جلد WebP جداگانه هم کنار آن بگذار. پخش با کنترل‌های خود ویدئو انجام می‌شود و خودکار شروع نمی‌شود.

```json
{
  "id": "company-intro",
  "type": "video",
  "titleFa": "ساخت ویدئوی معرفی شرکت",
  "titleEn": "Company introduction video",
  "descriptionFa": "تدوین و ساخت ویدئوی معرفی شرکت.",
  "descriptionEn": "Editing and production of a company introduction video.",
  "cover": "assets/works/company-intro-cover.webp",
  "media": "assets/works/company-intro.mp4",
  "year": 2026
}
```

## تصویر

`cover` و `media` هر دو به تصویر اشاره می‌کنند. با انتخاب تصویر، فایل کامل باز می‌شود.

```json
{
  "id": "campaign-poster",
  "type": "image",
  "titleFa": "پوستر کمپین",
  "titleEn": "Campaign poster",
  "descriptionFa": "طراحی پوستر برای معرفی کمپین.",
  "descriptionEn": "A poster designed to introduce a campaign.",
  "cover": "assets/works/campaign-poster.webp",
  "media": "assets/works/campaign-poster.webp",
  "year": 2026
}
```

## وب‌سایت

برای نمایش سایت، یک تصویر جلد WebP از خود صفحه آپلود کن و نشانی سایت را در `url` بنویس.

```json
{
  "id": "sample-website",
  "type": "website",
  "titleFa": "طراحی وب‌سایت نمونه",
  "titleEn": "Sample website design",
  "descriptionFa": "طراحی و پیاده‌سازی وب‌سایت معرفی.",
  "descriptionEn": "Design and development of a showcase website.",
  "cover": "assets/works/sample-website-cover.webp",
  "url": "https://example.com",
  "year": 2026
}
```

## نکته‌های ورود اطلاعات

- `id` برای هر کار یکتا باشد و فقط از حروف انگلیسی کوچک، عدد و خط تیره استفاده کند.
- نوع فقط یکی از `website`، `video` یا `image` باشد.
- تصویر جلد را فشرده و متناسب با کارت آماده کن؛ در تصویر متن نچسبان تا با فارسی و انگلیسی قابل‌استفاده بماند.
- عنوان و توضیح هر دو زبان را وارد کن تا تغییر زبان کارت را کامل عوض کند.
- اگر کار جدید اضافه می‌کنی، قبل از شیء آن یک ویرگول بگذار؛ آخرین شیء ویرگول پایانی نداشته باشد.
