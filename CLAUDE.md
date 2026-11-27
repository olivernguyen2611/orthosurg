# OrthoSurg — hướng dẫn cho Claude

Web app (PWA) dạy nguyên lý và kỹ thuật kết hợp xương (KHX) cơ bản theo AO cho bác sĩ nội trú, bằng ca bệnh tương tác và bàn mổ 3D. Kế hoạch đầy đủ: `docs/plan.md`. Ca mẫu đầu tiên: `docs/ca-weber-b.md`.

## Mục tiêu học (người học phải làm được)
1. Chọn kiểu vững (tuyệt đối / tương đối) cho một thể gãy và giải thích.
2. Chọn phương tiện và chức năng (ép, trung hòa, nâng đỡ, bắc cầu, néo ép).
3. Nêu đúng thứ tự các bước chính của ca kinh điển.
4. Nhận ra lỗi kỹ thuật trên phim sau mổ.

## Công nghệ
- Giao diện: React + TypeScript + Vite, Tailwind, shadcn/ui, i18next (Việt/Anh).
- 3D (từ GĐ 1): React Three Fiber + drei, three-mesh-bvh, manifold-3d (Web Worker), gltf-transform.
- 2D: Konva. Dữ liệu: Dexie, ts-fsrs, Fuse.js. Kiểm thử: Vitest, Playwright.
- Không có backend. Deploy: GitHub Pages + Actions, HashRouter, vite-plugin-pwa.
- Repo GitHub: **`olivernguyen2611/orthosurg`** (chữ thường). Pages ở `https://olivernguyen2611.github.io/orthosurg/`, nên `base` của Vite khi build là `/orthosurg/` (đúng chữ thường).
- Script trên PC: Python (tools/). FEBio chỉ ở GĐ 6.

## Quy ước
- **Lưu file:** mọi file của app nằm trong `D:\OrthoSurg`. Dữ liệu nặng (CT, STL gốc, file Slicer/Blender, kết quả FEBio) để trong `data/`, và `data/` nằm trong `.gitignore` — không bao giờ commit.
- **Nội dung tách khỏi code:** JSON/Markdown trong `content/`. Trường chung: `id`, `version`, `updatedAt`, `sources[]`, `status` (`draft` | `reviewed`), văn bản song ngữ `{ vi, en }` có bản `short` (rút gọn) và `detail` (chi tiết). Chế độ học chỉ hiện nội dung `reviewed`.
- File 3D/FEA nặng không nhúng vào JSON; JSON chỉ trỏ đường dẫn (models/*.glb).
- **Thông số implant:** ở `content/implants/*.json` (đơn vị mm), dùng để app tự sinh hình 3D. Mảng `estimated` của mỗi implant liệt kê tên các trường là giá trị thiết kế tạm (không có số công bố), chỉ ảnh hưởng hình dáng, không dùng cho tiêu chí chấm. `toVerify` là các điểm cần xác minh.
- **Chuyên môn:** Claude soạn nháp từ nguồn công khai, ghi nguồn, đánh dấu "CẦN XÁC MINH" chỗ chưa chắc; người dùng duyệt. Không chép nguyên văn. Hình AO Surgery Reference được phép dùng phi lợi nhuận, kèm dòng nguồn (email cho phép lưu ở `docs/licenses/ao-permission.md`, chỉ trên máy, không commit). Giấy phép các nguồn khác (Visible Human CC BY 4.0…) lưu trong `docs/licenses/`. Implant tự sinh hình, không dùng CAD của hãng. Chỉ dùng CT/phim đã ẩn danh.
- **Giao diện:** 5 tab Học · Ca bệnh · Bàn mổ 3D · Ôn tập · Tra cứu; nút Việt/Anh, Rút gọn/Chi tiết, dark mode. Vùng chạm ≥ 44 pt. Chạy tốt trên iPhone/iPad.
- **Git:** commit nhỏ, message tiếng Việt.
- **Làm việc:** từng bước, dừng chờ người dùng duyệt. Ý mới ngoài giai đoạn hiện tại ghi vào backlog, không chèn vào.

## Cấu trúc thư mục
```
content/      bài học, implant, kỹ thuật, đường mổ, ca, quiz (JSON/MD)
models/       xương GLB, kết quả FEA đã chuyển đổi
febio/        mẫu .feb (không deploy)
tools/        script Python chạy trên PC
data/         dữ liệu nặng, KHÔNG commit (CT, STL gốc, Slicer/Blender, FEBio)
docs/         kế hoạch, ca nháp, giấy phép
src/features/ learn, cases, workbench3d, review, lookup
src/lib/      content, progress, i18n, mesh, fea-io
```

## Lệnh
- `npm run dev` — chạy localhost (mở cho mạng LAN để iPad/iPhone cùng Wi-Fi truy cập qua IP của PC).
- `npm run build` — build bản tĩnh (loại hẳn nội dung `draft`).
- `npm test` — Vitest: kiểm schema nội dung và khóa vi/en của file dịch.

- Deploy: push lên `main` → GitHub Actions (`.github/workflows/deploy.yml`) chạy `npm test`, build, đưa lên https://olivernguyen2611.github.io/orthosurg/.

## Đã xong
- **GĐ 0 · Nền móng** (2026-11-27): repo, khung 5 tab (HashRouter), i18n vi/en, 3 nút Việt/Anh · Rút gọn/Chi tiết · Sáng/Tối/Theo máy (lưu localStorage), schema nội dung (`src/lib/content/`), bài mẫu M1 (draft), Vitest, deploy Pages. Đã thử trên PC và iPad.

## Giai đoạn hiện tại: GĐ 1 · Bàn mổ 3D cơ bản
Nhập STL, cắt ổ gãy, kéo mảnh, đặt K-wire, nẹp và vít, đo, giả lập C-arm. Chi tiết: `docs/plan.md`, mục "Bàn mổ 3D" (công cụ, thư viện) và bảng cách thao tác (ngón tay, Pencil, chuột).
Xong khi: dựng được ca Weber B trên iPad; chiều dài vít đo trong app khớp với đo trong 3D Slicer.
Tiếp theo: GĐ 2 · Mổ theo từng thì: ca Weber B.
