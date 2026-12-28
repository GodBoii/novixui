import type { ReactNode } from "react";
import "@fontsource-variable/geist/index.css";
import "../novix.css";

export const metadata = {
  title: "Novix UI consumer",
  icons: { icon: "data:," },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
