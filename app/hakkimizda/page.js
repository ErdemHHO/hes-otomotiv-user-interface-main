import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import PageHeader from '@/components/pageHeader';
import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
	title: "Hakkımızda – 2001'den Beri BMW ve MINI Yedek Parça Uzmanı",
	description:
		"Eray Otomotiv olarak 2001'de kurulan, 2023'ten beri HES OTOMOTİV adıyla Ümraniye Gümrükçüler Sanayi Sitesi'nde BMW ve MINI yedek parça satan firmamızı tanıyın.",
	keywords: ['HES Otomotiv hakkında', 'Eray Otomotiv', 'BMW yedek parça İstanbul', 'Ümraniye BMW parça', 'Gümrükçüler sanayi BMW'],
	path: '/hakkimizda',
});

const STATS = [
	{ value: '2001', label: 'Kuruluş yılı' },
	{ value: '20+', label: 'Yıllık tecrübe' },
	{ value: '2.000+', label: 'Stoktaki ürün' },
	{ value: '10', label: 'BMW & MINI serisi' },
];

function page() {
	return (
		<main>
			<PageHeader
				title="Hakkımızda"
				eyebrow="2001'den bugüne"
				lead="Eray Otomotiv'den HES OTOMOTİV'e: 20 yılı aşkın BMW ve MINI yedek parça tecrübesi."
				crumbs={[{ name: 'Hakkımızda', href: '/hakkimizda' }]}
			/>
			<section className="section">
				<div className="shell">
					<Stagger as="ul" className="about-stats">
						{STATS.map((s) => (
							<StaggerItem as="li" key={s.label} className="about-stat">
								<strong>{s.value}</strong>
								<span>{s.label}</span>
							</StaggerItem>
						))}
					</Stagger>
					<div className="about-grid">
						<Reveal className="card-panel prose">
							<h2 style={{ marginTop: 0 }}>Biz Kimiz?</h2>
							<p>
								2001 yılında Eray Otomotiv adıyla kurulan firmamız, 2023 yılından itibaren HES OTOMOTİV olarak BMW
								ve MINI Cooper yedek parça sektöründe hizmet vermektedir. İstanbul Ümraniye Gümrükçüler Sanayi
								Sitesi&apos;nde bulunan mağazamız, 20 yılı aşkın tecrübesiyle sektörde öne çıkmaktadır. Sıfır ve
								ikinci el yedek parçalar sunarak müşterilerimize kaliteli çözümler sunmayı amaçlıyoruz.
							</p>
							<p>
								HES OTOMOTİV olarak müşteri memnuniyetine önem veriyor, orijinal ve uygun fiyatlı yedek
								parçalarla aracınızı en iyi durumda tutmanıza yardımcı oluyoruz.
							</p>
							<h2>Vizyonumuz</h2>
							<p>
								Otomotiv sektöründe öncü bir konuma gelmek ve kaliteli yedek parça çözümleri sunan bir referans
								noktası olmak istiyoruz. Sürekli gelişen otomotiv teknolojilerini takip ederek müşterilerimize en
								son yenilikleri ve en iyi hizmeti sunmayı hedefliyoruz.
							</p>
							<h2>Misyonumuz</h2>
							<p>
								BMW ve MINI Cooper için yüksek kaliteli, orijinal ve uygun fiyatlı yedek parçalar sunmak.
								Profesyonel ekibimizle müşterilerimizin ihtiyaçlarını anlamak, doğru çözümler sunmak ve mükemmel
								bir müşteri deneyimi sağlamak için çalışıyoruz. Dürüstlük, güvenilirlik ve kalite değerlerine sıkı
								sıkıya bağlıyız.
							</p>
							<p>
								<Link href="/urunler" className="link-arrow">
									Ürünlerimizi inceleyin <FiArrowRight aria-hidden="true" />
								</Link>
							</p>
						</Reveal>
						<Reveal className="about-media" delay={0.1}>
							<Image
								src="/images/hero/bmw.webp"
								alt="BMW M4 – HES OTOMOTİV BMW yedek parça"
								fill
								sizes="(max-width: 992px) 100vw, 40vw"
							/>
						</Reveal>
					</div>
				</div>
			</section>
		</main>
	);
}

export default page;
