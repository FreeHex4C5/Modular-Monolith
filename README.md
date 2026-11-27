# NestJS Monolith → Modular Monolith demo

این پروژه‌ی کوچک برای نمایش در ویدیو آماده شده است. دو نسخه دارد:

- `before/`: نسخه‌ی اولیه؛ Orders مستقیماً به ProductsRepository وابسته است.
- `after/`: نسخه‌ی ماژولار؛ Products فقط `ProductsService` را از طریق NestJS module export می‌کند و Repository داخلی را پنهان نگه می‌دارد.

## اجرای نسخه‌ی after

نیازمندی: Node.js 20 یا بالاتر

```bash
npm install
npm run start:dev
```

نمونه درخواست:
```bash
curl http://localhost:3000/products/1
curl -X POST http://localhost:3000/orders/1
```

## اجرای نسخه‌ی before برای مقایسه
نسخه‌ی `before/` یک نمونه‌ی آموزشی مستقل از کد است؛ فایل‌های آن را با `after/src` مقایسه کن. توضیح معماری و فایل‌های قبل/بعد در همین پوشه آمده‌اند.

## نکته‌ی آموزشی
این مثال عمداً ساده است و دیتابیس ندارد. هدف نمایش مرز ماژول‌ها در NestJS است، نه ساخت فروشگاه کامل.
`exports` در NestJS مرز تزریق وابستگی را کنترل می‌کند، اما برای enforce کامل مرزهای معماری در پروژه‌های بزرگ‌تر، قواعد lint یا تست معماری هم لازم است.
