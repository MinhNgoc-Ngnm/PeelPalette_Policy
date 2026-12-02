# PeelPalette · Privacy Policy & Terms

Trang Chính sách quyền riêng tư và Điều khoản sử dụng (Tiếng Việt / English) của app iOS **PeelPalette**.

- `index.html`: Chính sách quyền riêng tư (dùng cho Privacy Policy URL trên App Store Connect)
- `terms.html`: Điều khoản sử dụng
- Nội dung: `src/content.ts` (quyền riêng tư, `CONFIG`) và `src/terms.ts` (điều khoản)
- Chọn ngôn ngữ qua `?lang=vi` hoặc `?lang=en`

```bash
yarn install
yarn dev      # chạy thử
yarn build    # xuất ra dist/
```

Mỗi lần đẩy lên nhánh `master`, GitHub Actions build và đăng lên GitHub Pages
(`.github/workflows/deploy.yml`). Cần bật **Settings → Pages → Source: GitHub Actions** trong repo một lần.
