import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import HesHero from '@/components/hesHero';
import ProductGrid from '@/components/productGrid';
import { Reveal } from '@/components/motion';
import {
	TrustStrip,
	SeriesGrid,
	VideoBand,
	HowItWorks,
	BrandMarquee,
	FaqSection,
	FAQ,
} from '@/components/homeSections';

import { buildMetadata, buildFaqJsonLd, buildLogoJsonLd } from '@/lib/seo';

// Ana sayfa marka araması ("hes otomotiv", "hes motor") için şablondaki marka tekrarını önlemek adına absolute title.
export const metadata = buildMetadata({
	title: 'HES OTOMOTİV | BMW ve MINI Yedek Parça – Ümraniye, İstanbul',
	description:
		"BMW ve MINI için orijinal, OEM ve ikinci el yedek parça. OEM numarasıyla arayın, stoktan aynı gün kargo. 2001'den beri Ümraniye, İstanbul'da.",
	keywords: [
		'BMW yedek parça',
		'MINI yedek parça',
		'BMW orijinal parça',
		'BMW OEM parça',
		'BMW çıkma parça',
		'İstanbul BMW yedek parça',
		'Ümraniye BMW parça',
		'HES Otomotiv',
	],
	path: '/',
	absoluteTitle: true,
});

async function getData() {
	const res = await fetch('https://server.hes-otomotiv.com/api/user/products?page=1&limit=10', {
		next: { revalidate: 3600 },
	});

	if (!res.ok) {
		throw new Error('Failed to fetch data');
	}

	return res.json();
}

async function getSeriData() {
	const res = await fetch('https://server.hes-otomotiv.com/api/user/series', {
		next: { revalidate: 86400 },
	});

	if (!res.ok) {
		throw new Error('Failed to fetch data');
	}
	return res.json();
}

export default async function Home() {
	const [data, seriData] = await Promise.all([getData(), getSeriData()]);

	return (
		<main>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify([buildLogoJsonLd(), buildFaqJsonLd(FAQ)]) }}
			/>
			<HesHero />
			<TrustStrip />

			<SeriesGrid series={seriData?.categories ?? []} />

			<section className="section" aria-labelledby="yeni-urunler-baslik">
				<div className="shell">
					<Reveal className="section-head">
						<div>
							<span className="eyebrow">Stoğa yeni girenler</span>
							<h2 id="yeni-urunler-baslik" className="section-title">
								Yeni Ürünler
							</h2>
						</div>
						<Link href="/urunler" className="link-arrow">
							Tüm ürünleri gör <FiArrowRight aria-hidden="true" />
						</Link>
					</Reveal>
					<ProductGrid products={data?.products ?? []} />
				</div>
			</section>

			<VideoBand />
			<HowItWorks />
			<BrandMarquee />
			<FaqSection />
		</main>
	);
}
