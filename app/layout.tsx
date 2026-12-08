export const metadata = { title: "folio desk" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Georgia, serif", margin: "2rem", maxWidth: 640 }}>{children}</body>
    </html>
  );
}
