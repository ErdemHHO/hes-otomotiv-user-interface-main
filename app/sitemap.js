import { SITE_URL } from '@/lib/seo';

async function getAllProducts() {
	try {
		const res = await fetch('https://server.hes-otomotiv.com/api/user/products', {
			next: { revalidate: 3600 },
		});
		if (!res.ok) return [];
		const data = await res.json();
		return data?.products ?? [];
	} catch {
		return [];
	}
}

async function getAllSeries() {
	try {
		const res = await fetch('https://server.hes-otomotiv.com/api/user/series', {
			next: { revalidate: 86400 },
		});
		if (!res.ok) return [];
		const data = await res.json();
		return data?.categories ?? data?.series ?? [];
	} catch {
		return [];
	}
}

async function getCarsForSeries(seriSlug) {
	try {
		const res = await fetch(
			`https://server.hes-otomotiv.com/api/user/cars/series/${seriSlug}`,
			{ next: { revalidate: 86400 } }
		);
		if (!res.ok) return [];
		const data = await res.json();
		return data?.categories ?? data?.cars ?? [];
	} catch {
		return [];
	}
}

// Tarih alanı yoksa MongoDB ObjectId'nin ilk 4 baytındaki oluşturulma zamanı kullanılır.
const toDate = (item) => {
	const raw = item?.updatedAt ?? item?.createdAt;
	if (raw) {
		const d = new Date(raw);
		if (!Number.isNaN(d.getTime())) return d;
	}
	if (/^[0-9a-f]{24}$/i.test(item?._id ?? '')) return new Date(parseInt(item._id.slice(0, 8), 16) * 1000);
	return undefined;
};

export default async function sitemap() {
	const [products, series] = await Promise.all([getAllProducts(), getAllSeries()]);
	const newest = products.reduce((max, p) => {
		const d = toDate(p);
		return d && (!max || d > max) ? d : max;
	}, undefined);

	const staticPages = [
		{
			url: SITE_URL,
			lastModified: newest,
			changeFrequency: 'daily',
			priority: 1.0,
		},
		{
			url: `${SITE_URL}/urunler`,
			lastModified: newest,
			changeFrequency: 'daily',
			priority: 0.9,
		},
		{
			url: `${SITE_URL}/hakkimizda`,
			changeFrequency: 'monthly',
			priority: 0.5,
		},
		{
			url: `${SITE_URL}/iletisim`,
			changeFrequency: 'monthly',
			priority: 0.5,
		},
		{
			url: `${SITE_URL}/teslimat`,
			changeFrequency: 'monthly',
			priority: 0.4,
		},
	];

	const productPages = products.map((product) => ({
		url: `${SITE_URL}/${product.slug}`,
		lastModified: toDate(product),
		changeFrequency: 'weekly',
		priority: 0.8,
	}));

	const seriesPages = series.map((seri) => ({
		url: `${SITE_URL}/urunler/${seri.slug}`,
		lastModified: toDate(seri),
		changeFrequency: 'weekly',
		priority: 0.7,
	}));

	const carPagesPromises = series.map(async (seri) => {
		const cars = await getCarsForSeries(seri.slug);
		return cars.map((car) => ({
			url: `${SITE_URL}/urunler/${seri.slug}/${car.slug}`,
			lastModified: toDate(car),
			changeFrequency: 'weekly',
			priority: 0.7,
		}));
	});

	const carPagesNested = await Promise.all(carPagesPromises);
	const carPages = carPagesNested.flat();

	return [...staticPages, ...productPages, ...seriesPages, ...carPages];
}
