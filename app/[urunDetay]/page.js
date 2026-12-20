import { notFound } from 'next/navigation';
import Link from 'next/link';
import { FiChevronRight } from 'react-icons/fi';
import ProductDetailImages from '@/components/productDetailImages';
import ProductDetailInfo from '@/components/productDetailInfo';
import {
	SITE_URL,
	buildMetadata,
	buildProductJsonLd,
	buildBreadcrumbJsonLd,
	buildProductTitle,
	buildProductDescription,
	buildProductMetaDescription,
} from '@/lib/seo';
import styles from './styles.module.css';

// Ağ/sunucu hatası → hata sayfası (500, Google tekrar dener); ürün yoksa → gerçek 404 (soft-404 yerine).
async function getProduct(urunDetay) {
	const res = await fetch(`https://server.hes-otomotiv.com/api/user/product/${urunDetay}`, {
		cache: 'no-store',
	});
	if (res.status >= 500) throw new Error(`Ürün API hatası: ${res.status}`);
	return res.json();
}

export async function generateMetadata({ params: { urunDetay } }) {
	const data = await getProduct(urunDetay);
	const product = data?.product;

	if (!product) return { title: 'Ürün Bulunamadı', robots: { index: false } };

	return buildMetadata({
		title: buildProductTitle(product),
		description: buildProductMetaDescription(product),
		keywords: [
			product.oemNumber,
			product.title,
			`${product.oemNumber} fiyat`,
			product.brand_id?.name,
			'BMW yedek parça',
			'MINI yedek parça',
			product.stockCode,
		].filter(Boolean),
		path: `/${urunDetay}`,
		image: product.image_urls?.[0],
	});
}

export default async function Page({ params: { urunDetay } }) {
	const data = await getProduct(urunDetay);
	const product = data?.product;
	if (!product) notFound();

	const crumbs = [
		{ name: 'Ana Sayfa', href: '/' },
		{ name: 'Ürünler', href: '/urunler' },
		{ name: product.title, href: `/${urunDetay}` },
	];

	return (
		<main className={styles.page}>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify([
						buildProductJsonLd(product, urunDetay),
						buildBreadcrumbJsonLd(crumbs.map((c) => ({ name: c.name, url: `${SITE_URL}${c.href === '/' ? '' : c.href}` }))),
					]),
				}}
			/>
			<div className="shell">
				<nav aria-label="Sayfa konumu">
					<ol className={styles.crumbs}>
						{crumbs.map((c, i) =>
							i === crumbs.length - 1 ? (
								<li key={c.href} aria-current="page" className={styles.current}>
									{c.name}
								</li>
							) : (
								<li key={c.href}>
									<Link href={c.href}>{c.name}</Link>
									<FiChevronRight aria-hidden="true" />
								</li>
							)
						)}
					</ol>
				</nav>
				<div className={styles.grid}>
					<ProductDetailImages data={product} />
					<ProductDetailInfo data={product} />
				</div>
			</div>
		</main>
	);
}
