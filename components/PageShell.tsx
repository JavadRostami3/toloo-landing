import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-page font-kalameh text-dark pt-[118px]">{children}</main>
      <Footer />
    </>
  );
}
