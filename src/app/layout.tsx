import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CLAIRE — SKINMENTALISM",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="data:," />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/assets/css/plugins/swiper.min.css" />
        <link rel="stylesheet" href="/assets/css/app-local.css" />
        <link rel="stylesheet" href="/assets/css/custom-local.css" />
        <link rel="stylesheet" href="/assets/css/home-local.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
