import CatalogPage from '@/components/catalogPage';
import { api, orNotFound, readPaging, pagedPath } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';

function displayName(name) {
	return /mini/i.test(name) ? name : `BMW ${name}`;
}

export async function generateMetadata({ params: { seri }, searchParams }) {
	const { page } = readPaging(searchParams);
	const seriData = await orNotFound(api.seri(seri));
	const name = displayName(seriData?.seri?.name ?? seri);

	return buildMetadata({
		title: `${name} Yedek Parça${page > 1 ? ` – Sayfa ${page}` : ''}`,
		description: `${name} için orijinal, OEM ve ikinci el yedek parçalar. Kasa koduna göre filtreleyin, OEM numarasıyla arayın; stoktan aynı gün kargo – HES OTOMOTİV Ümraniye.`,
		keywords: [`${name} yedek parça`, `${name} parça`, `${name} orijinal parça`, 'BMW yedek parça', 'HES Otomotiv'],
		path: pagedPath(`/urunler/${seri}`, page),
		image: seriData?.seri?.image_urls?.[0],
	});
}

export default async function Page({ params: { seri }, searchParams }) {
	const { page, limit } = readPaging(searchParams);
	const [data, carData, seriData] = await Promise.all([
		api.productsOfSeries(seri, page, limit),
		api.carsOfSeries(seri),
		orNotFound(api.seri(seri)),
	]);
	const name = displayName(seriData?.seri?.name ?? seri);

	return (
		<CatalogPage
			title={`${name} Yedek Parça`}
			lead={`${name} modellerine uygun parçalar. Aracınızın kasa kodunu seçerek sonuçları daraltın.`}
			crumbs={[
				{ name: 'Ürünler', href: '/urunler' },
				{ name: seriData?.seri?.name ?? seri, href: `/urunler/${seri}` },
			]}
			menu={{ title: 'Kasa / Model', items: carData?.categories, hrefFor: (c) => `/urunler/${seri}/${c.slug}` }}
			data={data}
			basePath={`/urunler/${seri}`}
			page={page}
			limit={limit}
		/>
	);
}
