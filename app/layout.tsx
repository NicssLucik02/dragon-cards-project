import "../styles/globals.css";
import { Rubik, MedievalSharp } from "next/font/google";

const rubik = Rubik({
  display: "swap",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "700"],
});

const medievalSharp = MedievalSharp({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-medieval-sharp",
  weight: "400",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${rubik.className} ${medievalSharp.variable}`}>
        <div className="wrapper">{children}</div>
      </body>
    </html>
  );
}
