import { DM_Sans, Fraunces } from "next/font/google";
import Script from "next/script";
import { SITE_URL } from "@/lib/site";
import { ADSENSE_ACCOUNT, GA_ID, GSC_VERIFICATION, BING_VERIFICATION, CONSENT_DEFAULT_SCRIPT } from "@/lib/analytics";
import { JsonLd, organizationLd, websiteLd, DEFAULT_DESCRIPTION, SITE_TITLE, LOCALE, LANG } from "@/lib/seo";
import CookieConsent from "@/components/consent/CookieConsent";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "HomiqueGuide USA | US Real Estate Guides & Calculators",
    template: `%s | ${SITE_TITLE}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: "HomiqueGuide",
  openGraph: { siteName: SITE_TITLE, locale: LOCALE, type: "website" },
  twitter: { card: "summary" },
  other: { "google-adsense-account": ADSENSE_ACCOUNT },
  verification: { google: GSC_VERIFICATION, ...(BING_VERIFICATION ? { other: { "msvalidate.01": BING_VERIFICATION } } : {}) },
};

export default function RootLayout({ children }) {
  return (
    <html lang={LANG}>
      <head>
        <script id="consent-default" dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULT_SCRIPT }} />
      </head>
      <body
        className={`${dmSans.variable} ${fraunces.variable} font-sans antialiased`}
      >
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <Header />
        <main className="min-h-[calc(100vh-16rem)]">{children}</main>
        <Footer />
        <CookieConsent />
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
