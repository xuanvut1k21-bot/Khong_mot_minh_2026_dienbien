import Link from "next/link";

export const metadata = { title: "Học sinh Lương Thế Vinh hưởng ứng chiến dịch Không Một Mình" };

export default function LuongTheVinhActivity() {
  return <main className="container content-section content-width">
    <Link href="/hoat-dong">← Hoạt động hưởng ứng</Link>
    <article className="activity-story">
      <h1>Học sinh Lương Thế Vinh hưởng ứng chiến dịch “Không Một Mình”</h1>
      <p>Sáng <time dateTime="2026-10-21">21/10/2026</time>, Trường THCS và THPT Lương Thế Vinh, phường Điện Biên Phủ, phối hợp với Công an tỉnh và Sở Giáo dục và Đào tạo tổ chức lễ hưởng ứng chiến dịch.</p>
      <p>Tại buổi lễ, học sinh hưởng ứng thử thách nhảy “Lướt chạm” và cùng phát động hoạt động “5 phút cùng em”. Các em được hướng dẫn cách nhận biết lời dụ dỗ, bảo vệ thông tin cá nhân và tìm người hỗ trợ khi gặp tình huống quấy rối trên mạng.</p>
      <p><a href="https://dienbien.edu.vn/index.php/hoat-dong-cua-so/truong-thcs-va-thpt-luong-the-vinh-phoi-hop-to-chuc-le-huong-ung-chien-dich-khong-mot-minh-nam-2026-9050.html">Đọc tin của ngành Giáo dục Điện Biên</a> hoặc <a href="https://bocongan.gov.vn/bai-viet/tang-cuong-ky-nang-nhan-dien-phong-ngua-xam-hai-truc-tuyen-cho-hoc-sinh-1792766153">xem ảnh buổi tuyên truyền trên Cổng thông tin điện tử Bộ Công an</a> trong bài đăng ngày 23/10/2026.</p>
    </article>
  </main>;
}
