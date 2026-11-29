import { useEffect } from 'react';

const SITE_URL = 'https://hemtak.vercel.app';
const DEFAULT_TITLE = 'Hemtak — Build. Grow. Maintain.';
const DEFAULT_DESCRIPTION =
  'Build your business online with Hemtak. We create stunning, fast and reliable websites for businesses of every kind.';

export default function SEO({
  title,
  description = DEFAULT_DESCRIPTION,
  path = '/',
  noindex = false
}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | Hemtak`
      : DEFAULT_TITLE;
    const pageUrl = `${SITE_URL}${path}`;

    document.title = fullTitle;

    function setMeta(name, content, attribute = 'name') {
      let element = document.head.querySelector(
        `meta[${attribute}="${name}"]`
      );

      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }

      element.setAttribute('content', content);
    }

    setMeta('description', description);
    setMeta('robots', noindex ? 'noindex, follow' : 'index, follow');

    setMeta('og:site_name', 'Hemtak', 'property');
    setMeta('og:title', fullTitle, 'property');
    setMeta('og:description', description, 'property');
    setMeta('og:url', pageUrl, 'property');
    setMeta('og:type', 'website', 'property');
    setMeta('og:image', `${SITE_URL}/og-image.png`, 'property');

    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', fullTitle);
    setMeta('twitter:description', description);
    setMeta('twitter:image', `${SITE_URL}/og-image.png`);

    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }

    canonical.href = pageUrl;
  }, [title, description, path, noindex]);

  return null;
}
