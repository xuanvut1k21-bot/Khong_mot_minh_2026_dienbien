"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { official } from "@/lib/site";

const resources = [
  { title: "Bộ nhận diện chiến dịch", group: "Hình ảnh", href: official.brand, action: "Hình chủ đạo dành cho địa phương" },
  { title: "Cẩm nang giáo dục", group: "Học liệu", href: official.educationHandbook, action: "Mở PDF dành cho giáo viên" },
  { title: "Cẩm nang truyền thông", group: "Học liệu", href: official.mediaHandbook, action: "Mở PDF cho hoạt động tuyên truyền" },
  { title: "Video hướng dẫn Lướt Chạm", group: "Video và âm nhạc", href: official.danceTutorial, action: "Tập từng động tác" },
  { title: "Video mẫu Lướt Chạm", group: "Video và âm nhạc", href: official.danceSample, action: "Xem toàn bộ điệu nhảy" },
  { title: "Bài hát chủ đề", group: "Video và âm nhạc", href: official.themeSong, action: "Nghe nhạc chiến dịch" },
  { title: "Khung ảnh đại diện", group: "Hình ảnh", href: official.frame, action: "Mở khung gốc trên Google Drive" },
  { title: "Infographic và áp phích", group: "Hình ảnh", href: "https://khongmotminh.vn/#tai-lieu", action: "Xem poster trên trang chiến dịch" },
  { title: "Ảnh hoạt động tại Điện Biên", group: "Hình ảnh", href: "/hoat-dong", action: "Xem các hoạt động tại địa phương" },
  { title: "Tài liệu tập huấn", group: "Học liệu", href: "/dao-tao", action: "Chuẩn bị buổi học tại trường" },
  { title: "Đại sứ chiến dịch", group: "Hoạt động", href: "https://khongmotminh.vn/#dai-su", action: "Gặp gỡ các đại sứ Không Một Mình" },
  { title: "Lan tỏa chiến dịch", group: "Hoạt động", href: "/lan-toa", action: "Tạo ảnh đại diện và tập nhảy" },
  { title: "Hướng dẫn sử dụng cẩm nang", group: "Học liệu", href: "/cam-nang", action: "Chọn tài liệu theo nhu cầu" }
];
const groups = ["Tất cả", ...new Set(resources.map(item => item.group))];

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
}

export function ResourceLibrary({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState(groups[0]);
  const search = useRef<HTMLInputElement>(null);
  const words = normalize(query).trim().split(/\s+/);
  const matches = resources.filter(item => {
    if (group !== groups[0] && item.group !== group) return false;
    const text = normalize([item.title, item.group, item.action].join(" "));
    return words.every(word => text.includes(word));
  });

  function reset() {
    setQuery("");
    setGroup(groups[0]);
    search.current?.focus();
  }

  return (
    <section aria-label="Tìm tài liệu chiến dịch">
      <label className="resource-search">
        Tìm trong kho tài liệu chiến dịch
        <input type="search" ref={search} value={query} placeholder="Cẩm nang, video, áp phích…"
          onChange={event => setQuery(event.target.value)} />
      </label>
      <div className="resource-filters" role="group" aria-label="Loại tài liệu">
        {groups.map(name => (
          <button key={name} aria-pressed={group === name} onClick={() => setGroup(name)}>{name}</button>
        ))}
      </div>
      <div className="resource-count">
        <span role="status">{matches.length ? `Hiển thị ${matches.length}/${resources.length} tài liệu` : "Không tìm thấy tài liệu phù hợp."}</span>
        {(query || group !== groups[0]) && <button onClick={reset}>Xóa bộ lọc</button>}
      </div>
      {matches.includes(resources[0]) && children}
      <div className="content-grid library-resources">
        {matches.filter(item => item.href !== official.brand).map(({ title, href, action }) => {
          const external = href.startsWith("https://");
          return (
            <Link className="feature-card" key={href} href={href}
              target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
              <h3>{title}</h3>
              <span>{action} {external ? "↗" : "→"}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
