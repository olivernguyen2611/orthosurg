# OrthoSurg — Kế hoạch app Học Kết hợp xương cơ bản

Nov 27, 2026 · @Việt Tiến

## Mục tiêu và phạm vi

OrthoSurg là một web app tách riêng khỏi app chấn thương chỉnh hình, dạy nguyên lý và kỹ thuật kết hợp xương (KHX) cơ bản theo AO, bằng ca bệnh tương tác và một bàn mổ 3D (mô hình xương STL, tạo ổ gãy, đặt nẹp vít, mổ theo từng thì). App mới dùng chung nền móng kỹ thuật và quy ước nội dung đã chốt cho app kia.

Học xong, người học phải làm được 4 việc:

1. Chọn đúng kiểu vững cho một thể gãy (vững tuyệt đối hay tương đối) và giải thích được lý do.
2. Chọn đúng phương tiện và chức năng của nó (ép, trung hòa, nâng đỡ, bắc cầu, néo ép).
3. Nêu đúng thứ tự các bước kỹ thuật chính của những ca kinh điển.
4. Nhận ra lỗi kỹ thuật trên phim sau mổ.

**Bản đầu tiên có:** phần nguyên lý chung, thư viện phương tiện, 6 ca kinh điển, và bàn mổ 3D có chế độ mổ KHX theo từng thì (đọc STL, cắt ổ gãy, nắn, đặt nẹp vít, C-arm ảo).

**Bản đầu chưa có:** mọi phần FEA (xem ứng suất, nối với FEBio; để giai đoạn cuối), VR, đọc CT/MRI, thang điểm, logbook và chế độ tra nhanh lúc đang mổ.

Người học là bác sĩ nội trú (BSNT). Bạn duyệt nội dung chuyên môn; Claude soạn nháp từ nguồn công khai và cùng bạn viết code.

## Lấy gì từ app chấn thương chỉnh hình

App chấn thương chỉnh hình mới có bản kế hoạch, chưa có code. Vì vậy "lấy qua" ở đây là lấy các quyết định và schema đã chốt. Còn phần nội dung về phương tiện và đường mổ thì nên viết một lần theo định dạng chung, để sau này cả hai app cùng đọc được.

| Thành phần | Xử lý | Ghi chú cho app mới |
| --- | --- | --- |
| PWA: React + TypeScript + Vite, Tailwind, shadcn/ui | Giữ | Giữ nguyên như app kia |
| GitHub Pages + GitHub Actions, HashRouter, vite-plugin-pwa | Giữ | Làm repo mới riêng |
| CLAUDE.md, Claude Code GitHub Action (giao việc bằng issue từ iPhone) | Giữ | Thêm: Claude Code chạy trên PC cho phần 3D/FEA; chạy thử cục bộ trước khi deploy |
| Song ngữ Việt/Anh (i18next), thuật ngữ song ngữ | Giữ |  |
| Nút chuyển Rút gọn / Chi tiết | Giữ | Rút gọn = ý chính cần nhớ; chi tiết = cơ chế, bằng chứng, nguồn |
| Dark mode, cỡ chữ điều chỉnh được | Giữ |  |
| Nội dung trong file JSON/Markdown tách khỏi code (version, ngày, nguồn, trạng thái nháp/đã duyệt) | Giữ | Thêm loại nội dung "ca bệnh" và "cảnh 3D" |
| Dexie (IndexedDB), xuất/nhập JSON | Giữ | Lưu tiến độ học, lịch ôn, cảnh 3D đã dựng |
| Quiz + flashcard (ts-fsrs), tìm kiếm (Fuse.js) | Giữ, nâng lên thành lõi |  |
| 3D: React Three Fiber + drei, gltf-transform | Giữ, thành trọng tâm | Thêm đọc STL, cắt lưới (manifold-3d), hiển thị ứng suất |
| Viewer X-quang + lên kế hoạch trên phim (Konva) | Giữ | Dùng cho ca bệnh, song song với kế hoạch trên 3D |
| Thư viện implant, đường mổ | Giữ cấu trúc | Thêm mô hình 3D tự dựng cho mỗi loại implant |
| Phân loại AO/OTA 2018 | Dùng một phần | Chỉ mã và mô tả cho mỗi ca, không làm cây phân loại đầy đủ |
| Quy tắc bản quyền và dữ liệu mở (Z-Anatomy, BodyParts3D, TCIA…) | Giữ nguyên | Xem mục Bản quyền |
| Học đọc CT/MRI (NiiVue) | Bỏ | Để ở app kia; 3D Slicer dùng ngoài app để dựng STL từ CT |
| Thang điểm (ISS, MESS, Gustilo, QuickDASH…) | Bỏ | Không phục vụ mục tiêu học KHX |
| Logbook ca mổ, minh họa cho bệnh nhân | Bỏ |  |
| Yêu cầu ≤ 3 chạm khi đang mổ | Bỏ | App dùng để học lúc rảnh |

## Người học và lộ trình học

App dành cho người mới học KHX và được dùng lúc rảnh, không dùng trong phòng mổ. Nên ưu tiên các phiên học ngắn trên iPhone (một bài hoặc một ca mỗi lần). Phần lên kế hoạch trên phim thì làm trên iPad hoặc PC, vì màn hình lớn dễ đặt nẹp vít hơn.

Lộ trình đề xuất, đi theo đúng thứ tự tư duy khi chuẩn bị một ca mổ:

