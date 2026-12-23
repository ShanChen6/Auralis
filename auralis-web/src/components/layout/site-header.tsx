import Link from "next/link";
import { Suspense } from "react";
import { LogoMark } from "./logo";
import { ActiveNavLinks, NavLinks } from "./site-nav";
import { ThemeToggle } from "./theme-toggle";
import { UserMenu } from "./user-menu";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 px-4 sm:h-16 sm:flex-nowrap sm:px-6">
        <Link href="/" className="flex h-14 shrink-0 items-center gap-2.5 text-foreground">
          <LogoMark />
          <span className="font-display text-xl font-semibold tracking-tight">Auralis</span>
        </Link>
        {/* Điện thoại: hàng thứ hai, chia đều các mục */}
        <nav aria-label="Điều hướng chính" className="order-last flex w-full sm:order-none sm:w-auto">
          <Suspense fallback={<NavLinks path={null} />}>
            <ActiveNavLinks />
          </Suspense>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <UserMenu />
        </div>
      </div>
    </header>
  );
}
