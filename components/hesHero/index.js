import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import HeroVideo from '@/components/heroVideo';
import SearchForm from '@/components/searchForm';
import WhatsAppLink from '@/components/WhatsAppLink';
import { whatsappHref } from '@/lib/site';
import styles from './styles.module.css';

const QUICK = ['F30', 'F10', 'G30', 'E90', 'F20', 'MINI R56'];

export default function HesHero() {
	return (
		<section className={styles.hero} aria-labelledby="hero-baslik">
			<HeroVideo
				desktopSrc="/videos/hes-hero-bmw-m4.mp4"
				mobileSrc="/videos/hes-hero-bmw-m8-mobil.mp4"
				poster="/images/hero/hes-hero-bmw-m4.webp"
				mobilePoster="/images/hero/hes-hero-bmw-m8-mobil.webp"
				label="BMW M4 tanıtım videosu"
			/>
			<div className={styles.scrim} aria-hidden="true" />

			<div className={`shell ${styles.content}`}>
				<p className={`eyebrow ${styles.eyebrow}`}>2001&apos;den beri · Ümraniye / İstanbul</p>
				<h1 id="hero-baslik" className={styles.title}>
					BMW ve MINI
					<span className={styles.titleAccent}> Yedek Parçaları</span>
				</h1>
				<p className={styles.lead}>
					Orijinal, OEM ve ikinci el parçalar tek adreste. OEM numarasını yazın, parçanızı bulun —
					stoktaki ürünler aynı gün kargoda.
				</p>

				<div className={styles.search}>
					<SearchForm variant="hero" />
					<p className={styles.quick}>
						<span>Popüler:</span>
						{QUICK.map((q) => (
							<Link key={q} href={`/arama?q=${encodeURIComponent(q)}`} className={styles.chip}>
								{q}
							</Link>
						))}
					</p>
				</div>

				<div className={styles.ctas}>
					<Link href="/urunler" className="btn-hes">
						Tüm Ürünler <FiArrowRight aria-hidden="true" />
					</Link>
					<WhatsAppLink
						href={whatsappHref('Merhaba! Aracım için parça sormak istiyorum.')}
						target="_blank"
						rel="noopener noreferrer"
						className="btn-hes btn-hes--ghost"
					>
						<FaWhatsapp aria-hidden="true" /> Şasi No ile Sor
					</WhatsAppLink>
				</div>
			</div>
		</section>
	);
}