1. **Nguyên lý**: 4 nguyên tắc AO, vững tuyệt đối và vững tương đối, liền xương kỳ đầu và liền qua can xương.
2. **Phương tiện và chức năng**: mỗi loại nẹp, vít, đinh làm nhiệm vụ gì về mặt cơ học.
3. **Kỹ thuật nền**: vít ép mảnh (lag screw), ép qua lỗ nẹp động, uốn nẹp, cố định tạm, kiểm tra bằng C-arm.
4. **Ca kinh điển**: áp dụng 1–3 vào từng thể gãy cụ thể.
5. **Tự lên kế hoạch và tìm lỗi**: đặt nẹp vít trên phim trước mổ, tìm lỗi trên phim sau mổ.
6. **Ôn lặp lại**: flashcard và quiz theo lịch FSRS.

Mỗi ca kinh điển liên kết ngược về bài nguyên lý nó dựa vào. Khi chọn sai, app chỉ thẳng về bài cần ôn.

## Cấu trúc nội dung

Nội dung chia thành 6 module. Module 5 (ca kinh điển) là nơi nối tất cả lại: mỗi ca dùng bài nguyên lý, phương tiện, đường mổ và cảnh 3D của riêng nó.

| Module | Nội dung | Hình thức |
| --- | --- | --- |
| M1 Nguyên lý AO | 4 nguyên tắc; vững tuyệt đối và tương đối; liền xương kỳ đầu và qua can xương; thuyết biến dạng (strain) của Perren | Bài ngắn + hình động + cảnh 3D minh họa |
| M2 Chức năng phương tiện | Ép, trung hòa (bảo vệ), nâng đỡ, bắc cầu, néo ép; vít vỏ, vít xốp, vít khóa, vít ép mảnh; đinh nội tủy; K-wire; cố định ngoài | Thẻ + sơ đồ lực + mô hình 3D xoay được |
| M3 Kỹ thuật nền | Vít ép mảnh (lỗ trượt, lỗ ren); ép qua lỗ nẹp động; uốn nẹp; kẹp nắn; cố định tạm bằng K-wire; kiểm tra bằng C-arm | Từng bước có hình, làm thử trên bàn mổ 3D |
| M4 Đường mổ | Đường vào cho từng ca: mốc, các lớp, mặt phẳng an toàn, cấu trúc nguy hiểm | Sơ đồ vẽ mới + lớp giải phẫu 3D (nếu có mô hình mở) |
| M5 Ca kinh điển | 6 ca ở bảng dưới | Ca tương tác từng bước + cảnh 3D + phim X-quang |
| M6 Biến chứng và lỗi kỹ thuật | Lỏng vít, gãy nẹp, can lệch, khớp giả, nhiễm trùng; mỗi lỗi nối với nguyên lý bị vi phạm | Bài tập tìm lỗi trên phim và trên mô hình ứng suất |

Mỗi bài mở đầu bằng 2–3 mục tiêu học. Phần cơ sinh học sâu của M1–M2 đặt link sang bài tương ứng trên OSapp thay vì làm lại.

Bộ 6 ca đề xuất, mỗi ca dạy một nguyên lý khác nhau. Mã AO cần bạn xác minh lại khi duyệt.

| Ca | Mã AO | Nguyên lý chính | Phương tiện |
| --- | --- | --- | --- |
| Gãy mắt cá ngoài Weber B | 44B | Vững tuyệt đối | Vít ép mảnh + nẹp trung hòa |
| Gãy thân hai xương cẳng tay | 2R2 / 2U2 | Vững tuyệt đối | Nẹp ép 3.5 |
| Gãy đầu dưới xương quay | 2R3 | Nâng đỡ | Nẹp khóa mặt gan tay |
| Gãy ngang xương bánh chè | 34 | Néo ép | K-wire + chỉ thép |
| Gãy thân xương chày | 42 | Vững tương đối | Đinh nội tủy có chốt |
| Gãy liên mấu chuyển xương đùi | 31A | Vững tương đối, chịu tải | PFNA hoặc DHS (dùng lại mô hình FEA PFNA của bạn) |

## Tính năng và màn hình

App có 5 tab, cộng ô tìm kiếm chung: **Học · Ca bệnh · Bàn mổ 3D · Ôn tập · Tra cứu**.

- **Học**: lộ trình M1–M6. Mỗi bài gồm phần rút gọn, phần chi tiết, hình động và nút "Mở trên bàn mổ 3D", kết thúc bằng 3–5 câu kiểm tra.
- **Ca bệnh**: chuỗi quyết định từng bước. Xem phim, phân loại AO, chọn kiểu vững, chọn phương tiện, sắp xếp các bước mổ, đặt nẹp vít trên mô hình 3D, rồi xem phim sau mổ để tìm lỗi. Có phản hồi sau mỗi bước, chọn sai thì được dẫn về bài liên quan.
- **Bàn mổ 3D**: không gian làm việc tự do với xương và implant (xem mục riêng ngay dưới).
- **Ôn tập**: flashcard và quiz theo lịch FSRS, sinh từ nội dung đã duyệt. Có thống kê câu hay sai.
- **Tra cứu**: thư viện implant, dụng cụ, đường mổ. Đây là phần phụ, lấy từ nội dung các module.
- **Tiến độ**: mức hoàn thành theo module và theo ca, lưu trong trình duyệt, có xuất/nhập JSON.

Về thiết bị: iPhone dùng để học, làm quiz và xem 3D. Thao tác 3D chi tiết (cắt, đặt vít, đo) nên làm trên iPad hoặc PC.

## Bàn mổ 3D

Bàn mổ 3D chạy ngay trong trình duyệt, dùng three.js (React Three Fiber). Các phép cắt xương chạy bằng thư viện manifold-3d (WebAssembly) trong một Web Worker riêng, nên giao diện không bị đứng khi đang cắt.

