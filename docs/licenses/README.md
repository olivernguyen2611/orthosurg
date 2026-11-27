# Giấy phép và nguồn dữ liệu

Thư mục này lưu giấy phép gốc của từng nguồn dữ liệu bên ngoài mà app dùng. Màn hình "Nguồn & Giấy phép" trong app sẽ lấy thông tin từ đây.

| File | Nguồn | Giấy phép | Commit? |
| --- | --- | --- | --- |
| `visible-human.txt` | README gốc của bộ mô hình Visible Human (Center for Orthopaedic Biomechanics, University of Denver), doi: [10.56902/COB.vh.2022.0](https://doi.org/10.56902/COB.vh.2022.0) | CC BY 4.0 | Có |
| `ao-permission.md` | Email AO Alliance cho phép dùng hình AO Surgery Reference phi lợi nhuận | Cho phép riêng | **Không** (đã đưa vào `.gitignore`, chỉ giữ trên máy) |

## Visible Human (CC BY 4.0)

- Giữ nguyên file README gốc đi kèm bộ dữ liệu tại `visible-human.txt`, không sửa nội dung.
- Mọi file xương dựng từ bộ này (STL, GLB) phải ghi nguồn trong app, và trích 2 bài báo mà README yêu cầu:
  - Andreassen TE et al. *Three-dimensional lower extremity musculoskeletal geometry of the Visible Human Female and Male.* Scientific Data, 2022. doi: [10.1038/s41597-022-01905-2](https://doi.org/10.1038/s41597-022-01905-2)
  - Andreassen TE et al. *An Automated Process for 2D and 3D Finite Element Overclosure and Gap Adjustment using Radial Basis Function Networks.* arXiv, 2022. doi: [10.48550/arXiv.2209.06948](https://doi.org/10.48550/arXiv.2209.06948)
- CC BY 4.0 yêu cầu ghi rõ nếu đã chỉnh sửa (ví dụ: giảm tam giác, cắt ổ gãy, chuyển sang GLB).
- File STL gốc để trong `data/` (không commit); chỉ GLB đã xử lý vào `models/`.

## AO Surgery Reference

- Điều kiện: dùng phi lợi nhuận, ghi nguồn và đặt link về đúng trang gốc của hình.
- Dòng nguồn: "AO Surgery Reference, surgeryreference.aofoundation.org" + link trang gốc.
- Email gốc chỉ lưu trên máy tại `docs/licenses/ao-permission.md`.
