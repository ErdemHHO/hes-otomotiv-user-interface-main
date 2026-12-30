import { CONTACT } from '@/lib/site';

export const SITE_URL = 'https://www.hes-otomotiv.com';
export const SITE_NAME = 'HES OTOMOTİV';

export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og/hes-otomotiv-bmw-yedek-parca.jpg`;
const LOGO_URL = `${SITE_URL}/images/logos/hes-otomotiv-logo-1-2.png`;

/** API görselleri www'suz adresle dönüyor (www'ya 301); Google'a yönlendirmesiz asıl adres verilir. */
export function canonicalImageUrl(url) {
	return url?.replace(/^https?:\/\/hes-otomotiv\.com(?=\/)/i, SITE_URL);
}

/**
 * Tüm sayfalar için Next.js metadata objesi oluşturur.
 *
 * @param {object} options
 * @param {string} options.title        - Sayfa başlığı (template'e otomatik eklenir: "... | HES OTOMOTİV")
 * @param {string} options.description  - Sayfa açıklaması
 * @param {string[]} [options.keywords] - Anahtar kelimeler
 * @param {string} [options.path]       - Canonical için site-relative path, örn: "/urunler/f30/bmw-320i"
 * @param {string} [options.image]      - Open Graph görseli (varsayılan: site logosu)
 */
export function buildMetadata({
	title,
	description,
	keywords = [],
	path = '',
	image,
	type = 'website',
	absoluteTitle = false,
	noindex = false,
} = {}) {
	const canonicalUrl = `${SITE_URL}${path}`;
	const ogImage = canonicalImageUrl(image) ?? DEFAULT_OG_IMAGE;

	return {
		title: absoluteTitle ? { absolute: title } : title,
		description,
		...(noindex && { robots: { index: false, follow: true } }),
		...(keywords.length > 0 && { keywords }),
		alternates: {
			canonical: canonicalUrl,
		},
		openGraph: {
			title,
			description,
			url: canonicalUrl,
			siteName: SITE_NAME,
			type,
			images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
		},
		twitter: {
			card: 'summary_large_image',
			title,
			description,
			images: [ogImage],
		},
	};
}

/**
 * Ürün detay sayfası için JSON-LD Product schema objesi oluşturur.
 *
 * @param {object} product - API'den gelen ürün objesi
 * @param {string} slug    - Ürün slug'ı (URL'de kullanılan)
 */
export function buildProductJsonLd(product, slug) {
	const inStock = typeof product.stock === 'number' ? product.stock > 0 : true;
	const brandName = product.brand_id?.name ?? SITE_NAME;
	return {
		'@context': 'https://schema.org',
		'@type': 'Product',
		name: product.title,
		image: (product.image_urls ?? []).map(canonicalImageUrl),
		description: buildProductDescription(product),
		sku: product.stockCode,
		mpn: product.oemNumber,
		brand: { '@type': 'Brand', name: brandName },
		itemCondition: product.status
			? 'https://schema.org/NewCondition'
			: 'https://schema.org/UsedCondition',
		offers: {
			'@type': 'Offer',
			url: `${SITE_URL}/${slug}`,
			priceCurrency: 'TRY',
			price: product.sellingPrice,
			itemCondition: product.status
				? 'https://schema.org/NewCondition'
				: 'https://schema.org/UsedCondition',
			availability: inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
			seller: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
		},
	};
}

/**
 * Ürün sayfası <title>: kullanıcılar Google'da çoğunlukla OEM numarasıyla arıyor
 * (Search Console verisi), bu yüzden OEM no başlıkta mutlaka geçer.
 */
export function buildProductTitle(product) {
	const title = product.title ?? '';
	const oem = product.oemNumber ?? '';
	const withOem = oem && !title.includes(oem) ? `${title} – OEM ${oem}` : title;
	const price = Number(product.sellingPrice);
	return price ? `${withOem} | ${price.toLocaleString('tr-TR')} ₺` : withOem;
}

export function buildProductDescription(product) {
	const brand = product.brand_id?.name ? `${product.brand_id.name} marka ` : '';
	const condition = product.status ? 'sıfır' : 'ikinci el';
	const price = Number(product.sellingPrice) ? ` Fiyat: ${Number(product.sellingPrice).toLocaleString('tr-TR')} ₺.` : '';
	return `${product.title} – OEM No: ${product.oemNumber}. ${brand}${condition} BMW/MINI yedek parça.${price} Stoktan aynı gün kargo, WhatsApp ile hızlı bilgi. Stok kodu: ${product.stockCode}.`;
}

/** Meta açıklama için kısa sürüm (≤160 karakter, kelime sınırında kesilir). JSON-LD uzun sürümü kullanır. */
export function buildProductMetaDescription(product) {
	const brand = product.brand_id?.name ? `${product.brand_id.name} ` : '';
	const condition = product.status ? 'sıfır' : 'ikinci el';
	const price = Number(product.sellingPrice) ? ` ${Number(product.sellingPrice).toLocaleString('tr-TR')} ₺.` : '';
	const text = `${product.title} – OEM ${product.oemNumber}. ${brand}${condition} parça.${price} Stoktan aynı gün kargo.`;
	return truncate(text, 160);
}

export function truncate(text, max) {
	if (text.length <= max) return text;
	const cut = text.slice(0, max - 1);
	return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,.–-]+$/, '')}…`;
}

