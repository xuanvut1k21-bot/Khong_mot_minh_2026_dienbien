import Image from "next/image";
import Link from "next/link";
import campaignVisual from "@/app/campaign-assets/local-key-visual.webp";
import speech from "@/app/campaign-assets/muong-ang-phat-bieu.webp";
import { getPublishedActivities } from "@/lib/server/public-content";
import { isDatabaseConfigured } from "@/lib/server/db";

export async function PublishedActivities({ featured = false }: { featured?: boolean }) {
  return <>
    {[
      { path: "/hoat-dong/muong-ang-noi-tru", image: speech, date: "2026-11-30", displayDate: "30/11/2026", title: "Mường Ảng khởi động chiến dịch “Không Một Mình” tại trường nội trú" },
      { path: "/hoat-dong/thanh-yen", image: campaignVisual, date: "2026-11-10", displayDate: "10/11/2026", title: "Thanh Yên phát động chiến dịch “Không Một Mình” tại trường nội trú" },
      { path: "/hoat-dong/si-pa-phin", image: campaignVisual, date: "2026-10-26", displayDate: "26/10/2026", title: "Hơn 1.000 học sinh Si Pa Phìn học cách tự bảo vệ trên mạng" },
      { path: "/hoat-dong/luong-the-vinh", image: campaignVisual, date: "2026-10-21", displayDate: "21/10/2026", title: "Học sinh Lương Thế Vinh hưởng ứng chiến dịch “Không Một Mình”" }
    ].map(({ path, image, date, displayDate, title }) => (
      <Link className="training-handbook" href={path} key={path}>
        <Image src={image} alt="" unoptimized />
        <div>
          <time dateTime={date}>{displayDate}</time>
          <h3>{title}</h3>
          <span>Đọc bài →</span>
        </div>
      </Link>
    ))}
    {isDatabaseConfigured() && <DatabaseActivities featured={featured} />}
  </>;
}

async function DatabaseActivities({ featured }: { featured: boolean }) {
  try {
    const data = await getPublishedActivities({ limit: featured ? 4 : 12 });
    if (data.items.length === 0) return null;
    return <div className="content-grid" aria-label="Hoạt động đã công bố">
      {data.items.map(item => <article className="info-card" key={item.id}>
        <span className="section-kicker">{item.organization}</span>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
        {item.startsAt && <p>Ngày tổ chức/dự kiến: {new Date(item.startsAt).toLocaleDateString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}</p>}
        {item.location && <p>Địa điểm: {item.location}</p>}
        {item.firstMediaUrl && <>{item.firstMediaUrl.startsWith("/api/v1/media/") &&
            <img src={item.firstMediaUrl} alt={"Ảnh hoạt động: "+item.title} loading="lazy"
              style={{maxWidth:"100%",maxHeight:250,objectFit:"contain",borderRadius:8}}/>}
            <p><a href={item.firstMediaUrl} target={item.firstMediaUrl.startsWith("https://")?"_blank":undefined}
              rel="noopener noreferrer">{item.firstMediaUrl.startsWith("/api/v1/media/") ?
                "Xem bản ảnh đã xử lý" : "Xem tư liệu Drive đã duyệt"} ↗</a></p></>}
        {item.verifiedResult && <p><strong>Kết quả đã xác minh:</strong> {item.verifiedResult.sessionsCount} buổi, {item.verifiedResult.attendanceCount} lượt tham gia.</p>}
      </article>)}
    </div>;
  } catch {
    return <div className="notice notice-warning" role="status">Dữ liệu hoạt động hiện không khả dụng.</div>;
  }
}
