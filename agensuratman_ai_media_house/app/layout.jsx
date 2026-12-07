import "./globals.css";

export const metadata = {
  title: "AI Media House | Agensuratman",
  description: "Dashboard produksi dan distribusi konten media sosial berbantuan AI.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