/**
 * BreadcrumbList JSON-LD schema objesi oluşturur.
 *
 * @param {Array<{name: string, url: string}>} items - Breadcrumb öğeleri sırasıyla
 */
export function buildBreadcrumbJsonLd(items) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: items.map((item, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: item.name,
			item: item.url,
		})),
	};
}

/**
 * Site geneli için JSON-LD AutoPartsStore (LocalBusiness) schema objesi.
 * Her sayfada yer aldığı için logo/görsel içermez: Google bunları ürün fotoğrafı yerine seçebiliyor.
 * Logo yalnızca ana sayfada, buildLogoJsonLd ile verilir.
 */
export function buildOrganizationJsonLd() {
	return {
		'@context': 'https://schema.org',
		'@type': 'AutoPartsStore',
		'@id': `${SITE_URL}/#store`,
		name: SITE_NAME,
		alternateName: ['HES Otomotiv', 'Hes Otomotiv BMW MINI Yedek Parça'],
		url: SITE_URL,
		description:
			"İstanbul Ümraniye'de BMW ve MINI için orijinal ve OEM yedek parça satışı. 2001'den beri.",
		foundingDate: '2001',
		telephone: '+90-532-240-9058',
		email: CONTACT.email,
		priceRange: '₺₺',
		currenciesAccepted: 'TRY',
		address: {
			'@type': 'PostalAddress',
			streetAddress: CONTACT.streetAddress,
			addressLocality: CONTACT.locality,
			addressRegion: CONTACT.region,
			addressCountry: 'TR',
		},
		hasMap: CONTACT.mapsUrl,
		areaServed: { '@type': 'Country', name: 'Türkiye' },
		brand: [
			{ '@type': 'Brand', name: 'BMW' },
			{ '@type': 'Brand', name: 'MINI' },
		],
		sameAs: [CONTACT.instagram, CONTACT.facebook],
		contactPoint: [
			{
				'@type': 'ContactPoint',
				telephone: '+90-532-240-9058',
				contactType: 'customer service',
				availableLanguage: 'Turkish',
			},
			{
				'@type': 'ContactPoint',
				telephone: '+90-216-630-1616',
				contactType: 'sales',
				availableLanguage: 'Turkish',
			},
		],
	};
}

/** Firma logosu (yalnızca ana sayfa); aynı @id ile site geneli firma şemasını tamamlar. */
export function buildLogoJsonLd() {
	return {
		'@context': 'https://schema.org',
		'@type': 'AutoPartsStore',
		'@id': `${SITE_URL}/#store`,
		name: SITE_NAME,
		url: SITE_URL,
		logo: LOGO_URL,
		image: [LOGO_URL],
	};
}

/**
 * WebSite + SearchAction: Google'ın site içi arama kutusunu ve marka varlığını anlamasına yardım eder.
 */
export function buildWebsiteJsonLd() {
	return {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		'@id': `${SITE_URL}/#website`,
		url: SITE_URL,
		name: SITE_NAME,
		inLanguage: 'tr-TR',
		publisher: { '@id': `${SITE_URL}/#store` },
		potentialAction: {
			'@type': 'SearchAction',
			target: { '@type': 'EntryPoint', urlTemplate: `${SITE_URL}/arama?q={search_term_string}` },
			'query-input': 'required name=search_term_string',
		},
	};
}

/**
 * FAQPage schema (görünür SSS içeriğiyle birebir aynı olmalı).
 */
export function buildFaqJsonLd(items) {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: items.map((item) => ({
			'@type': 'Question',
			name: item.q,
			acceptedAnswer: { '@type': 'Answer', text: item.a },
		})),
	};
}