| Nhóm công cụ | Làm được gì | Thư viện |
| --- | --- | --- |
| Nhập mô hình | STL (binary/ASCII), OBJ, PLY, glTF/GLB; đơn vị mm; kiểm tra lưới kín, sửa lỗi nhỏ, giảm số tam giác; lưu nội bộ dạng GLB cho nhẹ | three.js loaders, manifold-3d, gltf-transform |
| Tạo ổ gãy | Cắt bằng mặt phẳng (ngang, chéo), mặt xoắn, mảnh cánh bướm, nhiều mảnh; có mẫu dựng sẵn theo nhóm AO | manifold-3d (boolean) |
| Nắn chỉnh | Kéo, xoay từng mảnh; hiện di lệch (mm) và gập góc (°) so với vị trí giải phẫu | TransformControls |
| Đặt implant | Nẹp sinh theo tham số (số lỗ, chiều dài), áp theo mặt xương; vít vỏ, xốp, khóa, ép mảnh; đinh nội tủy, K-wire, chỉ thép | three-mesh-bvh (dò bề mặt) |
| Vít thông minh | Tự đo chiều dài tới vỏ đối diện, cảnh báo vít lồi quá vỏ hoặc vào khớp, đếm số vỏ xương mỗi bên ổ gãy | three-mesh-bvh |
| Đo đạc | Khoảng cách, góc, chiều dài làm việc của nẹp (working length), tỷ lệ nẹp/xương | tự viết |
| Giả lập C-arm | Xem thẳng/nghiêng theo phép chiếu trực giao, xương bán trong suốt để kiểm tra vị trí vít như trên màn hình C-arm | three.js |
| Xem ứng suất | Để giai đoạn cuối: tô màu von Mises, chuyển vị, biến dạng tại khe gãy; thang màu có chú thích; bật tắt từng mảnh và implant | shader tự viết (xem mục FEA) |
| Lưu và xuất | Lưu cảnh (scene) thành JSON; xuất bộ xương + implant ra STL/GLB để đưa vào FEBio Studio chia lưới | three.js exporters |

Nguồn mô hình xương: STL bạn tự dựng bằng 3D Slicer từ CT đã ẩn danh, hoặc mô hình mở có giấy phép rõ (BodyParts3D, Z-Anatomy). Implant do app tự sinh theo loại chung, không dùng file CAD của hãng.

## Mổ KHX trên 3D theo từng thì

Chế độ mổ biến bàn mổ 3D thành một ca mổ có trình tự. Người học làm lần lượt từng thì giống như mổ thật, app nhận xét sau mỗi thì và chấm điểm khi kết thúc.

1. **Lập kế hoạch:** xem phim và mô hình 3D, chọn nguyên lý cố định, chọn loại và cỡ implant.
2. **Đường vào:** chọn đường mổ, bộc lộ ổ gãy. Bản đầu chỉ có xương, các vùng nguy hiểm (thần kinh, mạch máu) vẽ thành vùng màu đơn giản. Lớp cơ, thần kinh, mạch máu thật từ Z-Anatomy để sau.
3. **Nắn chỉnh:** dùng kẹp nắn ảo kéo, xoay từng mảnh. App hiện di lệch và gập góc còn lại so với ngưỡng chấp nhận của ca.
4. **Cố định tạm:** đặt K-wire (điểm vào, hướng) sao cho không chắn chỗ đặt nẹp.
5. **Đặt nẹp:** chọn chiều dài và số lỗ, áp và uốn theo mặt xương, căn vị trí so với ổ gãy.
6. **Khoan và bắt vít:** chọn lỗ, chỉnh hướng khoan, chọn mũi khoan đúng cỡ (lỗ trượt, lỗ ren cho vít ép mảnh), đo sâu, chọn chiều dài vít, theo đúng thứ tự (vít ép trước, vít khóa sau).
7. **Kiểm tra C-arm:** chụp thẳng và nghiêng ảo để tìm vít quá dài, vít vào khớp, nẹp lệch.
8. **Kết thúc:** điểm và nhận xét theo từng thì, so với cách làm mẫu, kèm số lần chụp C-arm, số lần khoan lại và thời gian. Mô mềm được ẩn để xoay quanh xem riêng cấu trúc cố định. Lượt mổ được lưu để xem lại hoặc mổ lại.

Có ba chế độ: **có hướng dẫn** (gợi ý ở mỗi thì), **tự do** (không gợi ý, chỉ chấm cuối) và **thi** (tính giờ, không hoàn tác). Mỗi ca có danh sách thì mổ, mỗi thì gồm thao tác được phép, tiêu chí chấm và ngưỡng do bạn đặt khi duyệt ca. Cách thao tác xem bảng dưới.

**Cách thao tác:** app hỗ trợ song song ngón tay, Apple Pencil và chuột. Mặc định là **Tự động**: app nhận diện loại đầu vào theo từng lần chạm (Pointer Events, trường `pointerType`) và đổi gợi ý trên màn hình cho phù hợp. Trên thanh công cụ có nút chọn **Tự động · Tay · Pencil · Chuột** để khóa một kiểu, và lựa chọn được lưu theo từng thiết bị.

