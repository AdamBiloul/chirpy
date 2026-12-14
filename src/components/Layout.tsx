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
      {header}

      <div className="layout-content">
        <main>{children}</main>
        <aside className="sidebar">{sidebar}</aside>
      </div>
    </div>
  );
}