/**
 * Bài mẫu cho mục "Khám phá & tin tức". Admin → Tin tức → "Thêm bài mẫu" chèn những bài
 * chưa có (theo slug). Bài kiến thức được đăng ngay; tin tức/sự kiện là BẢN NHÁP để
 * sân golf sửa ngày giờ, nội dung thật rồi mới đăng.
 *
 * Nội dung: mỗi dòng là một đoạn. "## " = tiêu đề nhỏ, "- " = gạch đầu dòng.
 */
export interface SamplePost {
  slug: string;
  title: string;
  summary: string;
  category: string;
  coverImage: string;
  author: string;
  isPublished: boolean;
  content: string;
}

export const SAMPLE_POSTS: SamplePost[] = [
  // ───────────────────────── Nhập môn golf ─────────────────────────
  {
    slug: 'golf-cho-nguoi-moi-bat-dau-tu-dau',
    title: 'Golf cho người mới: bắt đầu từ đâu?',
    summary:
      'Chưa từng cầm gậy golf? Bài viết giúp bạn hiểu golf là gì, cần chuẩn bị những gì và lộ trình mấy tuần đầu để chơi vui, không nản.',
    category: 'Nhập môn golf',
    coverImage: '/images/lotus/tap-gay-tren-co-ngang.jpg',
    author: 'Lotus Golf',
    isPublished: true,
    content: `Golf nghe có vẻ xa lạ và khó, nhưng thực ra ai cũng có thể bắt đầu: người đi làm, người lớn tuổi hay trẻ em. Điều quan trọng là đi đúng thứ tự, không vội vàng và tận hưởng từng buổi tập.

## Golf là gì, chơi như thế nào?
Mục tiêu của golf rất đơn giản: đưa bóng từ khu phát bóng (tee) vào lỗ trên green với số gậy ít nhất. Mỗi lỗ có một chỉ số par, tức số gậy tiêu chuẩn mà một người chơi giỏi cần để hoàn thành lỗ đó. Một vòng đấu thường gồm 9 hoặc 18 lỗ.
Khác với nhiều môn thể thao khác, trong golf bạn chủ yếu thi đấu với chính mình. Mỗi lần đánh tốt hơn hôm qua đã là một niềm vui.

## Ba bước khởi đầu hợp lý
- Bước 1: Làm quen ở sân tập (driving range). Bạn học cách cầm gậy, đứng và vung gậy mà không phải lo đến kết quả.
- Bước 2: Học vài buổi với huấn luyện viên. Sửa sai ngay từ đầu dễ hơn rất nhiều so với sửa một thói quen đã quen tay.
- Bước 3: Ra sân 9 hố, chơi chậm rãi cùng bạn bè hoặc đi cùng huấn luyện viên.
Đừng mua cả bộ gậy đắt tiền ngay buổi đầu. Thuê gậy tại sân là cách tiết kiệm để biết mình có thật sự thích môn này hay không.

## Kỳ vọng thực tế trong những tuần đầu
Bóng bay lệch, đánh trượt hoặc lăn sát đất là chuyện hoàn toàn bình thường. Hầu hết người mới cần vài chục buổi tập mới có cú đánh ổn định. Hãy đặt mục tiêu nhỏ cho từng buổi, ví dụ hôm nay chỉ tập cầm gậy đúng và giữ thăng bằng khi kết thúc cú đánh.
Tập đều quan trọng hơn tập nhiều. Hai buổi ngắn mỗi tuần thường hiệu quả hơn một buổi rất dài rồi nghỉ cả tháng.

## Những điều nên biết trước khi đi
- Mặc áo có cổ, quần thoải mái và giày thể thao đế mềm.
- Mang nước, mũ và kem chống nắng, nhất là khi tập ngoài trời ở Sài Gòn.
- Khởi động cổ tay, vai và hông khoảng năm phút trước khi đánh.
- Giữ khoảng cách an toàn với người đang vung gậy.
Golf là môn thể thao của sự kiên nhẫn, nhưng cũng là nơi để thư giãn, trò chuyện và kết nối. Nếu bạn muốn thử, hãy đặt lịch trên website Lotus Golf và bắt đầu từ một rổ bóng đầu tiên.`,
  },
  {
    slug: 'lan-dau-den-san-tap-golf-can-chuan-bi-gi',
    title: 'Lần đầu đến sân tập golf: cần chuẩn bị gì?',
    summary:
      'Hướng dẫn từng bước cho buổi đầu ở driving range: mang gì, thuê gậy ra sao, chọn rổ bóng bao nhiêu và tập thế nào cho hiệu quả.',
    category: 'Nhập môn golf',
    coverImage: '/images/lotus/san-tap-ben-ho.jpg',
    author: 'Lotus Golf',
    isPublished: true,
    content: `Sân tập (driving range) là nơi lý tưởng để làm quen với golf. Bạn có một vị trí đánh riêng, một rổ bóng và có thể thoải mái thử đi thử lại mà không ai thúc giục. Dưới đây là những điều cần biết để buổi đầu diễn ra suôn sẻ.

## Nên mang theo những gì?
Bạn không cần sở hữu dụng cụ golf để bắt đầu. Hãy chuẩn bị:
- Trang phục thoải mái, ưu tiên áo có cổ và quần dài hoặc quần short lịch sự.
- Giày thể thao đế mềm, bám tốt.
- Mũ, kem chống nắng và một chai nước.
- Găng tay golf nếu có (không bắt buộc, nhưng giúp đỡ phồng tay).
Nếu chưa có gậy, bạn có thể thuê bộ gậy ngay tại Lotus Golf với giá 100.000đ/bộ.

## Chọn rổ bóng bao nhiêu là vừa?
Tại Lotus Golf có hai lựa chọn: rổ 50 bóng giá 100.000đ và rổ 100 bóng giá 200.000đ. Với buổi đầu, rổ 50 bóng thường là đủ, vì tay và lưng của bạn chưa quen với động tác vung gậy liên tục. Khi đã tập đều, rổ 100 bóng giúp bạn có thời gian luyện nhiều loại gậy hơn.
Mẹo nhỏ: nếu bạn rảnh vào ngày thường, hãy để ý chương trình Giờ vàng luyện tập với rổ 100 bóng giá 150.000đ từ thứ Hai đến thứ Sáu, 09:00 đến 15:00.

## Tập gì trong buổi đầu?
Đừng vội cầm gậy driver đánh thật xa. Hãy bắt đầu với gậy sắt số 7 hoặc gậy wedge, vì chúng ngắn hơn và dễ điều khiển.
- Dành 5 phút khởi động và tập vung gậy không bóng.
- Đánh 15 đến 20 bóng với những cú vung nhỏ, chỉ tập tiếp xúc bóng.
- Tăng dần biên độ vung khi bạn thấy tự tin.
- Nghỉ ngắn sau mỗi 10 bóng để uống nước và thả lỏng.
Đánh chậm, tập trung vào từng quả bóng sẽ giúp bạn tiến bộ hơn là đánh thật nhanh cho hết rổ.

## Quy tắc an toàn ở sân tập
- Chỉ vung gậy khi đứng trong khu vực đánh bóng của mình.
- Không bước lên phía trước vạch đánh để nhặt bóng.
- Quan sát xung quanh trước mỗi lần vung gậy thử.
- Để gậy gọn gàng, không đặt ngang lối đi.
Nếu cần người chỉ dẫn, bạn có thể đăng ký học với huấn luyện viên của sân. Bạn có thể đặt lịch trên website, không cần tạo tài khoản và thanh toán tại quầy khi đến. Hẹn gặp bạn ở Lotus Golf!`,
  },
  {
    slug: 'san-9-ho-va-18-ho-khac-nhau-the-nao',
    title: 'Sân 9 hố và 18 hố khác nhau thế nào? Vì sao 9 hố hợp với người mới',
    summary:
      'So sánh sân 9 hố và 18 hố về thời gian, chi phí và độ khó, cùng lý do một vòng 9 hố là lựa chọn lý tưởng cho người mới và người bận rộn.',
    category: 'Nhập môn golf',
    coverImage: '/images/lotus/mat-san-co-ngang.jpg',
    author: 'Lotus Golf',
    isPublished: true,
    content: `Khi tìm hiểu về golf, bạn sẽ thường nghe đến sân 18 hố, đây là tiêu chuẩn của hầu hết các giải đấu. Tuy nhiên, sân 9 hố lại là lựa chọn được rất nhiều người chơi yêu thích, đặc biệt là người mới bắt đầu.

## Khác biệt cơ bản
Một vòng golf tiêu chuẩn gồm 18 lỗ. Sân 9 hố có một nửa số lỗ đó, và người chơi có thể đi một vòng 9 hố hoặc đi hai lượt để đủ 18 hố.
- Thời gian: một vòng 18 hố thường mất khoảng bốn tiếng hoặc hơn, trong khi 9 hố chỉ khoảng hai tiếng.
- Thể lực: 9 hố nhẹ nhàng hơn, phù hợp với người mới, người lớn tuổi và trẻ em.
- Chi phí: chơi 9 hố thường tiết kiệm hơn đáng kể.
- Luật chơi: hoàn toàn giống nhau, chỉ khác số lỗ.

## Vì sao 9 hố hợp với người mới?
Với người mới, một vòng 18 hố có thể trở nên mệt mỏi và áp lực. Đến lỗ thứ mười mấy, cơ thể đã xuống sức, cú đánh bắt đầu rối và niềm vui biến mất. Vòng 9 hố giúp bạn giữ được sự tập trung từ đầu đến cuối.
Ngoài ra, sân 9 hố thường có không khí thân thiện, ít áp lực về tốc độ chơi. Bạn có thể vừa chơi vừa học cách di chuyển trên sân, cách đọc green và cách ứng xử với nhóm chơi khác.

## Lựa chọn tuyệt vời cho người bận rộn
Không phải ai cũng có nửa ngày trống để chơi golf. Một vòng 9 hố có thể gói gọn trong buổi sáng sớm, giờ nghỉ trưa dài hoặc buổi chiều sau giờ làm. Đây là cách duy trì thói quen chơi golf đều đặn mà không ảnh hưởng đến công việc và gia đình.

## Chơi 9 hố tại Lotus Golf
Giá một vòng 9 hố tại Lotus Golf tính theo ngày trong tuần:
- Thứ Hai đến thứ Sáu: 400.000đ/người.
- Thứ Bảy và Chủ nhật: 500.000đ/người.
Nếu rảnh vào ngày thường, khung Golden Hour từ 09:00 đến 14:00 có giá 350.000đ/người, gồm một vòng 9 hố và 50 bóng tập; đi 4 người chỉ tính tiền 3.
Nếu chưa có gậy, bạn có thể thuê bộ gậy với giá 100.000đ/bộ. Vào thứ Tư, sân còn có ưu đãi vòng 9 hố giá 200.000đ trong khung giờ 09:00 đến 15:00.
Sau vòng chơi, bạn có thể nghỉ ngơi tại Cà Phê Lotus hoặc dùng bữa ở Lotus Restaurant cạnh hồ sen. Hãy đặt lịch trên website để chọn giờ phù hợp với bạn.`,
  },

  // ───────────────────────── Kỹ thuật & luyện tập ─────────────────────────
  {
    slug: 'cach-cam-gay-golf-dung-overlap-interlock-ten-finger',
    title: 'Cách cầm gậy golf đúng: overlap, interlock hay ten-finger?',
    summary:
      'Cách cầm gậy quyết định hướng bay của bóng. Tìm hiểu ba kiểu cầm gậy phổ biến và cách chọn kiểu phù hợp với bàn tay của bạn.',
    category: 'Kỹ thuật & luyện tập',
    coverImage: '/images/academy/program-1.jpg',
    author: 'Lotus Golf',
    isPublished: true,
    content: `Bàn tay là điểm tiếp xúc duy nhất giữa bạn và cây gậy. Vì vậy, cách cầm gậy (grip) ảnh hưởng trực tiếp đến hướng mặt gậy khi chạm bóng và hướng bay của bóng. Rất nhiều lỗi bóng xoáy lệch của người mới bắt nguồn từ việc cầm gậy chưa đúng.

## Đặt tay trái trước
Hướng dẫn dưới đây dành cho người thuận tay phải; người thuận tay trái làm ngược lại.
- Đặt cán gậy chéo qua lòng bàn tay trái, từ gốc ngón trỏ đến phần thịt dưới ngón út.
- Gập các ngón tay ôm lấy cán gậy, ngón cái đặt hơi lệch sang phải so với giữa cán.
- Nhìn xuống, bạn nên thấy khoảng hai đến ba đốt ngón tay của bàn tay trái.
- Đường chữ V tạo bởi ngón cái và ngón trỏ hướng về phía vai phải.

## Ba kiểu kết hợp tay phải
Tay phải đặt bên dưới tay trái, lòng bàn tay phải ôm lấy ngón cái trái. Điểm khác nhau giữa ba kiểu grip nằm ở cách ngón út tay phải kết nối với tay trái.
- Overlap (còn gọi là Vardon): ngón út tay phải đặt chồng lên khe giữa ngón trỏ và ngón giữa tay trái. Đây là kiểu phổ biến nhất, hợp với người có bàn tay trung bình hoặc lớn.
- Interlock: ngón út tay phải móc vào ngón trỏ tay trái. Kiểu này giúp hai tay gắn kết chặt, thường hợp với người có bàn tay nhỏ hoặc ngón tay ngắn.
- Ten-finger (còn gọi là baseball grip): cả mười ngón tay đều nắm trực tiếp vào cán gậy. Kiểu này dễ làm quen, phù hợp với trẻ em, người mới hoặc người có lực tay yếu.
Không có kiểu nào đúng tuyệt đối. Hãy thử cả ba và chọn kiểu giúp bạn cảm thấy hai tay hoạt động như một khối.

## Cầm chặt đến mức nào?
Lỗi phổ biến nhất là siết gậy quá chặt. Khi tay căng cứng, cổ tay và cánh tay mất đi sự linh hoạt, cú vung trở nên gượng ép. Hãy tưởng tượng thang lực từ 1 đến 10 và giữ lực cầm ở khoảng 4 đến 5, đủ chắc để gậy không xoay nhưng vẫn thả lỏng.

## Bài tập nhỏ mỗi ngày
- Cầm gậy rồi buông ra, lặp lại 10 lần để tạo trí nhớ cơ bắp.
- Kiểm tra đường chữ V của hai tay trước mỗi cú đánh.
- Nhờ bạn bè chụp ảnh tay khi cầm gậy để so sánh với hướng dẫn.
Cầm gậy đúng là nền móng của mọi cú đánh. Nếu muốn huấn luyện viên kiểm tra grip cho bạn, hãy đặt lịch trên website Lotus Golf.`,
  },
  {
    slug: 'swing-golf-co-ban-chia-theo-tung-giai-doan',
    title: 'Cú swing cơ bản: chia nhỏ từng giai đoạn để dễ học',
    summary:
      'Từ tư thế chuẩn bị đến lúc kết thúc, cú swing golf được chia thành các giai đoạn rõ ràng. Học từng phần giúp người mới tiến bộ nhanh hơn.',
    category: 'Kỹ thuật & luyện tập',
    coverImage: '/images/lotus/tap-gay-tren-co-ngang.jpg',
    author: 'Lotus Golf',
    isPublished: true,
    content: `Cú swing golf diễn ra chỉ trong khoảng một đến hai giây, nên rất khó để chỉnh sửa khi nhìn cả động tác một lúc. Cách học hiệu quả là chia nhỏ cú swing thành từng giai đoạn, tập từng phần cho quen rồi mới ghép lại.

## Tư thế chuẩn bị (setup)
Một tư thế chuẩn bị tốt quyết định phần lớn chất lượng cú đánh.
- Hai bàn chân rộng khoảng bằng vai, trọng lượng chia đều.
- Gập người từ hông, lưng thẳng tự nhiên, đầu gối hơi chùng.
- Hai tay buông thõng tự nhiên dưới vai.
- Với gậy sắt, bóng đặt khoảng giữa hai chân; với driver, bóng đặt gần gót chân trước.
- Vai, hông và bàn chân song song với đường mục tiêu.

## Lên gậy (backswing)
Bắt đầu bằng việc xoay vai và thân người, không chỉ nhấc tay lên. Hai tay, cánh tay và vai di chuyển cùng nhau trong những tấc đầu tiên. Khi gậy lên cao, cổ tay gập tự nhiên. Ở điểm cao nhất (top), vai đã xoay gần như quay lưng về phía mục tiêu và trọng lượng dồn nhiều hơn về chân sau.
Người mới không cần lên gậy quá cao. Một backswing ngắn nhưng cân bằng luôn tốt hơn một backswing dài mà mất kiểm soát.

## Xuống gậy và chạm bóng (downswing và impact)
Downswing bắt đầu từ phần dưới cơ thể: hông xoay về phía mục tiêu, trọng lượng chuyển dần sang chân trước, sau đó tay và gậy mới theo xuống. Tại thời điểm chạm bóng, tay nên ở phía trước hoặc ngang với bóng, mắt vẫn nhìn vào bóng.
Lỗi thường gặp là cố hất bóng lên bằng tay. Hãy để độ loft của mặt gậy làm việc đó, việc của bạn là đánh xuống và xuyên qua bóng.

## Đánh tiếp và kết thúc (follow-through và finish)
Sau khi chạm bóng, cơ thể tiếp tục xoay cho đến khi ngực hướng về mục tiêu. Ở tư thế kết thúc, gần như toàn bộ trọng lượng nằm trên chân trước, gót chân sau nhấc lên và bạn có thể đứng vững vài giây. Nếu bạn bị mất thăng bằng sau cú đánh, đó là dấu hiệu cú swing đang quá mạnh.

## Cách luyện tập
- Tập vung gậy chậm không bóng, dừng lại ở từng giai đoạn để kiểm tra.
- Bắt đầu bằng những cú swing nửa người, khi ổn định mới tăng biên độ.
- Quay video từ phía trước và phía sau để tự quan sát.
Học swing với huấn luyện viên giúp bạn tránh hình thành thói quen sai. Hãy đặt lịch trên website để luyện tập tại Lotus Golf.`,
  },
  {
    slug: 'putting-co-ban-va-giao-an-tap-50-100-bong',
    title: 'Putting cơ bản và giáo án luyện tập với 50 hoặc 100 bóng',
    summary:
      'Putting chiếm gần một nửa số gậy của người mới. Học kỹ thuật gạt bóng cơ bản và cách chia một rổ 50 hoặc 100 bóng thành buổi tập hiệu quả.',
    category: 'Kỹ thuật & luyện tập',
    coverImage: '/images/lotus/choi-putting-ngang.jpg',
    author: 'Lotus Golf',
    isPublished: true,
    content: `Nhiều người mới chỉ thích đánh xa, nhưng phần lớn số gậy trong một vòng chơi lại nằm ở những cú gạt bóng trên green. Cải thiện putting là cách nhanh nhất để giảm điểm số.

## Tư thế putting
- Hai chân rộng bằng vai hoặc hẹp hơn một chút, đứng thoải mái.
- Mắt nằm ngay phía trên hoặc hơi phía trong đường bóng.
- Bóng đặt hơi lệch về phía chân trước so với giữa hai chân.
- Hai cánh tay và vai tạo thành hình tam giác, cổ tay giữ yên.
Cú putt được tạo ra bởi chuyển động lắc của vai, giống như con lắc đồng hồ. Tay và cổ tay chỉ đi theo, không tự bẻ.

## Kiểm soát hướng và tốc độ
Hai yếu tố quyết định một cú putt thành công là hướng và tốc độ. Với người mới, tốc độ thường quan trọng hơn: một cú putt đúng lực sẽ dừng gần lỗ dù hướng hơi lệch, còn một cú putt mạnh quá có thể lăn xa thêm vài mét.
Hãy giữ nhịp đều: độ dài lúc kéo gậy về sau và lúc đẩy gậy về trước nên gần bằng nhau. Muốn bóng đi xa hơn, hãy kéo gậy dài hơn chứ không đánh mạnh tay hơn.

## Đọc green đơn giản
- Quan sát độ dốc từ phía sau bóng nhìn về lỗ.
- Chú ý cảm giác dưới chân khi đi bộ lên green.
- Bóng sẽ trôi theo hướng dốc xuống, nhất là khi gần dừng lại.

## Giáo án mẫu cho một rổ bóng
Ngoài putting, bạn có thể kết hợp với các cú đánh dài ở sân tập. Dưới đây là cách chia rổ bóng hợp lý.
Với rổ 50 bóng (100.000đ):
- 10 bóng khởi động với wedge, vung nửa người.
- 20 bóng với gậy sắt số 7, tập trung vào tiếp xúc bóng.
- 10 bóng với gậy bạn yếu nhất.
- 10 bóng cuối giả lập sân thật: mỗi bóng chọn một mục tiêu và một gậy khác nhau.
Với rổ 100 bóng (200.000đ):
- 15 bóng khởi động với wedge.
- 30 bóng gậy sắt, chia nhỏ mỗi lượt 10 bóng và nghỉ ngắn.
- 25 bóng với hybrid hoặc driver.
- 30 bóng cuối chơi một vòng tưởng tượng: tee shot, cú tiếp cận, cú chip, đổi gậy liên tục.
Kết thúc buổi tập bằng khoảng 15 phút putting ở cự ly 1 đến 3 mét.

## Lời khuyên cuối
Tập putting mỗi tuần, dù chỉ mười lăm phút, sẽ giúp bạn tự tin hơn rất nhiều trên green. Đặt lịch trên website Lotus Golf để có buổi tập trọn vẹn cả đánh xa lẫn gạt bóng.`,
  },

  // ───────────────────────── Luật & thuật ngữ ─────────────────────────
  {
    slug: 'luat-golf-co-ban-cho-vong-choi-giao-huu',
    title: 'Luật golf cơ bản cho một vòng chơi giao hữu',
    summary:
      'Những luật golf cần biết khi ra sân: tối đa 14 gậy, bóng ra ngoài biên, khu vực phạt, bóng không thể đánh và thời gian tìm bóng.',
    category: 'Luật & thuật ngữ',
    coverImage: '/images/lotus/ho-sen-va-golfer.jpg',
    author: 'Lotus Golf',
    isPublished: true,
    content: `Luật golf do R&A và USGA ban hành, được đơn giản hoá đáng kể từ năm 2019. Bạn không cần thuộc hết sách luật để chơi một vòng giao hữu, nhưng nắm những nguyên tắc dưới đây sẽ giúp vòng chơi công bằng, nhanh gọn và vui vẻ hơn.

## Nguyên tắc chung
- Đánh bóng ở vị trí bóng nằm, không di chuyển hay cải thiện vị trí bóng.
- Mỗi người chơi được mang tối đa 14 gậy trong túi.
- Người có bóng xa lỗ nhất thường đánh trước, nhưng trong chơi giao hữu, ai sẵn sàng có thể đánh trước để tiết kiệm thời gian.
- Trên green, bạn được phép đánh dấu, nhấc và lau bóng, cũng như sửa vết bóng rơi.
- Từ năm 2019, bạn có thể để nguyên cờ trong lỗ khi putt mà không bị phạt.

## Bóng ra ngoài biên và bóng mất
Ranh giới ngoài biên (out of bounds) thường được đánh dấu bằng cọc hoặc vạch màu trắng. Nếu bóng ra ngoài biên hoặc bị mất, bạn chịu phạt một gậy và phải đánh lại từ vị trí của cú đánh trước, gọi là phạt gậy và khoảng cách (stroke and distance).
Bạn có tối đa 3 phút để tìm bóng. Nếu không tìm thấy trong thời gian đó, bóng được coi là bóng mất. Nếu nghi ngờ bóng có thể ra ngoài biên hoặc bị mất, hãy đánh một quả bóng dự phòng (provisional ball) để khỏi phải quay lại.
Lưu ý: nhiều sân có luật địa phương riêng cho trường hợp này, hãy hỏi trước khi ra sân.

## Khu vực phạt
Khu vực phạt (penalty area) là hồ nước, mương hoặc vùng được đánh dấu bằng cọc vàng hoặc đỏ. Bạn có thể đánh bóng ngay trong khu vực phạt nếu được, không bị phạt. Nếu không, bạn chịu phạt một gậy và chọn một cách giải thoát:
- Đánh lại từ vị trí cú đánh trước.
- Thả bóng trên đường thẳng nối từ lỗ qua điểm bóng cắt vào mép khu vực phạt, lùi về phía sau bao xa tuỳ ý.
- Với khu vực phạt đỏ, có thêm lựa chọn thả bóng trong phạm vi hai chiều dài gậy tính từ điểm bóng cắt vào mép, không gần lỗ hơn.

## Bóng không thể đánh
Nếu bóng nằm trong bụi rậm hoặc vị trí quá khó, bạn có thể tuyên bố bóng không thể đánh (unplayable) với một gậy phạt và chọn:
- Đánh lại từ vị trí cú đánh trước.
- Thả bóng lùi về phía sau trên đường thẳng nối từ lỗ qua vị trí bóng.
- Thả bóng trong phạm vi hai chiều dài gậy, không gần lỗ hơn.
Khi thả bóng, bạn thả từ độ cao ngang đầu gối.

## Tinh thần của luật
Golf là môn thể thao tự trọng tài, người chơi tự đếm gậy và tự phạt mình. Trung thực chính là luật quan trọng nhất. Muốn thực hành những luật này trên sân thật? Hãy đặt lịch trên website Lotus Golf để chơi một vòng 9 hố.`,
  },
  {
    slug: 'cach-tinh-diem-golf-par-birdie-bogey-handicap',
    title: 'Cách tính điểm trong golf: par, birdie, bogey và handicap',
    summary:
      'Giải thích dễ hiểu các thuật ngữ điểm số trong golf, sự khác nhau giữa stroke play và match play, và handicap là gì.',
    category: 'Luật & thuật ngữ',
    coverImage: '/images/events/event-3.jpg',
    author: 'Lotus Golf',
    isPublished: true,
    content: `Lần đầu nghe các golfer trò chuyện, bạn có thể bối rối với những từ như birdie, bogey hay handicap. Thực ra cách tính điểm trong golf rất logic: mọi thứ đều xoay quanh số gậy bạn cần để đưa bóng vào lỗ.

## Par là gì?
Mỗi lỗ golf có một chỉ số par, là số gậy tiêu chuẩn mà một người chơi giỏi cần để hoàn thành lỗ đó. Phổ biến nhất là các lỗ par 3, par 4 và par 5, tuỳ theo chiều dài. Cộng par của tất cả các lỗ lại, bạn có par của cả sân.
Ví dụ, ở lỗ par 4, nếu bạn cần đúng 4 gậy để đưa bóng vào lỗ, bạn đã đạt par.

## Các thuật ngữ điểm số
- Hole-in-one: đưa bóng vào lỗ chỉ bằng cú đánh đầu tiên, thường xảy ra ở lỗ par 3.
- Albatross: ít hơn par 3 gậy, cực kỳ hiếm.
- Eagle: ít hơn par 2 gậy.
- Birdie: ít hơn par 1 gậy.
- Par: đúng bằng số gậy tiêu chuẩn.
- Bogey: nhiều hơn par 1 gậy.
- Double bogey: nhiều hơn par 2 gậy.
- Triple bogey: nhiều hơn par 3 gậy.
Với người mới, bogey hay double bogey là kết quả rất đáng hài lòng. Một cú par đầu tiên là cột mốc đáng nhớ.

## Stroke play và match play
Có hai thể thức thi đấu chính:
- Stroke play: cộng tổng số gậy của cả vòng, ai ít gậy nhất sẽ thắng. Đây là thể thức của hầu hết các giải chuyên nghiệp.
- Match play: thi đấu theo từng lỗ. Ai ít gậy hơn ở một lỗ sẽ thắng lỗ đó, ai thắng nhiều lỗ hơn sẽ thắng trận.
Match play thường thú vị cho người mới, vì một lỗ chơi tệ chỉ khiến bạn mất lỗ đó chứ không ảnh hưởng cả vòng.

## Handicap giải thích đơn giản
Handicap là con số thể hiện trình độ của người chơi, cho biết trung bình bạn đánh nhiều hơn par khoảng bao nhiêu gậy. Handicap càng thấp, trình độ càng cao.
Nhờ handicap, người mới và người chơi lâu năm vẫn có thể thi đấu công bằng với nhau: người có handicap cao được trừ bớt số gậy tương ứng khi tính điểm. Hiện nay nhiều nơi áp dụng Hệ thống Handicap Thế giới (World Handicap System), với chỉ số handicap tối đa là 54.
Để có handicap chính thức, bạn cần nộp kết quả một số vòng chơi thông qua câu lạc bộ hoặc hiệp hội golf.

## Bắt đầu ghi điểm
Mỗi lần ra sân, hãy ghi lại số gậy từng lỗ vào thẻ điểm. Theo thời gian, bạn sẽ thấy rõ sự tiến bộ của mình. Đặt lịch trên website để chơi vòng 9 hố tại Lotus Golf và bắt đầu thẻ điểm đầu tiên.`,
  },
  {
    slug: 'tu-dien-thuat-ngu-golf-cho-nguoi-moi',
    title: 'Từ điển golf: 20 thuật ngữ người mới cần biết',
    summary:
      'Tee, fairway, rough, bunker, chip, divot... Tổng hợp 20 thuật ngữ golf thông dụng nhất, giải thích ngắn gọn để bạn tự tin khi ra sân.',
    category: 'Luật & thuật ngữ',
    coverImage: '/images/experience/lotus-discovery-1.jpg',
    author: 'Lotus Golf',
    isPublished: true,
    content: `Golf có một kho thuật ngữ riêng, phần lớn bằng tiếng Anh và được giữ nguyên khi dùng ở Việt Nam. Nắm được những từ dưới đây, bạn sẽ dễ dàng hiểu huấn luyện viên, caddie và bạn chơi cùng.

## Các khu vực trên sân
- Tee (tee box): khu vực phát bóng ở đầu mỗi lỗ. Tee cũng là tên cái chốt nhỏ để kê bóng lên khi phát bóng.
- Fairway: dải cỏ cắt ngắn nối từ tee đến green, là nơi lý tưởng để bóng rơi.
- Rough: vùng cỏ dài hơn hai bên fairway, đánh từ đây khó hơn.
- Green: khu vực cỏ cắt rất ngắn và mịn, nơi có lỗ golf.
- Bunker: hố cát, thường nằm gần green hoặc hai bên fairway.
- Penalty area: khu vực phạt như hồ nước, mương, được đánh dấu bằng cọc vàng hoặc đỏ.
- Out of bounds (OB): khu vực ngoài biên, thường đánh dấu bằng cọc trắng.
- Flagstick (cờ): cây cờ cắm trong lỗ để người chơi nhìn thấy vị trí lỗ từ xa.

## Các loại cú đánh
- Drive: cú phát bóng đi xa từ tee, thường dùng gậy driver.
- Approach: cú đánh tiếp cận, đưa bóng lên green.
- Chip: cú đánh ngắn, bóng bay thấp rồi lăn về phía lỗ.
- Pitch: cú đánh ngắn nhưng bóng bay cao hơn và lăn ít hơn chip.
- Putt: cú gạt bóng trên green bằng gậy putter.
- Mulligan: cú đánh lại không tính gậy, chỉ được chấp nhận trong chơi giao hữu khi cả nhóm đồng ý, không có trong luật chính thức.

## Những từ thường nghe trên sân
- Divot: mảng cỏ bị gậy xén lên khi đánh bóng, hoặc vết lõm do mảng cỏ đó để lại.
- Ball mark (pitch mark): vết lõm trên green do bóng rơi xuống.
- Fore!: tiếng hô cảnh báo khi bóng bay về phía người khác. Nghe thấy, hãy cúi thấp và che đầu.
- Caddie: người hỗ trợ mang túi gậy, tư vấn đường bóng và đọc green.
- Handicap: chỉ số thể hiện trình độ người chơi.
- Par: số gậy tiêu chuẩn để hoàn thành một lỗ.

## Mẹo ghi nhớ
Thay vì học thuộc, hãy dùng các từ này mỗi lần ra sân tập. Khi đánh xong một cú, thử gọi tên nó: đây là cú chip, kia là cú pitch. Chỉ sau vài buổi, những thuật ngữ này sẽ trở nên quen thuộc như tiếng mẹ đẻ.
Bạn có thể luyện tập đủ loại cú đánh, từ drive đến putt, tại Lotus Golf. Đặt lịch trên website để bắt đầu.`,
  },

  // ───────────────────────── Dụng cụ & trang phục ─────────────────────────
  {
    slug: 'tui-gay-golf-cho-nguoi-moi-can-nhung-gay-nao',
    title: 'Túi gậy cho người mới: cần những gậy nào?',
    summary:
      'Người mới không cần đủ 14 gậy. Tìm hiểu vai trò của driver, hybrid, gậy sắt, wedge, putter và bộ gậy tối giản để bắt đầu.',
    category: 'Dụng cụ & trang phục',
    coverImage: '/images/academy/program-5.jpg',
    author: 'Lotus Golf',
    isPublished: true,
    content: `Luật golf cho phép mang tối đa 14 gậy, nhưng điều đó không có nghĩa người mới phải mua đủ 14 gậy ngay từ đầu. Một bộ gậy gọn nhẹ giúp bạn tập trung học kỹ thuật và tiết kiệm chi phí.

## Các nhóm gậy chính
- Driver: gậy dài nhất, đầu gậy lớn, dùng để phát bóng đi xa từ tee. Đây cũng là gậy khó điều khiển nhất với người mới.
- Gỗ fairway (fairway wood): đánh xa từ fairway hoặc thay driver khi phát bóng.
- Hybrid: kết hợp giữa gỗ và sắt, dễ đánh hơn các gậy sắt dài. Rất được người mới ưa chuộng.
- Gậy sắt (iron): đánh tầm trung, số càng nhỏ đánh càng xa, số càng lớn bóng bay càng cao và ngắn.
- Wedge: gậy có độ loft lớn, dùng cho các cú đánh ngắn quanh green và thoát bunker.
- Putter: gậy gạt bóng trên green, là gậy bạn dùng nhiều nhất trong mỗi vòng chơi.

## Bộ gậy tối giản cho người mới
Bạn có thể bắt đầu với khoảng 7 đến 9 gậy:
- 1 driver hoặc gỗ fairway dễ đánh.
- 1 đến 2 gậy hybrid để thay cho gậy sắt dài.
- Gậy sắt từ số 6 hoặc 7 đến số 9.
- 1 pitching wedge và 1 sand wedge.
- 1 putter.
Nhiều hãng có bán bộ gậy trọn gói dành cho người mới với túi đựng, giá hợp lý hơn so với mua lẻ.

## Thuê gậy hay mua gậy?
Trong vài tháng đầu, thuê gậy là lựa chọn rất hợp lý. Bạn có thể thử nhiều loại gậy, hiểu cú swing của mình trước khi quyết định đầu tư. Tại Lotus Golf, bộ gậy thuê có giá 100.000đ/bộ, phù hợp cho cả buổi tập ở sân tập lẫn vòng chơi 9 hố.
Khi đã chơi đều đặn và muốn mua gậy riêng, hãy cân nhắc:
- Độ cứng cán gậy (shaft) phù hợp với tốc độ vung của bạn.
- Chiều dài gậy phù hợp với chiều cao và tư thế đứng.
- Đầu gậy có độ ổn định cao (thường được gọi là gậy dễ đánh, nhiều độ tha thứ).

## Đừng quên phụ kiện
- Găng tay golf giúp bám gậy và bảo vệ da tay.
- Tee gỗ hoặc nhựa để kê bóng.
- Dụng cụ sửa vết bóng trên green.
- Khăn nhỏ để lau gậy và bóng.
Một túi gậy vừa đủ sẽ giúp bạn chơi nhẹ nhàng và tự tin hơn. Hãy đặt lịch trên website, thuê gậy tại sân và tìm ra những cây gậy hợp với bạn nhất.`,
  },
  {
    slug: 'chon-bong-golf-phu-hop-cho-nguoi-moi',
    title: 'Chọn bóng golf: loại nào phù hợp với người mới?',
    summary:
      'Bóng golf có nhiều loại với cấu tạo và giá rất khác nhau. Hiểu những điểm cơ bản để chọn bóng vừa túi tiền và hợp trình độ.',
    category: 'Dụng cụ & trang phục',
    coverImage: '/images/academy/program-8.jpg',
    author: 'Lotus Golf',
    isPublished: true,
    content: `Nhìn bề ngoài, bóng golf nào cũng trắng và tròn như nhau. Nhưng bên trong, mỗi loại bóng được thiết kế cho một kiểu người chơi khác nhau. Chọn đúng bóng giúp bạn chơi thoải mái hơn mà không tốn quá nhiều tiền.

## Cấu tạo bóng golf
Bóng golf được phân loại theo số lớp cấu tạo:
- Bóng 2 lớp: lõi lớn và vỏ cứng, bền, bay xa, ít xoáy. Giá thường rẻ, rất phù hợp với người mới.
- Bóng 3 lớp: có thêm lớp giữa, cân bằng giữa khoảng cách và cảm giác khi đánh ngắn.
- Bóng 4 đến 5 lớp: vỏ mềm, tạo nhiều xoáy, giúp người chơi giỏi kiểm soát bóng quanh green. Giá cao hơn đáng kể.
Những vết lõm nhỏ trên bề mặt bóng (dimple) giúp bóng bay ổn định và xa hơn trong không khí.

## Độ nén và cảm giác
Độ nén (compression) cho biết bóng cứng hay mềm. Bóng có độ nén thấp mềm hơn, dễ nén khi chạm gậy, thích hợp với người có tốc độ vung chậm như người mới, phụ nữ, người lớn tuổi và trẻ em. Bóng có độ nén cao hợp với người vung gậy nhanh.
Với người mới, bóng mềm thường cho cảm giác dễ chịu hơn và giúp bóng bay xa hơn một chút.

## Lời khuyên cho người mới
- Chọn bóng 2 lớp, giá hợp lý. Người mới thường mất bóng khá nhiều, dùng bóng đắt sẽ rất tốn kém.
- Không nhất thiết dùng bóng cao cấp như các golfer chuyên nghiệp, sự khác biệt chỉ rõ khi bạn đã kiểm soát tốt cú đánh.
- Bóng màu vàng, cam hoặc xanh dễ tìm hơn trên cỏ và khi trời sáng gắt.
- Cân nhắc mua bóng đã qua sử dụng còn tốt để tập.
- Khi đã chơi đều, hãy dùng cố định một loại bóng để cảm giác đánh ổn định.

## Đánh dấu bóng của bạn
Theo luật golf, bạn cần nhận diện được bóng của mình. Hãy dùng bút vẽ một ký hiệu nhỏ lên bóng, ví dụ hai chấm hoặc chữ cái đầu tên. Việc này giúp tránh đánh nhầm bóng của người khác, một lỗi bị phạt hai gậy trong thi đấu stroke play.
Lưu ý: ở sân tập, bạn sẽ dùng bóng tập của sân, không cần mang bóng riêng. Bóng riêng chỉ cần khi bạn ra sân chơi. Đặt lịch trên website Lotus Golf để vừa tập ở sân tập vừa trải nghiệm sân 9 hố.`,
  },
  {
    slug: 'trang-phuc-golf-va-meo-choi-golf-troi-nang-sai-gon',
    title: 'Trang phục golf đúng chuẩn và mẹo chơi golf dưới nắng Sài Gòn',
    summary:
      'Mặc gì khi chơi golf, chọn giày ra sao và làm sao để chơi khoẻ dưới cái nắng nóng của Sài Gòn. Hướng dẫn ngắn gọn cho người mới.',
    category: 'Dụng cụ & trang phục',
    coverImage: '/images/experience/weekend-golf-1.jpg',
    author: 'Lotus Golf',
    isPublished: true,
    content: `Golf là môn thể thao có quy định trang phục riêng. Ăn mặc đúng chuẩn không chỉ thể hiện sự tôn trọng với sân và người chơi khác, mà còn giúp bạn vận động thoải mái hơn, nhất là dưới thời tiết nóng ẩm của Sài Gòn.

## Quy tắc trang phục cơ bản
- Áo có cổ (áo polo) là lựa chọn tiêu chuẩn cho cả nam và nữ.
- Quần dài kaki, quần golf hoặc quần short lịch sự dài gần đầu gối. Nữ có thể mặc váy golf.
- Không mặc quần jean, áo ba lỗ, đồ bơi hoặc quần áo thể thao quá ngắn khi ra sân.
- Ưu tiên chất liệu thoáng khí, thấm hút mồ hôi và co giãn tốt.
Mỗi sân golf có thể có quy định riêng. Khi chưa chắc, hãy chọn trang phục lịch sự, kín đáo.

## Giày golf
Giày golf có đế bám giúp bạn đứng vững khi vung gậy, nhất là trên cỏ ướt. Hiện nay hầu hết các sân yêu cầu giày đế mềm (soft spike) hoặc giày không đinh (spikeless), vì đinh kim loại làm hỏng mặt green.
Ở sân tập, giày thể thao đế mềm, bám tốt là đủ cho người mới. Khi bắt đầu ra sân thường xuyên, một đôi giày golf sẽ giúp bạn ổn định hơn đáng kể.

## Mẹo chơi golf dưới nắng Sài Gòn
Thời tiết Sài Gòn nóng quanh năm, nắng gắt vào buổi trưa. Để chơi khoẻ và an toàn:
- Chọn giờ chơi buổi sáng sớm hoặc chiều muộn khi có thể.
- Đội mũ hoặc nón rộng vành, đeo kính râm.
- Thoa kem chống nắng trước khi ra sân khoảng 15 đến 20 phút và thoa lại sau vài giờ.
- Mang áo chống nắng tay dài hoặc ống tay chống nắng.
- Uống nước đều đặn từng ngụm nhỏ, không đợi khát mới uống. Có thể bổ sung nước điện giải khi ra nhiều mồ hôi.
- Mang khăn lạnh hoặc khăn nhỏ để lau mồ hôi, giữ tay khô khi cầm gậy.

## Nhận biết dấu hiệu say nắng
Nếu thấy chóng mặt, buồn nôn, đau đầu hoặc da nóng đỏ, hãy dừng chơi ngay, vào chỗ râm mát, uống nước và báo cho người đi cùng hoặc nhân viên sân. Sức khoẻ luôn quan trọng hơn bất kỳ cú đánh nào.

## Chuẩn bị gọn gàng
Một chiếc túi nhỏ với mũ, kem chống nắng, nước, khăn và một áo thay là đủ cho buổi chơi trọn vẹn. Sau vòng chơi, bạn có thể nghỉ ngơi, giải nhiệt tại Cà Phê Lotus. Đặt lịch trên website để chọn khung giờ mát mẻ nhất.`,
  },

  // ───────────────────────── Văn hoá sân golf ─────────────────────────
  {
    slug: 'nghi-thuc-tren-san-golf-nguoi-moi-can-biet',
    title: 'Nghi thức trên sân golf: những điều người mới cần biết',
    summary:
      'Giữ im lặng khi người khác đánh, đứng đúng vị trí và hô "Fore!" khi cần. Những nghi thức cơ bản giúp vòng chơi an toàn và lịch sự.',
    category: 'Văn hoá sân golf',
    coverImage: '/images/lotus/loi-di-khuon-vien.jpg',
    author: 'Lotus Golf',
    isPublished: true,
    content: `Golf được mệnh danh là môn thể thao của quý ông, không phải vì nó dành riêng cho ai, mà vì người chơi luôn đề cao sự tôn trọng lẫn nhau. Những nghi thức (etiquette) dưới đây không quá phức tạp, nhưng sẽ giúp bạn được bạn chơi quý mến ngay từ vòng đầu tiên.

## Giữ im lặng và tập trung
Khi một người chuẩn bị đánh bóng, cả nhóm cần giữ im lặng và đứng yên. Một tiếng nói, tiếng điện thoại hay một chuyển động nhỏ trong tầm mắt cũng có thể làm người đánh mất tập trung.
- Để điện thoại ở chế độ im lặng.
- Ngừng trò chuyện khi người khác vào tư thế chuẩn bị.
- Không vung gậy thử khi người khác đang đánh.

## Đứng đúng vị trí
Vị trí đứng vừa liên quan đến sự an toàn, vừa thể hiện sự tôn trọng.
- Đứng phía bên cạnh, đối diện người đánh, ở khoảng cách an toàn ngoài tầm vung gậy.
- Không đứng phía trước người đánh hoặc ngay sau lưng theo hướng đường bóng.
- Trên green, không bước lên đường bóng của người khác, tức đường tưởng tượng từ bóng của họ đến lỗ.
- Không để bóng của mình chặn đường putt của người khác; hãy đánh dấu và nhấc bóng lên nếu được yêu cầu.

## Hô "Fore!" khi cần
Nếu bóng của bạn bay về phía người khác, hãy hô to "Fore!" ngay lập tức. Đây là tiếng cảnh báo quốc tế trên sân golf. Đừng ngại hô, một tiếng hô kịp lúc có thể tránh được tai nạn.
Khi nghe tiếng "Fore!", đừng ngẩng lên tìm bóng. Hãy cúi thấp, dùng tay che đầu và quay lưng về phía bóng có thể bay tới.

## Những cử chỉ nhỏ, ý nghĩa lớn
- Chào hỏi bạn chơi khi bắt đầu và bắt tay khi kết thúc vòng.
- Khen ngợi khi người khác có cú đánh đẹp.
- Giữ bình tĩnh, không ném gậy hay to tiếng khi đánh hỏng.
- Trung thực khi đếm gậy và tự nhận phạt.
- Cảm ơn caddie và nhân viên sân.

## Lời kết
Nghi thức golf thực chất là cách cư xử tử tế và quan tâm đến người khác. Khi bạn tôn trọng sân và bạn chơi, golf sẽ trở thành trải nghiệm dễ chịu cho tất cả mọi người. Hãy đặt lịch trên website và cùng Lotus Golf tạo nên một sân chơi văn minh, thân thiện.`,
  },
  {
    slug: 'toc-do-choi-golf-ready-golf-va-cho-nhom-sau-di-truoc',
    title: 'Tốc độ chơi: ready golf và khi nào nên nhường nhóm sau',
    summary:
      'Chơi chậm là phiền toái lớn trên sân golf. Tìm hiểu cách chơi ready golf và cách nhường nhóm phía sau để vòng chơi luôn trôi chảy.',
    category: 'Văn hoá sân golf',
    coverImage: '/images/lotus/ho-sen-va-golfer.jpg',
    author: 'Lotus Golf',
    isPublished: true,
    content: `Một vòng golf vui vẻ không chỉ phụ thuộc vào cú đánh của bạn, mà còn ở nhịp chơi của cả sân. Khi một nhóm chơi chậm, tất cả các nhóm phía sau đều phải chờ đợi. Giữ tốc độ chơi hợp lý là trách nhiệm của mọi người chơi, kể cả người mới.

## Ready golf là gì?
Theo truyền thống, người có bóng xa lỗ nhất sẽ đánh trước. Ready golf nghĩa là ai sẵn sàng thì đánh trước, miễn là an toàn. Luật golf từ năm 2019 khuyến khích cách chơi này trong các vòng stroke play giao hữu.
Một số ví dụ về ready golf:
- Người đến bóng trước và đã chọn gậy xong có thể đánh luôn.
- Người đánh ngắn ở tee có thể phát bóng trước trong khi người đánh xa còn chuẩn bị.
- Ai putt gần lỗ có thể đánh nốt cho xong thay vì đánh dấu và chờ.

## Mẹo giữ nhịp chơi
- Chọn gậy và nghĩ cú đánh trong lúc chờ người khác, để khi tới lượt chỉ cần đánh.
- Giới hạn vung gậy thử, một đến hai lần là đủ.
- Mang theo vài gậy khi đi tới bóng nếu chưa chắc khoảng cách.
- Đặt túi gậy ở phía green hướng về tee tiếp theo.
- Rời green ngay sau khi cả nhóm hoàn thành, ghi điểm ở tee lỗ tiếp theo.
- Nếu đã đánh quá nhiều gậy ở một lỗ, hãy nhặt bóng lên và chuyển sang lỗ sau. Trong chơi giao hữu, điều này hoàn toàn được chấp nhận.
- Thời gian tìm bóng tối đa chỉ là 3 phút.

## Khi nào nên cho nhóm sau đi trước?
Nếu nhóm của bạn để mất khoảng cách với nhóm phía trước, trong khi nhóm phía sau phải liên tục đứng chờ, hãy mời họ đi trước (play through). Đây là cử chỉ lịch sự, giúp cả hai nhóm thoải mái hơn.
- Ra hiệu và đứng sang một bên an toàn để nhóm sau đánh.
- Thường nên mời nhóm sau đi trước ở tee hoặc khi cả nhóm đang ở green.
- Nhóm ít người hơn thường di chuyển nhanh hơn, hãy cân nhắc nhường họ.
Ngược lại, khi bạn là nhóm phía sau, hãy kiên nhẫn chờ được mời. Đừng đánh bóng khi nhóm phía trước còn trong tầm bóng của bạn.

## Tốc độ chơi ở sân 9 hố
Sân 9 hố thường có nhiều người mới, nên mỗi người góp một chút tinh ý sẽ giúp cả sân thoải mái. Mục tiêu đơn giản: luôn bám sát nhóm phía trước, không cần vội vàng. Đặt lịch trên website để có khung giờ chơi phù hợp tại Lotus Golf.`,
  },
  {
    slug: 'giu-gin-san-golf-sua-divot-vet-bong-cao-bunker',
    title: 'Giữ gìn sân golf: sửa divot, sửa vết bóng và cào bunker',
    summary:
      'Mỗi người chơi đều có trách nhiệm giữ sân đẹp cho người sau. Hướng dẫn cách sửa divot, sửa vết bóng trên green và cào bunker đúng cách.',
    category: 'Văn hoá sân golf',
    coverImage: '/images/lotus/mat-san-co-ngang.jpg',
    author: 'Lotus Golf',
    isPublished: true,
    content: `Có một câu nói quen thuộc trong giới golf: hãy để lại sân đẹp hơn lúc bạn đến. Mỗi người chơi đều để lại dấu vết trên sân, từ mảng cỏ bị xén đến vết lõm trên green hay dấu chân trong bunker. Sửa lại những dấu vết này là phép lịch sự cơ bản với những người chơi sau.

## Sửa divot trên fairway
Khi đánh gậy sắt, đầu gậy thường xén lên một mảng cỏ gọi là divot. Đó là dấu hiệu của cú đánh xuống đúng kỹ thuật, nhưng vết lõm để lại cần được xử lý.
- Nếu mảng cỏ còn nguyên, hãy nhặt lên, đặt lại đúng chỗ và dùng chân ấn nhẹ cho chặt.
- Nếu sân có cát hoặc hỗn hợp hạt giống để lấp divot, hãy đổ vào vết lõm và san phẳng.
- Ở sân tập, hãy đánh bóng theo hàng, mỗi cú lùi lại một chút, thay vì đánh tản mát làm hỏng cả khu vực.

## Sửa vết bóng trên green
Khi bóng rơi xuống green từ trên cao, nó thường tạo một vết lõm nhỏ (ball mark). Nếu không sửa, cỏ ở đó có thể mất nhiều ngày mới phục hồi, và mặt green trở nên gồ ghề.
- Dùng dụng cụ sửa vết bóng hoặc một chiếc tee, cắm vào mép ngoài của vết lõm.
- Đẩy nhẹ phần cỏ từ mép vào giữa, lặp lại quanh vết lõm.
- Không nạy phần đất từ dưới lên, vì làm vậy sẽ làm đứt rễ cỏ.
- Dùng mặt dưới của putter ấn nhẹ cho phẳng.
Thói quen tốt: sửa vết bóng của bạn và thêm một vết khác bạn thấy trên green.

## Cào bunker sau khi đánh
Sau khi đánh bóng ra khỏi bunker, hãy dùng cào để san phẳng vết gậy và dấu chân của bạn.
- Đi vào và ra khỏi bunker ở phía thấp, gần vị trí bóng nhất.
- Cào đều các vết lõm, kể cả dấu chân trên đường đi.
- Đặt lại cào theo quy định của sân, thường là bên ngoài hoặc bên trong bunker.

## Những điều nhỏ khác
- Không kéo xe đẩy hoặc đặt túi gậy lên green.
- Không đi lại quá gần lỗ, tránh giẫm lên mép lỗ.
- Cắm cờ cẩn thận, không làm hỏng mép lỗ.
- Bỏ rác đúng nơi quy định.
Một sân golf đẹp là thành quả của cả đội ngũ chăm sóc sân và của từng người chơi. Hãy đặt lịch trên website và cùng Lotus Golf giữ gìn mặt sân xanh mát cho mọi người.`,
  },

  // ───────────────────────── Tin tức (bản nháp) ─────────────────────────
  {
    slug: 'lotus-golf-ra-mat-website-dat-lich-moi',
    title: 'Lotus Golf ra mắt website đặt lịch mới',
    summary:
      'Đặt lịch tập, chơi 9 hố và học golf tại Lotus Golf chỉ trong 3 bước, không cần tài khoản, thanh toán tại quầy. Hỗ trợ tiếng Việt, tiếng Anh và tiếng Hàn.',
    category: 'Tin tức',
    coverImage: '/images/lotus/hoa-sen.jpg',
    author: 'Lotus Golf',
    isPublished: false,
    content: `(Bản mẫu — sửa các chỗ trong ngoặc vuông trước khi đăng)
Từ ngày [ngày], Lotus Golf chính thức ra mắt website đặt lịch mới, giúp khách hàng chủ động chọn giờ tập, giờ chơi mà không cần gọi điện hay chờ xác nhận lâu.

## Đặt lịch chỉ trong 3 bước
Toàn bộ quá trình đặt lịch trên website được rút gọn còn ba bước:
- Bước 1: Chọn lịch, gồm ngày và khung giờ bạn muốn đến.
- Bước 2: Điền thông tin liên hệ và chọn dịch vụ.
- Bước 3: Kiểm tra lại và xác nhận.
Bạn không cần tạo tài khoản. Sau khi xác nhận, bạn chỉ cần đến sân đúng giờ và thanh toán tại quầy.

## Đặt được những gì?
Trên website, bạn có thể đặt lịch cho các dịch vụ của Lotus Golf như:
- Sân tập (driving range) với rổ 50 bóng hoặc 100 bóng.
- Vòng chơi 9 hố.
- Buổi học golf cùng huấn luyện viên.
- [Dịch vụ khác nếu có]

## Hỗ trợ ba ngôn ngữ
Website có phiên bản tiếng Việt, tiếng Anh và tiếng Hàn, thuận tiện cho khách trong nước cũng như bạn bè quốc tế đang sinh sống và làm việc tại TP.HCM.

## Bắt đầu ngay
Truy cập trang đặt lịch trên website Lotus Golf để chọn giờ phù hợp. Nếu cần hỗ trợ, vui lòng liên hệ hotline hoặc nhắn tin qua [kênh liên hệ].
Lotus Golf, 9 Liên Phường, Bình Trưng, Thủ Đức, TP.HCM. Hẹn gặp bạn trên sân!`,
  },
  {
    slug: 'uu-dai-ngay-thu-tu-choi-9-ho-200000d',
    title: 'Ưu đãi Ngày Thứ Tư: chơi 9 hố chỉ 200.000đ',
    summary:
      'Mỗi thứ Tư, chơi vòng 9 hố tại Lotus Golf chỉ 200.000đ trong khung giờ 09:00 đến 15:00. Đặt lịch trên website, thanh toán tại quầy.',
    category: 'Tin tức',
    coverImage: '/images/promos/khuyen-mai-thu-tu.jpg',
    author: 'Lotus Golf',
    isPublished: false,
    content: `(Bản mẫu — sửa các chỗ trong ngoặc vuông trước khi đăng)
Giữa tuần là thời điểm lý tưởng để ra sân: sân thoáng, không khí thư thái và nay còn có giá ưu đãi. Lotus Golf giới thiệu chương trình Ưu đãi Ngày Thứ Tư dành cho tất cả người chơi.

## Nội dung ưu đãi
- Vòng chơi 9 hố chỉ 200.000đ.
- Áp dụng vào mỗi thứ Tư, khung giờ 09:00 đến 15:00.
- Thời gian chương trình: từ [ngày bắt đầu] đến [ngày kết thúc].
- Điều kiện áp dụng: [ghi rõ tee dài hay tee ngắn, số người tối đa mỗi nhóm, có áp dụng cùng ưu đãi khác hay không].

## Ai nên tham gia?
Đây là cơ hội tuyệt vời cho:
- Người mới muốn thử chơi trên sân thật với chi phí thấp.
- Người đi làm có lịch linh hoạt giữa tuần.
- Nhóm bạn, đồng nghiệp muốn có một buổi giao lưu nhẹ nhàng.
Nếu chưa có gậy, bạn có thể thuê bộ gậy tại sân với giá 100.000đ/bộ.

## Cách đặt chỗ
Đặt lịch trên website Lotus Golf, chọn thứ Tư và khung giờ trong khoảng 09:00 đến 15:00. Không cần tạo tài khoản, thanh toán tại quầy khi đến. Số lượng chỗ mỗi khung giờ có hạn, bạn nên đặt trước để giữ giờ đẹp.

## Kết hợp trọn vẹn
Sau vòng chơi, hãy dành thời gian thư giãn tại Cà Phê Lotus hoặc dùng bữa tại Lotus Restaurant, khu vườn bên hồ sen. Hẹn gặp bạn vào thứ Tư này tại Lotus Golf!`,
  },
  {
    slug: 'lich-hoat-dong-lotus-golf-dip-tet',
    title: 'Lịch hoạt động của Lotus Golf dịp Tết [năm]',
    summary:
      'Thông báo giờ mở cửa sân tập, sân 9 hố, Cà Phê Lotus và Lotus Restaurant trong những ngày Tết Nguyên đán.',
    category: 'Tin tức',
    coverImage: '/images/lotus/choi-sen-cau-go.jpg',
    author: 'Lotus Golf',
    isPublished: false,
    content: `(Bản mẫu — sửa các chỗ trong ngoặc vuông trước khi đăng)
Nhân dịp Tết Nguyên đán [năm], Lotus Golf xin gửi lời chúc năm mới an khang, thịnh vượng đến quý khách và gia đình. Để quý khách thuận tiện sắp xếp kế hoạch tập luyện và vui chơi, chúng tôi xin thông báo lịch hoạt động trong dịp Tết như sau.

## Lịch hoạt động
- Từ [ngày] đến [ngày]: hoạt động bình thường, [giờ mở cửa] đến [giờ đóng cửa].
- [Ngày] (30 Tết): mở cửa từ [giờ mở cửa] đến [giờ đóng cửa].
- Từ [ngày] đến [ngày] (mùng 1 đến mùng [số]): [tạm nghỉ / mở cửa từ giờ nào đến giờ nào].
- Từ [ngày] (mùng [số]): hoạt động trở lại bình thường.

## Các khu vực dịch vụ
- Sân tập và sân 9 hố: [giờ hoạt động trong dịp Tết].
- Lớp học golf: [tạm nghỉ hoặc lịch học riêng].
- Cà Phê Lotus: [giờ mở cửa].
- Lotus Restaurant: [giờ mở cửa, thực đơn Tết nếu có].

## Lưu ý khi đặt lịch
Những ngày đầu năm thường đông khách, quý khách nên đặt lịch trên website trước để giữ khung giờ mong muốn. Thanh toán tại quầy như thường lệ. [Ghi chú về giá dịch vụ dịp Tết nếu có thay đổi].
Mọi thắc mắc, vui lòng liên hệ hotline của Lotus Golf để được hỗ trợ.
Chúc quý khách một mùa xuân vui khoẻ và một năm mới với thật nhiều cú đánh đẹp!`,
  },

  // ───────────────────────── Sự kiện (bản nháp) ─────────────────────────
  {
    slug: 'giai-golf-giao-huu-hang-thang-lotus-golf',
    title: 'Giải golf giao hữu hằng tháng tại Lotus Golf – tháng [tháng]',
    summary:
      'Giải giao hữu 9 hố hằng tháng dành cho mọi trình độ, chơi vui, kết nối và tranh các giải thưởng hấp dẫn tại Lotus Golf.',
    category: 'Sự kiện',
    coverImage: '/images/lotus/ho-sen-va-golfer.jpg',
    author: 'Lotus Golf',
    isPublished: false,
    content: `(Bản mẫu — sửa các chỗ trong ngoặc vuông trước khi đăng)
Lotus Golf tổ chức giải golf giao hữu hằng tháng, nơi các golfer ở mọi trình độ cùng thi đấu, giao lưu và tận hưởng một buổi chơi golf vui vẻ trên sân 9 hố.

## Thời gian & địa điểm
- Ngày thi đấu: [ngày].
- Giờ tập trung: [giờ]. Giờ xuất phát: [giờ].
- Địa điểm: Lotus Golf, 9 Liên Phường, Bình Trưng, Thủ Đức, TP.HCM.

## Thể thức / Chương trình
- Thể thức: [stroke play / Stableford / chơi theo nhóm], 9 hố.
- Chia bảng: [bảng tee dài và bảng tee ngắn cho người mới, hoặc theo handicap].
- Số lượng: tối đa [số lượng] người chơi, chia nhóm [số người] người.
Chương trình dự kiến:
- [giờ]: Đón khách, nhận thẻ điểm, khởi động tại sân tập.
- [giờ]: Phổ biến luật và xuất phát.
- [giờ]: Kết thúc vòng đấu, tổng kết điểm.
- [giờ]: Trao giải và giao lưu tại [Cà Phê Lotus / Lotus Restaurant].

## Giải thưởng
- Giải Nhất, Nhì, Ba mỗi bảng: [giải thưởng].
- Giải cú đánh gần cờ nhất (Nearest to the Pin): [giải thưởng].
- Giải Hole-in-one: [giải thưởng].

## Đăng ký
- Phí tham gia: [phí tham gia], bao gồm [phí sân, nước uống, bữa ăn...].
- Hạn đăng ký: [ngày].
- Cách đăng ký: liên hệ hotline của Lotus Golf hoặc đặt lịch trên website và ghi chú tên giải.
Số chỗ có hạn, hãy đăng ký sớm để không bỏ lỡ!`,
  },
  {
    slug: 'ngay-hoi-golf-gia-dinh-va-tre-em',
    title: 'Ngày hội golf gia đình & trẻ em',
    summary:
      'Một ngày vui chơi cho cả nhà: trò chơi golf cho trẻ em, thử thách gia đình, hướng dẫn từ huấn luyện viên và quà tặng hấp dẫn.',
    category: 'Sự kiện',
    coverImage: '/images/lotus/nha-hang-ben-dam-sen.jpg',
    author: 'Lotus Golf',
    isPublished: false,
    content: `(Bản mẫu — sửa các chỗ trong ngoặc vuông trước khi đăng)
Golf không chỉ dành cho người lớn. Ngày hội golf gia đình & trẻ em tại Lotus Golf là dịp để ba mẹ và các bé cùng vận động ngoài trời, làm quen với golf qua những trò chơi vui nhộn và gắn kết hơn bên nhau.

## Thời gian & địa điểm
- Ngày: [ngày].
- Thời gian: từ [giờ] đến [giờ].
- Địa điểm: Lotus Golf, 9 Liên Phường, Bình Trưng, Thủ Đức, TP.HCM.
- Độ tuổi trẻ em tham gia: [độ tuổi].

## Thể thức / Chương trình
- [giờ]: Đón khách, nhận vòng tay tham gia và khởi động cùng huấn luyện viên.
- [giờ]: Lớp golf nhập môn cho trẻ em: cầm gậy, đứng và đánh những quả bóng đầu tiên.
- [giờ]: Trò chơi gia đình: thử thách putting, đánh bóng vào mục tiêu, tiếp sức giữa ba mẹ và bé.
- [giờ]: Nghỉ giải lao, ăn nhẹ tại [Cà Phê Lotus / Lotus Restaurant].
- [giờ]: Trao quà và chụp ảnh lưu niệm.
Dụng cụ tập cho trẻ em và người lớn: [sân chuẩn bị sẵn / tự mang theo].

## Quà tặng
- Quà cho mỗi bé tham gia: [quà tặng].
- Giải cho gia đình chiến thắng thử thách: [giải thưởng].

## Đăng ký
- Phí tham gia: [phí tham gia] mỗi gia đình (gồm [số người] người).
- Số lượng: tối đa [số lượng] gia đình.
- Hạn đăng ký: [ngày].
- Cách đăng ký: liên hệ hotline của Lotus Golf hoặc đặt lịch trên website và ghi chú tên sự kiện, số người lớn và số trẻ em.
Lưu ý: trẻ em cần có ba mẹ hoặc người lớn đi kèm trong suốt chương trình.`,
  },
  {
    slug: 'lop-trai-nghiem-golf-mien-phi-cho-nguoi-moi',
    title: 'Lớp trải nghiệm golf miễn phí cho người mới',
    summary:
      'Chưa từng chơi golf? Tham gia lớp trải nghiệm miễn phí, được huấn luyện viên hướng dẫn những cú đánh đầu tiên tại Lotus Golf.',
    category: 'Sự kiện',
    coverImage: '/images/lotus/choi-putting-ngang.jpg',
    author: 'Lotus Golf',
    isPublished: false,
    content: `(Bản mẫu — sửa các chỗ trong ngoặc vuông trước khi đăng)
Bạn tò mò về golf nhưng chưa biết bắt đầu từ đâu? Lotus Golf mở lớp trải nghiệm golf miễn phí dành cho người chưa từng chơi, để bạn tự tay thực hiện những cú đánh đầu tiên dưới sự hướng dẫn của huấn luyện viên.

## Thời gian & địa điểm
- Ngày: [ngày].
- Ca học: [giờ] hoặc [giờ], mỗi ca khoảng [thời lượng].
- Địa điểm: Lotus Golf, 9 Liên Phường, Bình Trưng, Thủ Đức, TP.HCM.

## Thể thức / Chương trình
Mỗi ca học gồm:
- Giới thiệu ngắn về golf, sân tập và các loại gậy.
- Hướng dẫn cách cầm gậy và tư thế chuẩn bị.
- Thực hành những cú swing nhỏ tại sân tập.
- Làm quen với putting.
- Giải đáp thắc mắc và tư vấn lộ trình học tiếp theo.
Học viên được [sử dụng gậy và bóng tập miễn phí trong buổi học]. Mỗi ca tối đa [số lượng] người để huấn luyện viên có thể hướng dẫn kỹ từng bạn.

## Chuẩn bị
- Trang phục thoải mái, áo có cổ, giày thể thao đế mềm.
- Mũ, nước uống và kem chống nắng.

## Đăng ký
- Phí tham gia: miễn phí [hoặc ghi điều kiện nếu có].
- Số lượng: [số lượng] người mỗi ca, ưu tiên người đăng ký trước.
- Hạn đăng ký: [ngày].
- Cách đăng ký: liên hệ hotline của Lotus Golf hoặc đặt lịch trên website và ghi chú tham gia lớp trải nghiệm.
Sau buổi học, nếu bạn muốn tiếp tục, huấn luyện viên sẽ tư vấn khoá học phù hợp. [Ưu đãi dành cho học viên đăng ký khoá học sau buổi trải nghiệm, nếu có].`,
  },
];
