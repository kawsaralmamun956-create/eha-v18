import "@/styles/globals.css";
import { prisma } from "@/lib/prisma";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "English Hujur Academy — সহজ বাংলায় ইংরেজি শেখার প্ল্যাটফর্ম",
  description: "কোর্স, বইসমূহ, পিডিএফ ও ব্যক্তিগত ওয়ান-টু-ওয়ান কোচিং।",
};

async function getConfig() {
  try {
    const row = await prisma.siteSetting.findUnique({ where: { key: "site_config" } });
    return row?.value || {};
  } catch {
    return {};
  }
}

export default async function RootLayout({ children }) {
  const config = await getConfig();
  return (
    <html lang="bn">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Serif+Bengali:wght@400;500;600;700;800&family=Tinos:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen flex flex-col">
        <Navbar config={config} />
        <main className="flex-1">{children}</main>
        <Footer config={config} />
      </body>
    </html>
  );
}