| Việc cần làm | Ngón tay | Apple Pencil (+ ngón tay) | Chuột |
| --- | --- | --- | --- |
| Xoay, dịch, phóng to camera | 1 ngón xoay, 2 ngón dịch và phóng to | Ngón tay điều khiển camera, Pencil không đụng camera | Chuột phải xoay, chuột giữa dịch, cuộn để phóng to |
| Chọn mảnh xương, implant | Chạm | Chạm bằng Pencil | Nhấp chuột trái |
| Kéo, xoay mảnh khi nắn | Tay cầm (gizmo) cỡ lớn, chạm giữ rồi kéo | Kéo trực tiếp, chính xác hơn | Kéo chuột trái, giữ Shift để khóa theo trục |
| Đặt điểm khoan, điểm vào K-wire | Chạm giữ, có kính lúp phóng to chỗ ngón tay che | Chạm đúng điểm; xem trước khi rê Pencil (nếu máy hỗ trợ hover) | Nhấp; xem trước khi rê chuột |
| Chỉnh hướng khoan | Kéo vòng chỉnh góc, có nút tinh chỉnh ±1° | Nghiêng theo hướng kéo Pencil | Kéo, hoặc phím mũi tên ±1° |
| Vẽ mặt cắt ổ gãy | Chọn mẫu có sẵn rồi chỉnh | Vẽ đường gãy trực tiếp lên xương | Nhấp các điểm trên đường gãy |
| Xác nhận, hoàn tác | Nút lớn trên màn hình | Nút trên màn hình | Enter, Ctrl/Cmd+Z, phím tắt cho từng dụng cụ |

Trong code có một lớp nhập liệu chung: mọi thao tác thô được đổi thành hành động (xoay camera, chọn, kéo, đặt điểm, xác nhận) trước khi tới các dụng cụ mổ. Nhờ đó dụng cụ không cần biết đang dùng thiết bị gì, và thêm kiểu nhập mới không phải sửa dụng cụ. Vùng chạm tối thiểu 44 pt.

## FEA và FEBio (để giai đoạn cuối)

Phần này chưa làm ở giai đoạn hiện tại, chỉ ghi lại để tới lượt thì không phải tính lại từ đầu. Bàn mổ 3D chỉ cần chừa sẵn đường nối: xuất được STL và lưu cảnh theo cấu trúc rõ ràng, để sau này gắn FEBio vào mà không phải sửa lại.

