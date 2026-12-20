import CatalogPage from '@/components/catalogPage';
import { api, orNotFound, readPaging, pagedPath } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';

function brandPrefix(seriName = '') {
	return /mini/i.test(seriName) ? 'MINI' : 'BMW';
}

export async function generateMetadata({ params: { araba, seri }, searchParams }) {
	const { page } = readPaging(searchParams);
	const [carData, seriData] = await Promise.all([orNotFound(api.car(araba)), orNotFound(api.seri(seri))]);
	const carName = carData?.car?.name ?? araba;
	const seriName = seriData?.seri?.name ?? seri;
	const brand = brandPrefix(seriName);

	return buildMetadata({
		title: `${brand} ${carName} Yedek Parça – ${seriName}${page > 1 ? ` – Sayfa ${page}` : ''}`,
		description: `${brand} ${seriName} ${carName} için orijinal ve OEM yedek parçalar. Motor, süspansiyon, aydınlatma ve daha fazlası; kategoriye göre filtreleyin. Aynı gün kargo.`,
		keywords: [`${carName} yedek parça`, `${brand} ${carName} parça`, `${seriName} ${carName} yedek parça`, 'BMW yedek parça', 'HES Otomotiv'],
		path: pagedPath(`/urunler/${seri}/${araba}`, page),
		image: carData?.car?.image_urls?.[0],
	});
}

export default async function Page({ params: { araba, seri }, searchParams }) {
	const { page, limit } = readPaging(searchParams);
	const [data, categoryData, carData, seriData] = await Promise.all([
		api.productsOfCar(araba, page, limit),
		api.categories(),
		orNotFound(api.car(araba)),
		orNotFound(api.seri(seri)),
	]);
	const carName = carData?.car?.name ?? araba;
	const seriName = seriData?.seri?.name ?? seri;
	const brand = brandPrefix(seriName);

	return (
		<CatalogPage
			title={`${brand} ${carName} Yedek Parça`}
			lead={`${seriName} ${carName} için stoktaki tüm parçalar. Kategori seçerek aradığınız parçaya hızla ulaşın.`}
			crumbs={[
				{ name: 'Ürünler', href: '/urunler' },
				{ name: seriName, href: `/urunler/${seri}` },
				{ name: carName, href: `/urunler/${seri}/${araba}` },
			]}
			menu={{ title: 'Kategoriler', items: categoryData?.categories, hrefFor: (c) => `/urunler/${seri}/${araba}/${c.slug}` }}
			data={data}
			basePath={`/urunler/${seri}/${araba}`}
			page={page}
			limit={limit}
		/>
	);
}
