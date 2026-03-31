import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  schema?: any;
}

export default function SEO({ title, description, canonical, schema }: SEOProps) {
  const fullTitle = `${title} | Sheru's Tools`;
  
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content="free online tools, pdf tools, image tools, merge pdf, compress pdf, resize image, convert image, high quality tools, sheru tools, pdf to word, word to pdf, unlock pdf, rotate pdf, split pdf, image compressor, remove background, watermark image, summarize pdf, chat with pdf, ai pdf tools" />
      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow" />
      {canonical && <link rel="canonical" href={canonical} />}
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:site_name" content="Sheru's Tools" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />

      {/* Additional SEO Tags */}
      <meta name="author" content="Sheru's Tools Team" />
      <meta name="theme-color" content="#000000" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

      {/* Structured Data */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
}
