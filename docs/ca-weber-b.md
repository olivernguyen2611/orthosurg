# Ca 1 · Gãy mắt cá ngoài Weber B (nháp)

Bản nháp Claude soạn từ nguồn công khai, chưa duyệt. Mọi con số đều ghi nguồn; chỗ đánh dấu **CẦN XÁC MINH** là kiến thức chung chưa đối chiếu với nguồn, hoặc ngưỡng do Claude đề xuất để bạn chốt. Ca này dạy vững tuyệt đối bằng vít ép mảnh và nẹp trung hòa.

## Thông tin ca

- **Thể gãy:** gãy chéo đơn giản mắt cá ngoài ngang mức khớp chày mác dưới, đơn độc. AO/OTA 44B1 (B1 = gãy xương mác đơn độc, theo [Clin Orthop Relat Res](https://pmc.ncbi.nlm.nih.gov/articles/PMC2835619)).
- **Vì sao mổ:** gãy Weber B là gãy nội khớp; nắn đúng giải phẫu mắt cá ngoài là chìa khóa phục hồi gọng mộng chày sên ([Clin Orthop Relat Res](https://pmc.ncbi.nlm.nih.gov/articles/PMC2835619)).
- **Mục tiêu nắn:** phục hồi chiều dài và xoay của xương mác; có thể so với phim cổ chân lành ([AO Trauma ORP](https://int.aofoundation.org/trauma/-/media/project/aocd/aotrauma/documents/competency-based-education/11orphandoutenglishmalleolar-fractures.pdf)).
- **Phương pháp:** vít ép mảnh 3.5 mm + nẹp một phần ba ống 6 lỗ trung hòa. Vít ép mảnh một mình không chịu được tải và lực cắt, nên cần nẹp trung hòa để cho vận động sớm ([AO Surgery Reference](https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/malleoli/basic-technique/fibula-oblique-b-fracture-lag-screw-and-neutralization-plate)).

## Dữ liệu 3D

Dùng bộ **Visible Human (University of Denver)** làm mô hình chính: có sẵn STL xương chày, mác, sên, giấy phép CC BY 4.0 nên được đưa vào app kèm ghi nguồn.

| Nguồn | Có gì | Giấy phép | Dùng để |
| --- | --- | --- | --- |
| [Visible Human Male/Female (DU)](https://digitalcommons.du.edu/visiblehuman/2) | STL thô, đã làm trơn và bản cuối; chày, mác, sên, gót… mỗi bên | CC BY 4.0 | Mô hình xương chính của ca |
| [VSD lower body (Zenodo)](https://zenodo.org/records/8302449) | CT tử thiết đã ẩn danh + phân đoạn + lưới PLY, mở bằng scene 3D Slicer; khoảng 30 người, 30.9 GB | CC BY-NC-SA 4.0 (không thương mại, chia sẻ cùng giấy phép) | Tập quy trình CT → STL trong Slicer; thêm biến thể giải phẫu |
| [TotalSegmentator](https://www.github.com/wasserth/TotalSegmentator) | Công cụ tự phân đoạn CT | Mã Apache 2.0; riêng nhóm xương chi (`bones_extremities`) cần giấy phép, có giấy phép miễn phí cho học thuật | Khi bạn có CT của mình |

VSD và Visible Human đều phải tải về PC của bạn. Với Visible Human chỉ cần bản STL đã làm trơn của một bên chân.

## Trình tự mổ mẫu theo 8 thì

1. **Lập kế hoạch:** chọn vít ép mảnh + nẹp trung hòa; nẹp một phần ba ống 6 lỗ là lý tưởng, 3 vít mỗi bên ổ gãy; không đủ chỗ thì dùng nẹp dài hơn ([AO SR](https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/malleoli/basic-technique/fibula-oblique-b-fracture-lag-screw-and-neutralization-plate)).
2. **Đường vào:** đường mổ phía ngoài ([AO SR](https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/malleoli/transsyndesmotic-lateral-isolated-simple-fracture/antiglide-plate)). Vùng nguy hiểm: nhánh thần kinh mác nông — **CẦN XÁC MINH** vị trí vẽ trên mô hình.
3. **Nắn chỉnh:** bóc màng xương vừa đủ; nắn và giữ tạm bằng kẹp nhọn nhỏ, đặt sao cho không vướng đường vít ép mảnh ([AO SR](https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/malleoli/basic-technique/fibula-oblique-b-fracture-lag-screw-and-neutralization-plate)).
4. **Cố định tạm:** kẹp nhọn giữ ổ gãy; K-wire là tuỳ chọn, không đặt vào chỗ nẹp sẽ nằm.
5. **Vít ép mảnh:** khoan lỗ trượt 3.5 mm ở vỏ trước mảnh gần, càng vuông góc mặt gãy càng tốt → qua ống dẫn 2.5 mm khoan vỏ xa bằng mũi 2.5 mm → khoét đầu vít (tuỳ chọn) → đo sâu → taro vỏ xa 3.5 mm → vít vỏ 3.5 mm. Tháo kẹp ngay trước lần siết cuối, vừa siết vừa nhìn khe gãy ép lại ([AO SR](https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/malleoli/basic-technique/fibula-oblique-b-fracture-lag-screw-and-neutralization-plate)).
6. **Nẹp và vít nẹp:** uốn nẹp theo xương, gập ngắn ở đầu xa nếu gãy thấp.
    - *Đầu gần:* khoan 2.5 mm qua hai vỏ, taro 3.5 mm, vít vỏ 3.5 mm vừa qua vỏ đối diện, không chạm xương chày.
    - *Đầu xa:* vít vỏ 3.5 mm ngắn hơn số đo khoảng 2 mm, chỉ taro vỏ gần, các vít còn lại chếch nhẹ từ dưới lên; xương loãng thì dùng vít xốp ren toàn bộ.
    - *Khớp:* mọi vít mắt cá đều hướng về mặt khớp, nên khoan rất cẩn thận sau khi qua vỏ ngoài và đo tới xương dưới sụn ([AO SR](https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/malleoli/basic-technique/fibula-oblique-b-fracture-lag-screw-and-neutralization-plate)).
7. **Kiểm tra C-arm:** chụp mortise và nghiêng. Trên mortise: chồng chày–mác > 10 mm, khoảng sáng chày–mác < 6 mm, khoảng sáng trong < 4 mm (≤ khoảng sáng trên), dấu "Weber ball" liền ([AO SR, intraoperative imaging](https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/malleoli/further-reading/intraoperative-imaging)). Test vững khớp chày mác dưới — **CẦN XÁC MINH** cách mô phỏng.
8. **Kết thúc:** siết nhẹ lại toàn bộ vít, kiểm tra phim cuối trước khi đóng ([AO SR](https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/malleoli/basic-technique/fibula-oblique-b-fracture-lag-screw-and-neutralization-plate)); app chấm điểm.

## Tiêu chí chấm (đề xuất)

Cột ngưỡng ghi "bạn chốt" là chỗ nguồn không cho con số cụ thể.

| Tiêu chí | Đạt | Mức lỗi | Nguồn |
| --- | --- | --- | --- |
| Cỡ khoan vít ép mảnh | 3.5 mm vỏ gần, 2.5 mm vỏ xa | Nặng (mất tác dụng ép) | AO SR |
| Hướng vít ép mảnh | Gần vuông góc mặt gãy; độ lệch cho phép: bạn chốt | Vừa | AO SR |
| Tháo kẹp trước lần siết cuối | Có | Nhẹ | AO SR |
| Số vít mỗi bên ổ gãy | 3 (nẹp 6 lỗ) | Vừa nếu ít hơn | AO SR |
| Vít đầu gần | Vừa qua vỏ đối diện, không chạm chày; mức lồi tối đa: bạn chốt | Vừa | AO SR |
| Vít đầu xa | Không vào khớp | Nặng | AO SR |
| Khoảng sáng trong trên mortise | < 4 mm và ≤ khoảng sáng trên | Nặng | AO SR imaging |
| Chồng / khoảng sáng chày–mác | > 10 mm / < 6 mm | Vừa | AO SR imaging |
| Số lần chụp C-arm, số lần khoan lại, thời gian | Ghi nhận; ngưỡng: bạn chốt sau khi chạy thử | Nhẹ | Theo cách của TraumaVision |

**Lỗi cài sẵn để kiểm tra GĐ 2:** vít đầu xa dài vào khớp; khoan lỗ trượt sai cỡ; vít đầu gần chạm xương chày; chỉ 2 vít ở một bên.

**Phim X-quang:** lần tìm này chưa thấy bộ phim Weber B mở có giấy phép dùng lại. Bản đầu dùng ảnh C-arm ảo sinh từ mô hình 3D; phim thật thêm sau, đã ẩn danh.

## AO Surgery Reference dùng được gì

- **Nội dung kỹ thuật:** đọc để viết lại bằng lời của app và đặt link tới từng trang. Không chép nguyên văn.
- **Hình minh họa:** bạn đã được AO cho phép dùng phi lợi nhuận, nên ca này dùng được hình AO cho từng thì mổ, kèm logo AO và dòng nguồn "AO Surgery Reference, surgeryreference.aofoundation.org". Email cho phép lưu ở `docs/ao-permission.md`.
- **Tiêu chí C-arm:** trang intraoperative imaging cho các mốc đo kiểm tra nắn, dùng làm tiêu chí chấm (đã dùng ở trên).
- **Tham khảo thiết kế:** OSapp của AO ([OSapp](https://osapp.aofoundation.org/learning/knowledge-hub)) — xem cách AO làm mô phỏng để học hỏi.

**Link OSapp cho ca này:** bài Neutralization plating và Screws trên [OSapp](https://osapp.aofoundation.org/learning/knowledge-hub/if/plating/bridge/wl), đặt ở thì 5–6 để người học xem cơ sinh học phía sau.

## Nguồn

- [AO SR — Fibula, oblique B fracture: lag screw and neutralization plate](https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/malleoli/basic-technique/fibula-oblique-b-fracture-lag-screw-and-neutralization-plate)
- [AO SR — Malleoli: intraoperative imaging](https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/malleoli/further-reading/intraoperative-imaging)
- [AO SR — FAQ](https://surgeryreference.aofoundation.org/further-reading/faq)
- [AO Trauma ORP — Malleolar fractures](https://int.aofoundation.org/trauma/-/media/project/aocd/aotrauma/documents/competency-based-education/11orphandoutenglishmalleolar-fractures.pdf)
- [Weber B treatment, Clin Orthop Relat Res](https://pmc.ncbi.nlm.nih.gov/articles/PMC2835619)
- [Visible Human (DU)](https://digitalcommons.du.edu/visiblehuman/2) · [VSD lower body (Zenodo)](https://zenodo.org/records/8302449) · [TotalSegmentator](https://www.github.com/wasserth/TotalSegmentator)
