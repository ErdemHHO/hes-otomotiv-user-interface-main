import CatalogPage from '@/components/catalogPage';
import { api, readPaging, pagedPath } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({ searchParams }) {
	const { page } = readPaging(searchParams);
	return buildMetadata({
		title: `Tüm BMW ve MINI Yedek Parçaları${page > 1 ? ` – Sayfa ${page}` : ''}`,
		description:
			'BMW ve MINI için 2.000+ yedek parça: orijinal BMW Group, Bosch, Mahle, Valeo, LuK, Febi ve daha fazlası. OEM numarasıyla arayın, stoktan aynı gün kargo.',
		keywords: ['BMW yedek parça', 'MINI yedek parça', 'BMW parça fiyatları', 'BMW OEM parça', 'HES Otomotiv ürünler'],
		path: pagedPath('/urunler', page),
	});
}

export default async function Page({ searchParams }) {
	const { page, limit } = readPaging(searchParams);
	const [data, seriData] = await Promise.all([api.products(page, limit), api.series()]);

	return (
		<CatalogPage
			title="Tüm Ürünler"
			lead="BMW ve MINI modelleri için orijinal, OEM ve ikinci el yedek parçalar. Serinizi seçerek listeyi daraltın."
			crumbs={[{ name: 'Ürünler', href: '/urunler' }]}
			menu={{ title: 'Seriler', items: seriData?.categories, hrefFor: (s) => `/urunler/${s.slug}` }}
			data={data}
			basePath="/urunler"
			page={page}
			limit={limit}
		/>
	);
}
