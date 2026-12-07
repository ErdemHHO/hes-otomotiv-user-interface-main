import Link from 'next/link';
import ProductGrid from '@/components/productGrid';
import SearchForm from '@/components/searchForm';

export const dynamic = 'force-dynamic';

// Sunucu tarafında arama: tarayıcı CORS kısıtından bağımsız, JS kapalıyken de çalışır.
async function searchProducts(query) {
	try {
		const res = await fetch(
			`https://server.hes-otomotiv.com/api/user/product/search/search?q=${encodeURIComponent(query)}`,
			{ cache: 'no-store' }
		);
		if (!res.ok) return { products: [], error: res.status >= 500 };
		const data = await res.json();
		return { products: data?.products ?? [], error: false };
	} catch {
		return { products: [], error: true };
	}
}

export default async function Page({ searchParams }) {
	const query = String(searchParams?.q ?? '').trim().slice(0, 100);
	const { products, error } = query ? await searchProducts(query) : { products: [], error: false };

	return (
		<main>
			<section className="search-head">
				<div className="shell">
					<p className="eyebrow">Ürün arama</p>
					<h1 className="search-title">{query ? <>“{query}” için sonuçlar</> : 'Parça arayın'}</h1>
					<div style={{ maxWidth: 620, marginTop: '1.25rem' }}>
						<SearchForm variant="hero" defaultValue={query} />
					</div>
				</div>
			</section>
			<section className="section--tight">
				<div className="shell">
					<p className="catalog__meta" aria-live="polite">
						{error
							? 'Arama şu anda yapılamadı, lütfen tekrar deneyin.'
							: query
							? `${products.length} ürün bulundu`
							: 'OEM numarası veya parça adı yazın.'}
					</p>
					{products.length > 0 && <ProductGrid products={products} priorityCount={4} />}
					{query && !products.length && !error && (
						<div className="card-panel" style={{ textAlign: 'center' }}>
							<p style={{ margin: '0 0 1rem' }}>
								Aradığınız parçayı bulamadık. Şasi numaranızla WhatsApp&apos;tan sorabilir ya da tüm ürünlere göz
								atabilirsiniz.
							</p>
							<Link href="/urunler" className="btn-hes">
								Tüm Ürünler
							</Link>
						</div>
					)}
				</div>
			</section>
		</main>
	);
}
