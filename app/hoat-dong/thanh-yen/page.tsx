import Link from "next/link";

export const metadata = { title: "Thanh Yên phát động chiến dịch Không Một Mình tại trường nội trú" };

export default function ThanhYenActivity() {
  return <main className="container content-section content-width">
    <Link href="/hoat-dong">← Hoạt động hưởng ứng</Link>
    <article className="activity-story">
      <h1>Thanh Yên phát động chiến dịch “Không Một Mình” tại trường nội trú</h1>
      <p>Chiều <time dateTime="2026-11-10">10/11/2026</time>, hơn 500 người gồm cán bộ, giáo viên và học sinh dự buổi phát động do Công an xã Thanh Yên tổ chức tại Trường Phổ thông Nội trú Tiểu học và THCS Thanh Yên.</p>
      <p>Các em trao đổi với cán bộ Công an về những tình huống dễ gặp trên mạng xã hội, từ lời dụ dỗ, đe dọa đến việc bị bắt nạt. Qua phần hỏi đáp, học sinh tìm hiểu cách giữ an toàn cho thông tin và hình ảnh riêng tư, cũng như khi nào nên nhờ cha mẹ, thầy cô hoặc lực lượng chức năng giúp đỡ.</p>
      <p><a href="https://thanhyen.dienbien.gov.vn/TIN_TUC/View/?UserKey=Cong-an-xa-Thanh-Yen-phat-dong-Chien-dich-Khong-mot-minh-nam-2026-chung-tay-bao-ve-hoc-">Xem bài gốc và ba ảnh hoạt động trên Trang thông tin điện tử xã Thanh Yên</a>. Bài của Trần Khánh Nguyên, nguồn tin từ Công an xã, đăng ngày 10/11/2026.</p>
    </article>
  </main>;
}
