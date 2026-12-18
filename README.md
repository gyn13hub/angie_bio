# gyn13 — Minimal Portfolio

Trang portfolio cá nhân tối giản của **Hữu Nguyên (`gyn13`)**, xây dựng bằng [Astro](https://astro.build/), [Tailwind CSS v4](https://tailwindcss.com/) và triển khai trên Cloudflare.

## Cấu trúc chính

```text
src/
├── assets/vietnam.svg        # Icon cờ Việt Nam
├── components/
│   ├── Header.astro          # Thanh điều hướng tối giản
│   ├── Hero.astro            # Giới thiệu & liên kết MXH
│   ├── Journey.astro         # Hành trình & thông tin ngắn
│   ├── Homelab.astro         # Các dịch vụ homelab self-hosted
│   └── Footer.astro          # Footer & easter egg self-destruct
├── data/
│   └── profile.ts            # Toàn bộ nội dung cấu hình tập trung tại đây
├── layouts/
│   └── Layout.astro          # Metadata, SEO & Cloudflare Web Analytics
├── pages/
│   ├── index.astro           # Trang chính
│   └── self-destruct.astro   # Trang easter egg
└── styles/
    └── global.css            # Design tokens & style tối giản
```

## Chỉnh sửa nội dung

Chỉ cần chỉnh file `src/data/profile.ts` để cập nhật tên, tiểu sử, liên kết mạng xã hội, hành trình hoặc danh sách dịch vụ homelab.

## Lệnh phát triển

| Lệnh | Mô tả |
| :--- | :--- |
| `npm install` | Cài đặt dependencies |
| `npm run dev` | Chạy local dev server (`localhost:4321`) |
| `npm run build` | Build production vào `./dist/` |
| `npm run deploy` | Build và deploy lên Cloudflare qua Wrangler |
