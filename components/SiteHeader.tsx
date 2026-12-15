"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { sections } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const activePath = "/" + pathname.split("/")[1];

  const currentLabel = sections.find(section => section.path === activePath)?.short ?? "Trang chủ";

  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }

  useEffect(closeMenu, [pathname]);

  const links = (
    <>
      <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>Trang chủ</Link>
      {sections.map(section => (
        <Link
          key={section.path}
          href={section.path}
          aria-current={pathname === section.path ? "page" : activePath === section.path ? "location" : undefined}
        >
          {section.short}
        </Link>
      ))}
    </>
  );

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
        <div className="container desktop-nav">{links}</div>
        <details
          className="container mobile-nav"
          ref={menu}
          onKeyDown={event => {
            if (event.key === "Escape" && event.currentTarget.open) {
              closeMenu();
              event.currentTarget.querySelector("summary")?.focus();
            }
          }}
        >
          <summary>
            <span>Danh mục</span>
            <span className="current-section">{currentLabel}</span>
          </summary>
          <div className="mobile-links" onClick={event => {
            if (event.target instanceof Element && event.target.closest("a")) closeMenu();
          }}>
            {links}
          </div>
        </details>
      </nav>
    </header>
  );
}
