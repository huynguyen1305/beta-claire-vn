import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CLAIRE — Skinmentalism",
};

export default function Page2Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <link
        rel="preconnect"
        href="https://fonts.googleapis.com"
      />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Manrope:wght@200;300;400;500;600&display=swap"
        rel="stylesheet"
      />
      <link rel="stylesheet" href="/assets/css/page2-local.css" />
      {children}
    </>
  );
}
