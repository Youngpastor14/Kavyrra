import { useEffect } from 'react';

interface PageMetaOptions {
  title: string;
  description: string;
  path?: string;
  image?: string;
  structuredData?: Record<string, unknown>;
}

export function usePageMeta({
  title,
  description,
  path = '/',
  image = '/src/assets/images/event_afterglow_lagos_1796867768690.jpg',
  structuredData,
}: PageMetaOptions) {
  useEffect(() => {
    document.title = title;

    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:image', image);
    setMeta('property', 'og:url', `${window.location.origin}${path}`);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', image);

    const scriptId = 'kavyrra-route-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) {
      existing.remove();
    }

    if (structuredData) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.text = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }

    return () => {
      const routeScript = document.getElementById(scriptId);
      if (routeScript) {
        routeScript.remove();
      }
    };
  }, [title, description, path, image, structuredData]);
}
