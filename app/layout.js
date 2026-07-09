import "./globals.css";

export const metadata = {
  title: "Namrutha Bogimane | Senior Software Engineer",
  description:
    "Senior software engineer building reliable cloud, healthcare, fintech, and distributed systems across Oracle, AWS, Upstart, and Highspot."
};

export const viewport = {
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
