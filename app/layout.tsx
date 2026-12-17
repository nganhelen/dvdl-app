import "./globals.css";
import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { LanguageProvider } from "@/context/LanguageContext";

export const instant = false;

export default async function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const cookieStore = await cookies();
  const cookieLang = cookieStore.get("site_lang")?.value;
  const initialLang = cookieLang === "en" || cookieLang === "vi" ? cookieLang : "vi";

  return (
    <html lang={initialLang}>
      <body>
        <LanguageProvider initialLang={initialLang}>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
