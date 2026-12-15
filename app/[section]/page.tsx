import Link from "next/link";
import Image from "next/image";
import danceTutorial from "../campaign-assets/dance-tutorial.webp";
import danceSample from "../campaign-assets/dance-sample.webp";
import localKeyVisual from "../campaign-assets/local-key-visual.webp";
import mediaCover from "../campaign-assets/handbook-media.webp";
import educationCover from "../campaign-assets/handbook-education.webp";
import students from "../campaign-assets/students.webp";
import slogan from "../campaign-assets/slogan.webp";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { sections, official, risks } from "@/lib/site";
import { AvatarFrame } from "@/components/AvatarFrame";
import { QuizPractice } from "@/components/QuizPractice";
import { PublishedActivities } from "@/components/PublishedActivities";
import { ApprovedMedia } from "@/components/ApprovedMedia";
import { TrainingPortal } from "@/components/TrainingPortal";

export const dynamicParams = false;
export const dynamic = "force-dynamic";
export function generateStaticParams() {
  return sections.filter(s=>s.path!=="/admin").map(s=>({section:s.path.slice(1)}));
}
export async function generateMetadata({params}:{params:Promise<{section:string}>}):Promise<Metadata>{
  const {section}=await params;
  const item=sections.find(s=>s.path==="/"+section);
  return {title:item?.title ?? "Không tìm thấy"};
}

function External({href,children}:{href:string;children:React.ReactNode}) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children} ↗</a>;
}

const sectionArtwork = new Map([
  ["lan-toa", { image: students, alt: "Ba bạn trẻ cùng chụp ảnh bằng điện thoại" }],
  ["hoat-dong", { image: localKeyVisual, alt: "Hình nhận diện Không Một Mình dành cho hoạt động tại địa phương" }],
  ["ho-tro", { image: slogan, alt: "Kết nối không tổn thương – Phòng chống xâm hại trực tuyến" }],
  ["quiz", { image: students, alt: "Ba bạn trẻ cùng chụp ảnh bằng điện thoại" }],
  ["an-toan-mang", { image: slogan, alt: "Kết nối không tổn thương – Phòng chống xâm hại trực tuyến" }],
  ["thu-vien", { image: slogan, alt: "Kết nối không tổn thương – Phòng chống xâm hại trực tuyến" }],
]);

