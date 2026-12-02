import Link from "next/link";

export const metadata = { title: "Học sinh Si Pa Phìn học cách tự bảo vệ trên mạng" };

export default function SiPaPhinActivity() {
  return <main className="container content-section content-width">
    <Link href="/hoat-dong">← Hoạt động hưởng ứng</Link>
    <article className="activity-story">
      <h1>Hơn 1.000 học sinh Si Pa Phìn học cách tự bảo vệ trên mạng</h1>
      <p>Ngày <time dateTime="2026-10-26">26/10/2026</time>, hơn 1.000 học sinh Trường Phổ thông nội trú liên cấp Tiểu học và THCS Si Pa Phìn tham gia buổi sinh hoạt hưởng ứng chiến dịch “Không Một Mình”. Chi đoàn Công an xã cùng Đoàn xã và Chi đoàn nhà trường tổ chức chương trình.</p>
      <p>Từ những tình huống có thể gặp khi dùng mạng xã hội, các em học cách nhận ra lời dụ dỗ, giữ kín thông tin riêng tư và tìm đến thầy cô, gia đình hoặc lực lượng chức năng khi cần giúp đỡ. Buổi sinh hoạt cũng dành thời gian tìm hiểu quyền của trẻ em và cách nhận biết hành vi bạo lực, xâm hại.</p>
      <p>Xem bài gốc và ảnh hoạt động trên <a href="https://bocongan.gov.vn/bai-viet/hon-1-000-hoc-sinh-si-pa-phin-duoc-tuyen-truyen-chien-dich-khong-mot-minh-1793092998">Cổng thông tin điện tử Bộ Công an</a>, bài của Thu Trang và Nguyễn An, đăng ngày 27/10/2026.</p>
    </article>
  </main>;
}
