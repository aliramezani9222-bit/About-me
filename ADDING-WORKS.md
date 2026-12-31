# افزودن نمونه‌کار به ALI.R

این راهنما برای اضافه‌کردن ویدئو، تصویر و لینک وب‌سایت از داخل همین مخزن است. فایل‌ها و اطلاعاتی که اینجا می‌گذاری عمومی هستند.

## مراحل

1. فایل کم‌حجم را در پوشهٔ [assets/works](assets/works/) آپلود کن. نام فایل را کوتاه، انگلیسی و بدون فاصله بگذار؛ مثلاً `company-intro-cover.webp`.
2. فایل [works.json](works.json) را باز کن و یک شیء جدید داخل آرایه اضافه کن.
3. مقدار `dateAdded` را با تاریخ واقعی افزودن کارت به قالب `YYYY-MM-DD` عوض کن؛ موردهای جدیدتر بالاتر نمایش داده می‌شوند. اگر دو کار تاریخ یکسان دارند، موردی که پایین‌تر در آرایه است بالاتر می‌آید.
4. تغییرات را در شاخهٔ `main` ذخیره کن. بعد از انتشار GitHub Pages، کارت به صفحهٔ «نمونه‌کارها» اضافه می‌شود.

## ویدئو

برای سرعت و سازگاری از MP4 با کدگذاری H.264 استفاده کن. فایل ویدئو را فشرده کن و تصویر پیش‌نمایش WebP جداگانه را هم آپلود کن. `cover` مسیر تصویر و `media` مسیر ویدئو است. با زدن دکمهٔ پخش کارت، پلیر بزرگ باز می‌شود و ویدئو شروع به پخش می‌کند.

این کد را کپی کن و نام فایل‌ها، عنوان و توضیحات را با نمونه‌کار خودت عوض کن. مسیرهای `cover` و `media` باید با محل فایل‌هایی که آپلود کرده‌ای یکی باشند.

```json
{
  "id": "ai-business-intro",
  "type": "video",
  "titleFa": "ویدئوی معرفی کسب‌وکار",
  "titleEn": "AI business introduction video",
  "descriptionFa": "ساخت ویدئوی معرفی کسب‌وکار با کمک هوش مصنوعی.",
  "descriptionEn": "An AI-assisted introduction video for a business.",
  "cover": "assets/works/ai-business-intro-cover.webp",
  "media": "assets/works/ai-business-intro.mp4",
  "year": 2026,
  "dateAdded": "2026-12-31",
  "altFa": "تصویر جلد ویدئوی معرفی کسب‌وکار",
  "altEn": "Cover image for an AI business introduction video"
}
```

## پوستر و تصویر

`cover` و `media` هر دو به تصویر اشاره می‌کنند. با انتخاب تصویر، فایل کامل باز می‌شود.

```json
{
  "id": "business-poster",
  "type": "image",
  "titleFa": "پوستر معرفی کسب‌وکار",
  "titleEn": "Business introduction poster",
  "descriptionFa": "طراحی پوستر برای معرفی کسب‌وکار یا خدمت.",
  "descriptionEn": "A poster designed to introduce a business or service.",
  "cover": "assets/works/business-poster-preview.webp",
  "media": "assets/works/business-poster.webp",
  "year": 2026,
  "dateAdded": "2026-12-31",
  "altFa": "پیش‌نمایش پوستر معرفی کسب‌وکار",
  "altEn": "Preview of a business introduction poster"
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
