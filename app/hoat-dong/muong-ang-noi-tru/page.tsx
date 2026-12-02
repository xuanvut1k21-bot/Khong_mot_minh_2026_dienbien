import Image from "next/image";
import Link from "next/link";
import speech from "../../campaign-assets/muong-ang-phat-bieu.webp";
import group from "../../campaign-assets/muong-ang-tap-the.webp";

export const metadata = { title: "Mường Ảng khởi động chiến dịch Không Một Mình" };

export default function MuongAngActivity() {
  return <main className="container content-section content-width">
    <Link href="/hoat-dong">← Hoạt động hưởng ứng</Link>
    <article className="activity-story">
      <h1>Mường Ảng khởi động chiến dịch “Không Một Mình” tại trường nội trú</h1>
      <p>Sáng <time dateTime="2026-11-30">30/11/2026</time>, Công an xã Mường Ảng phối hợp với Trường Phổ thông dân tộc nội trú THPT Mường Ảng tổ chức lễ khởi động chiến dịch “Không Một Mình” năm 2026. Đây là điểm trường mở đầu chuỗi hoạt động trên địa bàn xã, với sự tham gia của 392 học sinh và 43 giáo viên.</p>
      <figure>
        <Image src={speech} alt="Cán bộ Công an phát biểu trước phông nền của chiến dịch." unoptimized />
        <figcaption>Cán bộ Công an xã Mường Ảng phát biểu tại buổi khởi động.</figcaption>
      </figure>
      <p>Với thông điệp “Kết nối không tổn thương”, Công an xã và nhà trường tập trung giúp học sinh nhận diện nguy cơ trên mạng, phòng tránh bạo lực học đường và tệ nạn xã hội.</p>
      <p>Chương trình cũng chú trọng hỗ trợ tâm lý để các em có người lắng nghe khi gặp áp lực ở tuổi học trò. Gia đình, nhà trường và Công an xã cùng phối hợp để kịp thời hỗ trợ khi học sinh gặp khó khăn.</p>
      <figure>
        <Image src={group} alt="Những người tham dự đứng chụp ảnh trước sân khấu tại sân trường." unoptimized />
        <figcaption>Ảnh tập thể tại buổi phát động ở Trường PTDTNT THPT Mường Ảng.</figcaption>
      </figure>
    </article>
  </main>;
}