FEBio cứ chạy trên PC, app chỉ đọc và hiển thị kết quả. Không cần biên dịch ngược, vì mã nguồn FEBio công khai và từ bản 2.9 theo giấy phép MIT ([FEBio trên GitHub](https://github.com/febiosoftware/FEBio)). App được lấy mã gốc về dùng, miễn giữ thông báo giấy phép trong màn hình "Nguồn & Giấy phép".

**Lấy gì từ mã FEBio:**

- **Lấy ngay:** cấu trúc file đầu vào `.feb` (XML: nút, phần tử, vật liệu, tiếp xúc, điều kiện biên, tải) và cách đọc file kết quả `.xplt`. Viết lại thành bộ đọc TypeScript nhỏ trong app, hoặc một script Python chuyển đổi chạy trên PC.
- **Lấy có chọn lọc:** công thức vật liệu đàn hồi tuyến tính và neo-Hookean, cách tính ứng suất von Mises. Dùng cho bộ giải nhỏ ở mức 3 bên dưới.
- **Không lấy:** toàn bộ bộ giải phi tuyến. Nó quá lớn, phụ thuộc thư viện giải tuyến tính, và quá nặng để chạy trên iPhone.

**Quy trình đưa một mô hình FEBio vào app:**

1. Dựng cảnh trên bàn mổ 3D (xương, ổ gãy, implant), xuất ra STL.
2. Chia lưới và đặt vật liệu, tiếp xúc, tải trong FEBio Studio, hoặc để Claude Code sinh file `.feb` từ mẫu có sẵn.
3. Claude Code chạy FEBio trên PC bằng dòng lệnh, kiểm tra hội tụ.
4. Script chuyển `.xplt` thành GLB kèm giá trị theo từng nút (von Mises, chuyển vị), để cạnh nội dung ca bệnh.
5. App tô màu ngay trên mọi thiết bị, kể cả iPhone.

**Các mức FEA trong app, làm dần:**

| Mức | Chạy ở đâu | Người học làm được gì | Giai đoạn |
| --- | --- | --- | --- |
| 1. Kết quả tính sẵn | FEBio trên PC, app chỉ hiển thị | Xem ứng suất của một cấu hình cố định | GĐ 6 |
| 2. Biến thể tính sẵn | FEBio chạy hàng loạt nhiều cấu hình | Kéo thanh trượt (chiều dài nẹp, số vít, khe gãy), thấy ứng suất thay đổi tức thì | GĐ 6 |
| 3. Bộ giải nhỏ trong trình duyệt | WebAssembly, đàn hồi tuyến tính, lưới thô | Tự đặt nẹp vít bất kỳ rồi xem ứng suất gần đúng (định tính) | sau GĐ 6 |
| 4. Gửi FEBio từ app | Bản app cài đặt (Tauri) hoặc server nhỏ trên PC | Chạy mô hình thật từ giao diện app (không dùng được trên iPhone) | Tuỳ chọn |

Mức 3 phải ghi rõ là mô hình giản lược, và được kiểm chứng bằng cách so với FEBio trên cùng một mô hình trước khi đưa vào bài học. Mô hình PFNA bạn đang làm là ca mẫu tốt cho cả mức 1 và việc kiểm chứng này.

## Mô hình dữ liệu

Mọi loại nội dung có chung các trường: `id`, `version`, `updatedAt`, `sources[]`, `status` (nháp / đã duyệt), và văn bản song ngữ `{vi, en}` có bản rút gọn và bản chi tiết. Chế độ học chỉ hiện nội dung đã duyệt.

| Thực thể | Trường chính |
| --- | --- |
| Lesson (bài học) | module, tiêu đề, nội dung, hình, `sceneId?`, liên kết tới các bài khác |
| ImplantType | loại, chức năng cơ học, tham số sinh hình 3D (đường kính, chiều dài, bước lỗ), chỉ định, lỗi hay gặp |
| Technique | các bước theo thứ tự, dụng cụ mỗi bước, điểm dễ sai |
| Approach (đường mổ) | mốc, các lớp, mặt phẳng an toàn, cấu trúc nguy hiểm |
| Case (ca bệnh) | mã AO, phim trước/sau mổ, `sceneId`, chuỗi `DecisionStep[]`, danh sách lỗi trong phim sau mổ |
| DecisionStep | câu hỏi, lựa chọn, đáp án, phản hồi cho từng lựa chọn, liên kết bài cần ôn |
| Scene (cảnh 3D) | file xương GLB, định nghĩa ổ gãy (các mặt cắt), vị trí từng mảnh, implant đã đặt, `fieldId?` |
| FieldResult (kết quả FEA) | nguồn (file .feb gốc), đại lượng (von Mises, chuyển vị), đơn vị, giá trị theo nút, tham số biến thể |
| QuizItem | loại câu, đề, đáp án, giải thích, liên kết nguồn |
| Progress (lưu trong máy) | bài đã học, ca đã làm, lịch FSRS, cảnh 3D tự dựng |

File 3D và kết quả FEA nặng nên không để trong JSON. Chúng nằm thành file GLB/nhị phân riêng, và JSON chỉ trỏ đường dẫn tới.

## Công nghệ và kiến trúc

App là web app (PWA), không có backend, và được phát triển, thử nghiệm ngay trên PC của bạn: chạy \`npm run dev\` rồi mở localhost trong Chrome. iPad và iPhone cùng Wi-Fi mở được qua địa chỉ IP của PC. Riêng tính năng cần HTTPS (cài ra màn hình chính) thì thử trên bản GitHub Pages. GitHub Pages chỉ dùng khi cần mở app lúc ra ngoài. Phần nặng (dựng STL từ CT, sau này là giải FEA) cũng chạy trên PC, kết quả lưu thành file tĩnh.

*Sơ đồ kiến trúc (dạng chữ):* PC của bạn (làm và chạy thử cục bộ): Claude Code + app chạy localhost; Claude Code điều khiển 3D Slicer (CT ẩn danh → phân đoạn → STL xương), Blender (dọn lưới, giảm tam giác, xuất GLB), FEBio + FEBio Studio (để giai đoạn cuối: giải FEA, .xplt → script → GLB có màu). PC → push → Repo GitHub (code + nội dung, models/ GLB) → deploy → App PWA (iPhone, iPad, Mac, PC).

Claude Code làm việc trên PC, điều khiển các phần mềm 3D và FEBio, rồi đẩy kết quả lên GitHub. App trên iPhone chỉ tải về để hiển thị.

- **Giao diện:** React + TypeScript + Vite, Tailwind, shadcn/ui, i18next.
- **3D:** three.js qua React Three Fiber + drei; three-mesh-bvh (dò bề mặt, đo vít); manifold-3d WebAssembly trong Web Worker (cắt ổ gãy); gltf-transform (nén GLB, dùng cả ở script trên PC).
- **2D:** Konva cho phim X-quang và lên kế hoạch trên phim.
- **Dữ liệu:** Dexie (IndexedDB), ts-fsrs, Fuse.js.
- **Script trên PC (Python):** đọc `.xplt` → GLB có giá trị theo nút; sinh `.feb` từ mẫu; chạy FEBio hàng loạt cho các biến thể.
- **Đóng gói (để sau):** Tauri hoặc Electron, biến cùng bộ code thành app cài trên Windows. Chỉ làm khi cần gọi FEBio trực tiếp từ app hoặc đọc ghi file tự do.
- **Kiểm thử:** Vitest cho logic (đo, sinh implant, đọc file); Playwright cho giao diện, chụp màn hình cảnh 3D để so sánh.

Cấu trúc thư mục đề xuất:

```
content/      bài học, implant, kỹ thuật, đường mổ, ca, quiz (JSON/MD)
models/       xương GLB, kết quả FEA đã chuyển đổi
febio/        mẫu .feb, file gốc của từng mô hình (không deploy)
tools/        script Python chạy trên PC
src/features/ learn, cases, workbench3d, review, lookup
src/lib/      content, progress, i18n, mesh, fea-io
CLAUDE.md
```

## Phần mềm trên máy có MCP

Claude Code cài trên PC là trung tâm. Nó đọc và sửa file, chạy lệnh trực tiếp, nên Git, Node, Python và FEBio không cần MCP. MCP chỉ cần cho các phần mềm có giao diện đang mở (Blender, 3D Slicer…).

| Phần mềm | Dùng để | MCP | Mức cần |
| --- | --- | --- | --- |
| [Blender](https://github.com/ahujasid/blender-mcp) | Dọn lưới STL, giảm tam giác, dựng mô hình implant, xuất GLB, render hình minh họa | blender-mcp: add-on trong Blender + `claude mcp add blender uvx blender-mcp`; chạy được Python trong Blender | Nên có |
| [3D Slicer](https://pypi.org/project/mcp-slicer/) | Phân đoạn CT ẩn danh thành STL xương, đo đạc, chụp màn hình các mặt cắt | mcp-slicer (bên thứ ba), qua module Slicer Web Server; cần Slicer 5.8 trở lên | Nên có |
| FEBio / FEBio Studio | Giải FEA, xem kết quả | Chưa thấy MCP riêng; không cần, vì FEBio chạy bằng dòng lệnh và giao tiếp qua file, Claude Code gọi trực tiếp | Để giai đoạn cuối (không cần MCP) |
| [Playwright](https://playwright.dev/docs/getting-started-mcp) | Mở app trong trình duyệt, bấm thử, chụp cảnh 3D để kiểm tra giao diện | MCP chính thức của Microsoft: `claude mcp add playwright npx @playwright/mcp@latest`; có bản CLI gọn hơn cho agent lập trình | Nên có |
| [ParaView](https://github.com/LLNL/paraview_mcp) | Xem kết quả FEA phức tạp, kiểm tra lại bản chuyển đổi của app | ParaView-MCP của LLNL (BSD-3) hoặc paraview-mcp-server | Tuỳ chọn |
| [FreeCAD](https://mcpservers.org/servers/github-com-neka-nat-freecad-mcp) | Vẽ implant theo tham số chính xác (nẹp, vít) rồi xuất STL/STEP | freecad-mcp (bên thứ ba, nhiều bản khác nhau) | Tuỳ chọn |

**Tiết kiệm token, nói cho đúng:** bản thân MCP không làm giảm token. Mỗi kết quả công cụ và mỗi ảnh chụp màn hình đều vào ngữ cảnh. Phần thật sự tiết kiệm được nằm ở cách làm:

- Để việc nặng (xử lý lưới, chạy FEBio, chuyển đổi file) cho script chạy trên máy. Claude chỉ đọc phần tóm tắt (hội tụ hay không, ứng suất lớn nhất), không đọc cả file STL hay `.xplt`.
- Chỉ bật MCP cần cho phiên đang làm, vì mỗi server đều tốn ngữ cảnh cho danh sách công cụ của nó.
- Chụp màn hình ít và có mục đích. Mỗi ảnh tốn nhiều token hơn một đoạn log ngắn.
- Giữ CLAUDE.md gọn và cập nhật, để mỗi phiên không phải đọc lại toàn bộ code.

**An toàn:** Blender, Slicer và ParaView MCP đều cho chạy Python tùy ý trong phần mềm. Chỉ mở chúng trên localhost, và không mở file CT chưa ẩn danh trong lúc Claude đang kết nối.

## Lộ trình

Mỗi giai đoạn chỉ bắt đầu khi giai đoạn trước đạt điều kiện xong và bạn đã duyệt. Không đặt mốc ngày, vì đây là dự án cá nhân không gấp.

*Lộ trình (dạng chữ):*

- **GĐ 0 · Nền móng** — Repo, CLAUDE.md, chạy thử localhost, khung tab, các nút chuyển, schema nội dung; cài Claude Code + MCP trên PC. Xong khi: chạy được trên PC qua localhost, mở được trên iPad cùng Wi-Fi, 1 bài mẫu hiện song ngữ.
- **GĐ 1 · Bàn mổ 3D cơ bản** — Nhập STL, cắt ổ gãy, kéo mảnh, đặt K-wire, nẹp và vít, đo, giả lập C-arm. Xong khi: dựng được ca Weber B trên iPad; chiều dài vít đo trong app khớp với đo trong 3D Slicer.
- **GĐ 2 · Mổ theo từng thì: ca Weber B** — 8 thì mổ, chế độ có hướng dẫn, nhận xét sau mỗi thì và chấm điểm theo tiêu chí của ca. Xong khi: mổ trọn ca Weber B trên iPad; app bắt đúng các lỗi cài sẵn (vít dài, vít vào khớp, sai thứ tự).
- **GĐ 3 · Nguyên lý gắn vào ca mổ** — Bài M1–M3; mỗi lỗi trong ca mổ dẫn về đúng bài cần ôn. Xong khi: M1–M3 đã duyệt; mọi tiêu chí chấm của ca Weber B đều có bài liên kết.
- **GĐ 4 · Đủ 6 ca mổ trên 3D** — 5 ca còn lại, chế độ tự do và thi, tìm lỗi trên phim sau mổ, module M4 và M6. Xong khi: 6 ca đã duyệt và mổ trọn được trên iPad.
- **GĐ 5 · Ôn tập và tiến độ** — Flashcard và quiz theo FSRS, thống kê câu sai, xuất/nhập tiến độ. Xong khi: dùng thật liên tục 2 tuần không mất dữ liệu.
- **GĐ 6 · FEA** — Kết quả FEBio tính sẵn trên mô hình (mức 1–2), thử với mô hình PFNA; bộ giải trong trình duyệt để sau nữa. Xong khi: ứng suất hiển thị trong app khớp với FEBio Studio.

Mổ trên 3D được làm ngay sau nền móng, trước cả bài lý thuyết. Đây là phần bạn cần nhất, và cũng là phần rủi ro kỹ thuật lớn nhất. Bài nguyên lý viết song song, được gắn vào đúng thì mổ mà người học làm sai. FEA dồn hết về GĐ 6.

## Bản quyền và duyệt nội dung

Các quy tắc của app chấn thương chỉnh hình giữ nguyên, thêm phần cho mô hình 3D và mã FEBio.

- **Mô hình xương:** chỉ dùng mô hình bạn tự dựng từ CT đã ẩn danh hoàn toàn (xóa thông tin trong DICOM trước khi phân đoạn), hoặc nguồn mở có giấy phép rõ như BodyParts3D, Z-Anatomy, TCIA. Ghi nguồn cho từng file.
- **Implant:** app tự sinh hình theo loại chung. Không dùng file CAD, hình hay thông số độc quyền của hãng.
- **Mã FEBio:** giấy phép MIT. Phần mã nào lấy hoặc chuyển ngữ từ FEBio thì giữ thông báo bản quyền và ghi trong màn hình "Nguồn & Giấy phép".
- **Sơ đồ và văn bản:** vẽ và viết mới dựa trên mô tả công khai (AO Foundation, AO/OTA Compendium), ghi nguồn và đặt link. Văn bản không chép nguyên văn. Hình của AO Surgery Reference: bạn đã được AO cho phép dùng phi lợi nhuận, nên app dùng được kèm logo AO và dòng nguồn "AO Surgery Reference, surgeryreference.aofoundation.org"; lưu email cho phép trên máy (`docs/licenses/ao-permission.md`, không commit) và giữ app miễn phí. Không dùng hình từ sách hoặc app thương mại.
- **Phim X-quang trong ca bệnh:** chỉ dùng phim đã ẩn danh (cắt tên, mã hồ sơ, ngày in trên phim). Với Radiopaedia thì chỉ đặt link.

Quy trình duyệt:

1. Claude soạn nháp theo mẫu, ghi nguồn, và đánh dấu "CẦN XÁC MINH" ở chỗ chưa chắc.
2. Bạn duyệt và chuyển trạng thái sang "đã duyệt". Chế độ học chỉ hiện nội dung đã duyệt.
3. Kết quả FEA kèm ghi chú giả định (vật liệu, tải, điều kiện biên) và câu "mô hình minh họa, không dùng để quyết định lâm sàng".

## Rủi ro

Rủi ro lớn nhất là phạm vi phình ra: 3D và FEA có thể nuốt hết thời gian, trong khi nội dung học vẫn chưa có.

| Rủi ro | Cách giảm |
| --- | --- |
| Phạm vi phình ra (3D, FEA, nhiều ca cùng lúc) | Mỗi giai đoạn có điều kiện xong; ý mới ghi vào backlog, không chèn vào giai đoạn đang làm |
| Nội dung là nút cổ chai (viết và duyệt chậm hơn code) | Làm trọn luồng với 1 ca trước; có mẫu nội dung; Claude soạn nháp, bạn chỉ duyệt |
| 3D chậm hoặc tốn pin trên iPhone | Giảm tam giác và nén GLB trên PC; thao tác nặng chỉ bật trên iPad/PC; đo hiệu năng ngay từ GĐ 2 |
| Cắt lưới lỗi do STL không kín | Kiểm tra và sửa lưới khi nhập; dọn trước bằng Blender |
| Kết quả FEA sai hoặc bị hiểu sai | Luôn kèm giả định; kiểm chứng với FEBio Studio; bộ giải trong trình duyệt ghi rõ là định tính |
| Sai chuyên môn | Trạng thái nháp / đã duyệt; nguồn cho từng mục; đánh dấu "CẦN XÁC MINH" |
| Lộ thông tin bệnh nhân qua CT hoặc phim | Ẩn danh trước khi đưa vào Slicer; không commit file gốc; app tĩnh, không có server |
| MCP bên thứ ba ngừng bảo trì | Không phụ thuộc MCP cho phần lõi; mọi bước đều có script Python thay thế |

## Tham khảo: phần mềm và mô hình tương tự

Hai ứng dụng gần nhất với app này là Bonedoc và Touch Surgery: mổ trên máy tính bảng, đi theo từng thì, có C-arm ảo và chấm điểm. Các hệ VR và hệ có phản hồi lực thì đáng học ở cách chấm điểm khách quan. Trên iPad không có phản hồi lực, nên app này tập trung vào quyết định và trình tự, không tập cảm giác tay.

| Phần mềm | Kiểu | Điểm đáng học cho app |
| --- | --- | --- |
| [Bonedoc](https://apps.apple.com/app/id616368994) | Game mổ trên iPad, ca DHS | Nắn trên phim thẳng/nghiêng rồi mới mổ; sau mổ ẩn mô mềm để xoay quanh xem riêng cấu trúc cố định; có điểm và lời khuyên ([nhận xét](https://www.imedicalapps.com/2014/04/bonedoc-game-orthopedic-surgeons/)) |
| [Touch Surgery](https://apps.apple.com/us/app/-/id509740792) | Mô phỏng nhận thức từng bước trên máy tính bảng, miễn phí | Chế độ thi theo dõi kết quả và tiến bộ ([AO](https://www.aofoundation.org/cmf/research/innovation/touch-surgery)); module néo ép mỏm khuỷu đã được nghiên cứu đánh giá ([AAHS](https://meeting.handsurgery.org/abstracts/2018/EP135.cgi)) |
| [PrecisionOS FractureLab](https://www.precisionostech.com/?p=2045) | VR, có bản mobile | Tập C-arm trực tiếp không phơi nhiễm; tự làm gãy xương và tự tạo ca |
| [TraumaVision (Swemac)](https://pmc.ncbi.nlm.nih.gov/articles/PMC4564786) | VR có phản hồi lực, KHX vùng háng | Chấm bằng số đo khách quan: số lần đưa kim, thời gian chiếu C-arm, khoảng cách đỉnh–chóp (TAD); có ngưỡng đạt/không đạt ([Acta Orthop](https://pmc.ncbi.nlm.nih.gov/articles/PMC4105772)) |
| [FluoroSim](https://pmc.ncbi.nlm.nih.gov/articles/PMC6066759) | Mô phỏng C-arm kỹ thuật số, giá rẻ | C-arm ảo không phóng xạ là một công cụ học đáng giá ngay cả khi đứng riêng |
| [Lewis và cộng sự (Penn State)](https://pure.psu.edu/en/publications/virtual-simulation-for-interactive-visualization-of-3d-fracture-f/) | Mô phỏng cơ sinh học KHX tương tác | Đổi cấu hình cố định là thấy ngay ứng suất implant và biến dạng khe gãy; mẫu cho GĐ 6 |

**OSapp của AO** là nền tảng web dạy cơ sinh học KHX bằng mô hình 3D tương tác, nay đã gắn vào AO Surgery Reference ([AO, 2025](https://www.aofoundation.org/who-we-are/about-ao/news/2025/AO-Surgery-Reference-OSapp-integration)). Nội dung chia thành Basics, Internal fixation (các kiểu nẹp, đinh nội tủy, vít, K-wire), External fixation, Special content, Cases và Free Configurator; mỗi bài ghi mục tiêu học, và có bài riêng cho cấu hình sai dẫn tới gãy implant ([OSapp, bridge plating](https://osapp.aofoundation.org/learning/knowledge-hub/if/plating/bridge)). Mô hình FE của OSapp đã được kiểm chứng với thực nghiệm ([Bone & Joint Proceedings](https://boneandjoint.org.uk/journal/PROCS/toc/105-B/SUPP_8)).

OSapp mạnh về cơ sinh học, còn OrthoSurg mạnh về trình tự mổ và quyết định trong ca. Vì vậy OrthoSurg không làm lại phần cơ sinh học sâu (chiều dài làm việc, khe gãy) mà đặt link sang đúng bài OSapp. Ba ý lấy về: ghi mục tiêu học đầu mỗi bài; có bài "làm sai thì hỏng thế nào"; và chế độ tự do của bàn mổ 3D đóng vai Free Configurator.

Tổng quan tài liệu: [Ugwoke và cộng sự, Medicina 2023](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10058640/) liệt kê các hệ VR cho KHX, khoan xương và đặt khớp, và nhận xét rằng chấn thương chỉnh hình áp dụng VR chậm hơn các chuyên khoa khác.

**Bộ công cụ mã nguồn mở:** [iMSTK của Kitware](https://doi.org/10.3389/frvir.2023.1130156) (C++, Apache 2.0, chạy với Unity/Unreal, có kịch bản cắt xương) và SOFA. Cả hai là phần mềm cài đặt, không chạy trên web, nên chỉ dùng để tham khảo thuật toán (va chạm, cắt, khoan).

**Nguồn mô hình xương** (kiểm tra giấy phép từng mục trước khi dùng):

| Nguồn | Có gì |
| --- | --- |
| [NIH 3D](https://3d.nih.gov/entries/download/16666/2) | STL/GLB xương đùi, chày, mác, bánh chè và nhiều mô hình khác; giấy phép ghi theo từng mục |
| [Visible Human Female (University of Denver)](https://digitalcommons.du.edu/visiblehuman/1) | STL gốc, đã làm trơn và bản cuối, kèm file 3D Slicer |
| [Virtual Skeleton Database](https://link.springer.com/10.1038/s41597-023-02669-z) | Xương chậu và chi dưới của hơn 20 người, dựng từ CT mở |
| [Imperial College femur & tibia](https://spiral.imperial.ac.uk/entities/publication/b47f7ad3-3610-4c0f-ad11-ed7afd232690) | Bộ lưới bề mặt xương đùi và xương chày (STL) |
| [Anatomical Variation in the Knee (DU)](https://digitalcommons.du.edu/anatomical_variation_knee/1/) | STL đầu trên và đầu dưới xương đùi, xương chày, đầu dưới xương mác, kèm mô hình hình dạng thống kê |
| [Standardised Tibia (Sheffield)](https://orda.shef.ac.uk/articles/dataset/The_Standardised_Tibia/4602472) | Từng mở từ 2004, liên quan Sawbones; cần đọc kỹ điều kiện dùng |

**Đưa vào kế hoạch:**

- Thêm vào tiêu chí chấm: số lần chụp C-arm, số lần khoan lại hoặc đưa lại K-wire, và thời gian, bên cạnh vị trí vít và di lệch còn lại.
- Ở thì kết thúc: ẩn mô mềm để xoay quanh xem riêng cấu trúc cố định.
- Giữ tính năng tự tạo ổ gãy và tự tạo ca, vì đây là điểm PrecisionOS nhấn mạnh.
- Các sản phẩm trên đều là app cài đặt hoặc VR và bằng tiếng Anh. Trong những gì tìm được, chưa thấy app web song ngữ Việt–Anh chạy được cả iPhone, iPad, Mac và PC Windows. Đây là khoảng trống app này lấp vào.

## Câu hỏi cần chốt trước khi code

- [ ] Người học: BSNT (đã chốt).
- [ ] Giữ bộ 6 ca kinh điển (đã chốt).
- [ ] Dữ liệu: bắt đầu bằng mô hình mở Visible Human; nội dung ca do Claude soạn từ nguồn công khai, bạn duyệt (đã chốt, xem tab Ca Weber B).
- [ ] Cấu hình PC đã chốt: Ryzen 7 9700X, RTX 5060 8 GB, 32 GB DDR5, SSD 1 TB. Đủ cho mọi việc trong kế hoạch; giới hạn độ nặng mô hình 3D sẽ đặt theo iPad, không theo PC
- [ ] Thầy có tham gia duyệt nội dung không?
- [ ] Sau này có muốn app này và app chấn thương chỉnh hình dùng chung một gói nội dung (implant, đường mổ) trong cùng một repo không?
- [ ] Tên app: OrthoSurg (đã chốt); repo: olivernguyen2611/orthosurg (đã tạo).

* [ ] Kiểu thao tác khi mổ 3D: đã chốt hỗ trợ song song ngón tay, Pencil và chuột, tự nhận diện và có nút chọn tay.

## Nguồn

- [FEBio trên GitHub](https://github.com/febiosoftware/FEBio) · [FEBio (Wikipedia)](https://en.wikipedia.org/wiki/FEBio)
- [blender-mcp](https://github.com/ahujasid/blender-mcp) · [mcp-slicer](https://pypi.org/project/mcp-slicer/) · [ParaView-MCP (LLNL)](https://github.com/LLNL/paraview_mcp) · [FreeCAD MCP](https://mcpservers.org/servers/github-com-neka-nat-freecad-mcp) · [Playwright MCP](https://playwright.dev/docs/getting-started-mcp)
- [manifold-3d](https://npmjs.com/package/manifold-3d)
