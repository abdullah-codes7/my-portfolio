import { Helmet } from 'react-helmet-async';

export default function SEO({ 
  title = "Abdullah — Websites, Web Apps & AI Tools for Businesses", 
  description = "I build websites, web apps, AI chatbots and automation tools for businesses. Based in Islamabad, working with clients worldwide. Available for new projects — reply within 24 hours.", 
  type = "website",
  url = "https://imabdullah.xyz",
  image = "https://imabdullah.xyz/og.png",
  schema
}) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      
      <link rel="canonical" href={url} />
      
      {/* JSON-LD Schema */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
}
