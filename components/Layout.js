// components/Layout.js
import Head from 'next/head';
import Script from 'next/script';
import Header from './Header';
import Footer from './Footer';

// This is the main layout component that wraps every page.
export default function Layout({ children, title, description, canonicalUrl }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>{title || 'Rohit Hegde - Digital Mind'}</title>
        <meta name="description" content={description || 'Exploring the intersection of finance, technology, and creativity.'} />
         <meta name="impact-site-verification" value="ba647499-48ae-4b4f-8e85-69e01bc5a9a5" />
          <link rel="icon" href="/favicon.ico" />
        
        {/* New: Canonical URL tag */}
        {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      </Head>

      {/* --- Add Google Analytics Scripts Here --- */}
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
      {/* --- End Google Analytics Scripts --- */}

      <Header />

      <main className="flex-grow">
        {children}
      </main>

      <Footer />
    </div>
  );
}
