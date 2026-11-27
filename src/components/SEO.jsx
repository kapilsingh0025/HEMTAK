
import { useEffect } from 'react';

const SITE_URL = 'https://hemtak.vercel.app';

export default function SEO({
  title,
  description,
  path = '/',
  noindex = false
}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | Hemtak`
      : 'Hemtak | Website Development Company';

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
    setMeta(
      'robots',
      noindex ? 'noindex, follow' : 'index, follow'
    );

    setMeta('og:title', fullTitle, 'property');
    setMeta('og:description', description, 'property');
    setMeta('og:url', SITE_URL + path, 'property');
    setMeta('og:type', 'website', 'property');

    setMeta('twitter:card', 'summary');
    setMeta('twitter:title', fullTitle);
    setMeta('twitter:description', description);

    let canonical = document.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }

    canonical.href = SITE_URL + path;

  }, [title, description, path, noindex]);

  return null;
}
