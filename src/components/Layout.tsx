import "./Layout.css";
import type { ReactNode } from "react";

interface LayoutProps {
  header: ReactNode;
  sidebar: ReactNode;
  children: ReactNode;
}

export function Layout({
  header,
  sidebar,
  children,
}: LayoutProps) {
  return (
    <div className="layout">
      <div className="layout__header">{header}</div>

      <>
        <main className="layout__main">{children}</main>
        <aside className="layout__sidebar">{sidebar}</aside>
      </>
    </div>
  );
}