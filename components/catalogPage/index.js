import PageHeader from '@/components/pageHeader';
import ProductGrid from '@/components/productGrid';
import Pagination from '@/components/pagination';
import SideMenu from '@/components/sideMenu';

export default function CatalogPage({ title, lead, crumbs, menu, data, basePath, page, limit, intro }) {
	const products = data?.products ?? [];
	const totalPages = data?.pagination?.totalPages ?? 1;
	const total = data?.pagination?.total ?? products.length;

	return (
		<main>
			<PageHeader title={title} lead={lead} crumbs={crumbs} />
			<div className="shell catalog">
				<SideMenu {...menu} />
				<div>
					<div className="catalog__meta">
						<span>{total.toLocaleString('tr-TR')} ürün</span>
						{totalPages > 1 && (
							<span>
								Sayfa {page} / {totalPages}
							</span>
						)}
					</div>
					<ProductGrid products={products} priorityCount={page === 1 ? 4 : 0} />
					<Pagination basePath={basePath} currentPage={page} totalPages={totalPages} total={total} limit={limit} />
					{intro && page === 1 && (
						<div className="card-panel prose" style={{ marginTop: '3rem', maxWidth: 'none' }}>
							{intro}
						</div>
					)}
				</div>
			</div>
		</main>
	);
}