export default async function SectionPage({params}:{params:Promise<{section:string}>}) {
  const {section}=await params;
  const info=sections.find(s=>s.path==="/"+section);
  if(!info)notFound();
  const artwork = sectionArtwork.get(section);
  return <main>
    <section className="page-hero">
      <div className={artwork ? "container section-art-header" : "container"}>
        <div><span className="eyebrow">KHÔNG MỘT MÌNH 2026 · ĐIỆN BIÊN</span><h1>{info.title}</h1><p>{info.description}</p></div>
        {artwork && <Image className="section-art-image" src={artwork.image} alt={artwork.alt} unoptimized />}
      </div>
    </section>
    <div className="container content-section content-width">
      {section==="lan-toa" && <>
        <div className="content-grid">
          <div className="info-card"><h2>Dance Challenge – Lướt Chạm</h2><p>Xem các video chính thức. Video do đơn vị gửi sẽ do quản trị viên kiểm duyệt trước khi công bố; website không nhận video tải lên từ công chúng.</p>
            <div className="dance-videos">
              {[
                {title: "Video hướng dẫn", image: danceTutorial, href: official.danceTutorial},
                {title: "Video mẫu", image: danceSample, href: official.danceSample}
              ].map(({title, image, href}) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer">
                  <Image src={image} alt="" unoptimized />
                  <span>{title} ↗</span>
                </a>
              ))}
            </div>
            <External href={official.themeSong}>Bài hát chủ đề</External>
          </div>
          <div className="info-card"><h2>Thư viện video đã duyệt</h2><div className="empty-state">Chưa có video từ các đơn vị. Bạn có thể tập theo video mẫu của chiến dịch.</div></div>
        </div>
        <AvatarFrame />
      </>}
      {section==="cam-nang" && <>
        <div className="content-grid handbook-grid">
          {[
            {title: "Cẩm nang truyền thông", cover: mediaCover, href: official.mediaHandbook},
            {title: "Cẩm nang giáo dục", cover: educationCover, href: official.educationHandbook}
          ].map(({title, cover, href}) => (
            <a className="handbook-card" href={href} target="_blank" rel="noopener noreferrer" key={href}>
              <div className="handbook-cover"><Image src={cover} alt="" unoptimized /></div>
              <div className="handbook-details">
                <h2>{title}</h2>
                <span>Đọc bản PDF trên Google Drive ↗</span>
              </div>
            </a>
          ))}
        </div>
        <section className="info-card">
          <h2>Hướng dẫn từ Trung tâm GDNN–GDTX Điện Biên</h2>
          <p>Bản tóm tắt ngày <time dateTime="2026-10-29">29/10/2026</time> giúp học sinh, phụ huynh và giáo viên nhận biết dấu hiệu bị ép buộc trên mạng, tìm người hỗ trợ và giúp bạn bè khi gặp tình huống tương tự.</p>
          <External href="https://gdnn-gdtx.edu.vn/tin-tuc/chuyen-doi-so/cam-nang-ket-noi-khong-ton-thuong-nhan-dien-va-xu-ly-khi-gap-xam-hai-truc-tuyen-112.html">Đọc 5 bước xử lý khi gặp xâm hại trực tuyến</External>
        </section>
      </>}
      {section==="hoat-dong" && <>
        <h2>Hoạt động hưởng ứng tại Điện Biên</h2>
        <PublishedActivities />
        <h2>Tư liệu tổ chức hoạt động</h2>
        <div className="content-grid">
          <Link className="feature-card" href="/lan-toa"><h3>Điệu nhảy Lướt Chạm</h3><span>Xem video mẫu và tập theo hướng dẫn →</span></Link>
          <Link className="feature-card" href="/thu-vien"><h3>Bộ nhận diện chiến dịch</h3><span>Tìm hình chủ đạo dùng cho hoạt động tại địa phương →</span></Link>
        </div>
      </>}
      {section==="dao-tao" && <>
        <section aria-labelledby="training-handbook">
          <h2 id="training-handbook">Tài liệu dành cho giảng viên</h2>
          <a className="training-handbook" href={official.educationHandbook}>
            <Image src={educationCover} alt="" unoptimized />
            <div>
              <h3>Cẩm nang giáo dục</h3>
              <p>Tài liệu của chiến dịch Không Một Mình dành cho người chuẩn bị buổi học về an toàn trực tuyến.</p>
              <span>Đọc bản PDF trên Google Drive →</span>
            </div>
          </a>
          <section className="info-card">
            <h3>Triển khai chiến dịch tại trường học</h3>
            <p>Trung tâm GDNN–GDTX Điện Biên giới thiệu cách phối hợp tổ chức tập huấn cho giáo viên và học sinh theo Công văn 4956/SGDĐT-GDMNPT ngày 28/10/2026 của Sở Giáo dục và Đào tạo.</p>
            <External href="https://gdnn-gdtx.edu.vn/tin-tuc/ke-hoach-hoat-dong/trien-khai-chien-dich-khong-mot-minh-nam-2026-ket-noi-khong-ton-thuong-111.html">Đọc hướng dẫn và công văn đính kèm</External>
          </section>
        </section>
        <section aria-labelledby="classroom-resources">
          <h2 id="classroom-resources">Chuẩn bị buổi học</h2>
          <div className="content-grid classroom-resources">
            {[
              { href: "/lan-toa", title: "Khởi động với điệu nhảy Lướt Chạm", action: "Xem video mẫu và hướng dẫn" },
              { href: "/an-toan-mang", title: "Thảo luận tình huống trên mạng", action: "Xem 5 nhóm nguy cơ và cách xử lý" },
              { href: "/quiz", title: "Ôn tập bằng câu hỏi đố vui", action: "Chọn mức cơ bản hoặc cấp cao" },
              { href: "/thu-vien", title: "Trang trí lớp học", action: "Tìm áp phích và bộ nhận diện" }
            ].map(({ href, title, action }) => (
              <Link key={href} href={href} className="feature-card">
                <h3>{title}</h3>
                <span>{action} <span aria-hidden="true">→</span></span>
              </Link>
            ))}
          </div>
        </section>
        <TrainingPortal />
      </>}
      {section==="thu-vien" && <>
        <h2>Kho tài liệu truyền thông</h2>
        <a className="library-brand-card" href={official.brand}>
          <Image src={localKeyVisual} alt="" unoptimized />
          <div><h3>Bộ nhận diện chiến dịch</h3><span>Mở hình chủ đạo dành cho địa phương ↗</span></div>
        </a>
        <div className="content-grid library-resources">
          {[
            {title: "Infographic và poster", href: "https://khongmotminh.vn/#tai-lieu", action: "Xem tài liệu trên website chiến dịch"},
            {title: "Video truyền thông", href: "/lan-toa", action: "Xem video mẫu và hướng dẫn Lướt Chạm"},
            {title: "Cẩm nang và học liệu", href: "/cam-nang", action: "Đọc cẩm nang truyền thông và giáo dục"},
            {title: "Đại sứ chiến dịch", href: "https://khongmotminh.vn/#dai-su", action: "Gặp gỡ các đại sứ Không Một Mình"},
            {title: "Ảnh hoạt động tại Điện Biên", href: "/hoat-dong", action: "Xem hoạt động đã công bố"}
          ].map(({title, href, action}) => (
            <Link className="feature-card" key={href} href={href}>
              <h3>{title}</h3><span>{action} →</span>
            </Link>
          ))}
        </div>
        <ApprovedMedia />
        <p><External href="https://khongmotminh.vn/#tai-lieu">Tài liệu trên website chính thức của chiến dịch</External></p>
        <p><External href={official.mediaFolder}>Kho tư liệu nguồn của chiến dịch</External></p>
        <div className="notice">Một số tài liệu trên Google Drive cần được cấp quyền truy cập.</div>
      </>}
      {section==="an-toan-mang" && <>
        <h2>Nhận diện 5 nhóm nguy cơ</h2><div className="content-grid">{risks.map(r=><div className="info-card" key={r.title}><h3>{r.title}</h3><p>{r.body}</p></div>)}</div>
        <h2>5 bước tìm sự an toàn</h2>
        <ol className="step-list">
          <li>Dừng lại</li>
          <li>Không lan truyền</li>
          <li>Ghi lại đường dẫn hoặc tên tài khoản</li>
          <li>Báo cáo trên nền tảng</li>
          <li>Chia sẻ với người lớn tin cậy</li>
        </ol>
        <div className="notice notice-warning">Không tải xuống, lưu hoặc chuyển tiếp hình ảnh xâm hại trẻ em. Hãy báo cáo cho cơ quan có thẩm quyền hoặc người lớn đáng tin cậy.</div>
        <div className="button-row"><Link className="button button-blue" href="/ho-tro">Tìm nơi hỗ trợ</Link><Link className="button" href="/cam-nang">Đọc cẩm nang chiến dịch</Link></div>
      </>}
      {section==="quiz" && <QuizPractice />}
      {section==="ho-tro" && <>
        <div className="content-grid">
          <section className="info-card">
            <h2>Tổng đài quốc gia bảo vệ trẻ em</h2>
            <p>Gọi 111 nếu em cần được tư vấn hoặc nếu bạn biết một trẻ đang có nguy cơ bị xâm hại. Tổng đài nhận cuộc gọi miễn phí suốt ngày đêm.</p>
            <div className="button-row">
              <a className="button button-blue" href="tel:111">Gọi Tổng đài 111</a>
              <External href={official.hotline}>Website Tổng đài 111</External>
            </div>
          </section>
          <section className="info-card">
            <h2>Hỗ trợ khi gặp sự cố trên mạng</h2>
            <p>Bản thử nghiệm tại Điện Biên chưa tiếp nhận yêu cầu hỗ trợ qua biểu mẫu. Nếu cần báo tin về trẻ em, bạn có thể gọi trực tiếp tới 111.</p>
            <Link href="/an-toan-mang">Xem 5 bước tìm sự an toàn trên mạng →</Link>
          </section>
        </div>
      </>}
      {section==="admin" && <>
        <h2>Không gian quản trị nội bộ</h2>
        <div className="notice notice-warning"><strong>Chưa kích hoạt đăng nhập quản trị.</strong> Không có tài khoản mặc định, mật khẩu mẫu hoặc quyền truy cập dữ liệu riêng tư.</div>
        <div className="content-grid">{["Tài khoản và phân quyền","Duyệt nội dung","Quản lý hoạt động","Thư viện và tài nguyên","Đào tạo & Quiz","Báo cáo tổng hợp và nhật ký"].map(t=><div className="info-card" key={t}><h3>{t}</h3><p>Chức năng sẽ mở sau khi backend, cơ sở dữ liệu, MFA và phân quyền đã kiểm thử.</p></div>)}</div>
      </>}
      <p style={{marginTop:30}}><Link href="/">← Về Trang chủ</Link></p>
    </div>
  </main>;
}
