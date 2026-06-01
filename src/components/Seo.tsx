import { Helmet } from "react-helmet-async";

interface SeoProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: string;
  children?: React.ReactNode;
}

const Seo: React.FC<SeoProps> = ({ title, description, image, url, type = "website", children }) => (
  <Helmet>
    {title && <title>{title}</title>}
    {description && <meta name="description" content={description} />}
    {title && <meta property="og:title" content={title} />}
    {description && <meta property="og:description" content={description} />}
    {image && <meta property="og:image" content={image} />}
    {url && <meta property="og:url" content={url} />}
    <meta property="og:type" content={type} />
    <meta name="twitter:card" content="summary_large_image" />
    {title && <meta name="twitter:title" content={title} />}
    {description && <meta name="twitter:description" content={description} />}
    {image && <meta name="twitter:image" content={image} />}
    <link rel="canonical" href={url} />
    <meta name="robots" content="index, follow" />
    <meta name="author" content="GlowHub" />
    <meta name="keywords" content="макіяж, візажист, платформа, краса, догляд, тренди, косметика, уроки макіяжу, поради, портфоліо, запис на консультацію, GlowHub" />
    {children}
  </Helmet>
);

export default Seo;
