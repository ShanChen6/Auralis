"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Trang chủ" },
  { href: "/kham-pha", label: "Khám phá" },
  { href: "/phong-nghe", label: "Phòng nghe" },
  { href: "/studio/viet-bai", label: "Viết bài" },
];

const isActive = (href: string, path: string | null) =>
  path !== null && (href === "/" ? path === "/" || path.startsWith("/radio") : path.startsWith(href));

export function NavLinks({ path }: { path: string | null }) {
  return NAV.map(({ href, label }) => {
    const active = isActive(href, path);
    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
        className={cn(
          "flex h-11 flex-1 items-center justify-center border-b-2 px-1 whitespace-nowrap sm:px-3 text-sm max-[359px]:text-[0.8125rem] transition-colors sm:h-16 sm:flex-none",
          active ? "border-primary font-medium text-foreground" : "border-transparent text-muted hover:text-foreground",
        )}
      >
        {label}
      </Link>
    );
  });
}

export function ActiveNavLinks() {
  return <NavLinks path={usePathname()} />;
}
