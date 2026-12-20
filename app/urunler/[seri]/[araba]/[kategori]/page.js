import CatalogPage from '@/components/catalogPage';
import { api, orNotFound, readPaging, pagedPath } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';

function brandPrefix(seriName = '') {
	return /mini/i.test(seriName) ? 'MINI' : 'BMW';
}

export async function generateMetadata({ params: { araba, kategori, seri }, searchParams }) {
	const { page } = readPaging(searchParams);
	const [carData, seriData, catData] = await Promise.all([
		orNotFound(api.car(araba)),
		orNotFound(api.seri(seri)),
		orNotFound(api.category(kategori)),
	]);
	const carName = carData?.car?.name ?? araba;
	const seriName = seriData?.seri?.name ?? seri;
	const catName = catData?.category?.name ?? kategori;
	const brand = brandPrefix(seriName);

	return buildMetadata({
		title: `${brand} ${carName} ${catName}${page > 1 ? ` – Sayfa ${page}` : ''}`,
		description: `${brand} ${seriName} ${carName} ${catName} parçaları: orijinal, OEM ve ikinci el seçenekler, güncel fiyatlar. OEM numarasıyla doğru parça, aynı gün kargo – HES OTOMOTİV.`,
		keywords: [`${carName} ${catName}`, `${brand} ${carName} ${catName}`, `${catName} yedek parça`, 'BMW yedek parça', 'HES Otomotiv'],
		path: pagedPath(`/urunler/${seri}/${araba}/${kategori}`, page),
	});
}

export default async function Page({ params: { araba, kategori, seri }, searchParams }) {
	const { page, limit } = readPaging(searchParams);
	const [data, categoryData, carData, seriData, catData] = await Promise.all([
		api.productsOfCarCategory(araba, kategori, page, limit),
		api.categories(),
		orNotFound(api.car(araba)),
		orNotFound(api.seri(seri)),
		orNotFound(api.category(kategori)),
	]);
	const carName = carData?.car?.name ?? araba;
	const seriName = seriData?.seri?.name ?? seri;
	const catName = catData?.category?.name ?? kategori;
	const brand = brandPrefix(seriName);

	return (
		<CatalogPage
			title={`${brand} ${carName} ${catName}`}
			lead={`${seriName} ${carName} için ${catName.toLocaleLowerCase('tr-TR')} kategorisindeki parçalar.`}
			crumbs={[
				{ name: 'Ürünler', href: '/urunler' },
				{ name: seriName, href: `/urunler/${seri}` },
				{ name: carName, href: `/urunler/${seri}/${araba}` },
				{ name: catName, href: `/urunler/${seri}/${araba}/${kategori}` },
			]}
			menu={{
				title: 'Kategoriler',
				items: categoryData?.categories,
				hrefFor: (c) => `/urunler/${seri}/${araba}/${c.slug}`,
				activeSlug: kategori,
			}}
			data={data}
			basePath={`/urunler/${seri}/${araba}/${kategori}`}
			page={page}
			limit={limit}
		/>
	);
}
