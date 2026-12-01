"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { sections } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const nav = useRef<HTMLDivElement>(null);
  const activePath = "/" + pathname.split("/")[1];

  useEffect(() => {
    const bar = nav.current;
    const active = bar?.querySelector<HTMLElement>("[aria-current]");
    if (!bar || !active) return;
    const bounds = bar.getBoundingClientRect();
    const item = active.getBoundingClientRect();
    if (item.left < bounds.left || item.right > bounds.right) {
      bar.scrollLeft += item.left - bounds.left - (bar.clientWidth - item.width) / 2;
    }
  }, [activePath]);

  return (
    <header className="site-header">
      <div className="container header-main">
        <Link className="brand" href="/" aria-label="Trang chủ Không Một Mình 2026">
          <span className="campaign-brand-mark" aria-hidden="true" />
          <span><strong>KHÔNG MỘT MÌNH 2026</strong><small>KẾT NỐI KHÔNG TỔN THƯƠNG · ĐIỆN BIÊN</small></span>
        </Link>
        <a className="header-hotline" href="tel:111">Tổng đài bảo vệ trẻ em <strong>111</strong></a>
      </div>
      <nav className="site-nav" aria-label="Danh mục chính">
        <div className="container nav-scroll" ref={nav}>
          <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>Trang chủ</Link>
          {sections.map((s) => <Link href={s.path} key={s.path} aria-current={pathname === s.path ? "page" : activePath === s.path ? "location" : undefined}>{s.short}</Link>)}
        </div>
      </nav>
    </header>
  );
}
