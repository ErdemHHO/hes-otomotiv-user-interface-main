import { notFound } from 'next/navigation';

const API = 'https://server.hes-otomotiv.com/api/user';

async function get(path, init) {
	const res = await fetch(`${API}${path}`, init);
	if (!res.ok) throw new Error(`API ${res.status}: ${path}`);
	return res.json();
}

// Ürün listeleri: API hata verirse sayfa çökmesin, boş liste göstersin (eski davranış).
async function getList(path, init) {
	try {
		const res = await fetch(`${API}${path}`, init);
		if (!res.ok) return { products: [] };
		return await res.json();
	} catch {
		return { products: [] };
	}
}

/** Kaynak (seri, kasa, kategori) yoksa sayfa hata yerine gerçek 404 döner (soft-404 önlenir). */
export async function orNotFound(promise) {
	try {
		return await promise;
	} catch (err) {
		if (String(err?.message).startsWith('API 404')) notFound();
		throw err;
	}
}

const DAY = { next: { revalidate: 86400 } };
const FRESH = { cache: 'no-store' };

export const api = {
	series: () => get('/series', DAY),
	seri: (slug) => get(`/series/${slug}`, DAY),
	carsOfSeries: (slug) => get(`/cars/series/${slug}`, DAY),
	car: (slug) => get(`/cars/${slug}`, DAY),
	categories: () => get('/categories', DAY),
	category: (slug) => get(`/categories/${slug}`, DAY),
	products: (page, limit) => getList(`/products?page=${page}&limit=${limit}`, FRESH),
	productsOfSeries: (slug, page, limit) => getList(`/products/series/${slug}?page=${page}&limit=${limit}`, FRESH),
	productsOfCar: (slug, page, limit) => getList(`/products/car/${slug}?page=${page}&limit=${limit}`, FRESH),
	productsOfCarCategory: (car, cat, page, limit) =>
		getList(`/products/car/${car}/category/${cat}?page=${page}&limit=${limit}`, FRESH),
};

export function readPaging(searchParams) {
	const page = Math.max(1, parseInt(searchParams?.page) || 1);
	const limit = Math.min(100, Math.max(1, parseInt(searchParams?.limit) || 48));
	return { page, limit };
}

export function pagedPath(base, page) {
	return page > 1 ? `${base}?page=${page}` : base;
}
