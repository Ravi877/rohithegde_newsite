import Head from 'next/head';
import Script from 'next/script';
import Header from './Header';
import Footer from './Footer';
import { SITE_PROFILE } from '../data/trips';

const SITE_URL = 'https://rohithegde.in';
const DEFAULT_DESCRIPTION =
  'Personal travel journal and mountain adventure archive of Rohit Hegde — Kedarkantha, Himachal Pradesh, Sikkim & Darjeeling.';
const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og/home.jpg`;

export default function Layout({
  children,
  title,
  description,
  canonicalUrl,
  ogImage,
  ogImageAlt,
  ogType = 'website',
}) {
  const resolvedTitle = title || SITE_PROFILE.siteTitle;
  const resolvedDescription = description || DEFAULT_DESCRIPTION;
  const resolvedCanonical = canonicalUrl || `${SITE_URL}/`;
  const resolvedOgImage = ogImage
    ? ogImage.startsWith('http')
      ? ogImage
      : `${SITE_URL}${ogImage}`
    : DEFAULT_OG_IMAGE;

  return (
    <div className="min-h-screen flex flex-col bg-navy-900 text-offwhite">
      <Head>
        <title>{resolvedTitle}</title>
        <meta name="description" content={resolvedDescription} />
        <meta name="impact-site-verification" value="ba647499-48ae-4b4f-8e85-69e01bc5a9a5" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href={resolvedCanonical} />

        {/* Open Graph */}
        <meta property="og:site_name" content={SITE_PROFILE.ownerName} />
        <meta property="og:type" content={ogType} />
        <meta property="og:title" content={resolvedTitle} />
        <meta property="og:description" content={resolvedDescription} />
        <meta property="og:url" content={resolvedCanonical} />
        <meta property="og:image" content={resolvedOgImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        {ogImageAlt && <meta property="og:image:alt" content={ogImageAlt} />}

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={resolvedTitle} />
        <meta name="twitter:description" content={resolvedDescription} />
        <meta name="twitter:image" content={resolvedOgImage} />
        {ogImageAlt && <meta name="twitter:image:alt" content={ogImageAlt} />}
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
