import Head from 'next/head';
import Script from 'next/script';
import Header from './Header';
import Footer from './Footer';
import { SITE_PROFILE } from '../data/trips';

export default function Layout({ children, title, description, canonicalUrl }) {
  return (
    <div className="min-h-screen flex flex-col bg-navy-900 text-offwhite">
      <Head>
        <title>{title || SITE_PROFILE.siteTitle}</title>
        <meta
          name="description"
          content={
            description ||
            'Personal travel journal and mountain adventure archive of Rohit Hegde — Kedarkantha, Himachal Pradesh, Sikkim & Darjeeling.'
          }
        />
        <meta name="impact-site-verification" value="ba647499-48ae-4b4f-8e85-69e01bc5a9a5" />
        <link rel="icon" href="/favicon.ico" />
        {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      </Head>

      <Script
        strategy="afterInteractive"
        src="https://www.googletagmanager.com/gtag/js?id=G-J8SKFT90V5"
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-J8SKFT90V5');
          `,
        }}
      />

      <Header />

      <main className="flex-grow">{children}</main>

      <Footer />
    </div>
  );
}
