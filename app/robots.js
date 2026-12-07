import { SITE_URL } from '@/lib/seo';

export default function robots() {
	return {
		rules: [
			{
				userAgent: '*',
				allow: '/',
				// /_next/ engellenmemeli: Googlebot CSS/JS ve /_next/image görsellerini okuyabilmeli.
				disallow: ['/api/'],
			},
		],
		sitemap: [`${SITE_URL}/sitemap.xml`, `${SITE_URL}/sitemap-images.xml`],
		host: SITE_URL,
	};
}
