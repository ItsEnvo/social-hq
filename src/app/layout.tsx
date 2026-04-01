import "./globals.css";
import MobileLayout from "@/components/MobileLayout";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#050610" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body style={{ minHeight: "100vh", background: "#0a0f1e" }}>
        <MobileLayout>{children}</MobileLayout>
      </body>
    </html>
  );
}

export const metadata = { title: "Social HQ — Multi-Platform Command Center" };
