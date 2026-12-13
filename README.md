# SOLÉNE — Landing Page Skincare & Beauty

Landing page thương mại điện tử (concept) cho thương hiệu mỹ phẩm **SOLÉNE**, được làm theo mẫu thiết kế trên Dribbble: hero “The softness your skin deserves”, lưới sản phẩm, trang giỏ hàng, trang thanh toán và trang quản trị CRUD sản phẩm.

## Tính năng

- **Trang chủ:** header, hero, accordion lợi ích, lưới sản phẩm (mặc định hiện 3, bấm **XEM THÊM** để xem hết), section hồng “Experience a pure way to love your skin”, mục Product Experience, footer newsletter
- **Yêu thích:** bấm tim trên card để đánh dấu sản phẩm yêu thích
- **Giỏ hàng:** thêm/xóa món, tăng–giảm số lượng, tạm tính — giỏ được **lưu trên trình duyệt** (`localStorage`), reload trang không bị mất
- **Thanh toán:** form giao hàng, chọn shipping (Standard/Express), thanh toán thẻ hoặc COD, đặt hàng thành công hiện mã đơn — tiền tính như sau:
  - Thuế **VAT 10%** trên tạm tính (hằng số `TAX_RATE` trong `src/CheckoutPage.jsx`, đổi % thuế chỉ sửa 1 dòng)
  - Ship Standard $6.95 (**miễn phí** khi đơn ≥ $75), Express $14.95
  - Tổng = tạm tính + ship + thuế
- **Admin** (nút `ADMIN` trên header, demo chưa có đăng nhập): thêm / sửa / xóa sản phẩm (tên, giá, ảnh chọn từ thư viện hoặc dán URL, đánh dấu nổi bật) — thay đổi cập nhật ngay ở trang bán và được lưu trên trình duyệt

## Công nghệ

- React 19 + Vite 6
- Tailwind CSS v4 (`@tailwindcss/vite`)
- lucide-react (icons)
- Chưa dùng router/backend: chuyển trang shop/giỏ/checkout/admin bằng state, dữ liệu demo lưu ở `localStorage`

## Cách chạy

Cần Node.js 18+.

```bash
npm install
npm run dev
```

Mặc định mở http://localhost:5173.

> Lưu ý trên Windows: nếu thư mục dự án chứa dấu `&` (ví dụ `cloneLandingPageSkincare & Beauty`), `npm run dev`/`npm run build` có thể lỗi khi gọi qua cmd. Cách chạy trực tiếp:
>
> ```powershell
> node .\node_modules\vite\bin\vite.js --host 127.0.0.1 --port 5173
> ```

Lệnh khác:

```bash
npm run build     # build production vào thư mục dist/
npm run preview   # xem thử bản build
```

## Cấu trúc thư mục

```
public/images/     Ảnh sản phẩm, hero, người mẫu (thay ảnh thật: ghi đè đúng tên file)
src/
  App.jsx          Trang chủ + header/footer + điều phối giỏ hàng
  CartPage.jsx     Trang giỏ hàng
  CheckoutPage.jsx Trang thanh toán (thuế VAT + shipping)
  AdminPage.jsx    Trang quản trị CRUD sản phẩm
  data.js          Danh sách sản phẩm mặc định + định dạng tiền
  index.css        Font (Playfair Display + Manrope), theme màu plum/hồng
```

Dữ liệu trên trình duyệt được lưu dưới 2 khóa `localStorage`:

- `solene-cart-v1` — giỏ hàng
- `solene-products-v1` — danh sách sản phẩm (đã sửa ở admin)

## Lưu ý

- Đây là bản **demo giao diện**: thanh toán giả lập (không xử lý thẻ thật), admin không có đăng nhập, dữ liệu chỉ nằm trên một trình duyệt.
- Ảnh hero được cắt từ shot mẫu Dribbble, các ảnh còn lại lấy từ Unsplash — chỉ phù hợp mục đích học tập/portfolio. Muốn bán thật, hãy thay bằng ảnh sản phẩm của bạn trong `public/images/`.
