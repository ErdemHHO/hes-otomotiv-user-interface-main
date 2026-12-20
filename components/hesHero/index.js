import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import SearchForm from '@/components/searchForm';
import WhatsAppLink from '@/components/WhatsAppLink';
import { whatsappHref } from '@/lib/site';
import { HeroItem, HeroStage, HeroStagger, TitleLine } from './motion';
import styles from './styles.module.css';

const QUICK = ['F30', 'F10', 'G30', 'E90', 'F20', 'MINI R56'];

export default function HesHero() {
	return (
		<section className={styles.hero} aria-labelledby="hero-baslik">
			<HeroStage
				src="/images/hero/bmw-m4-far-hero.jpg"
				alt="Gün batımında melek gözü farları yanan siyah BMW M4 — HES Otomotiv BMW ve MINI yedek parça"
			/>
			<div className={styles.scrim} aria-hidden="true" />

			<HeroStagger className={`shell ${styles.content}`}>
				<HeroItem>
					<p className={`eyebrow ${styles.eyebrow}`}>2001&apos;den beri · Ümraniye / İstanbul</p>
				</HeroItem>
				<h1 id="hero-baslik" className={styles.title}>
					<TitleLine>BMW ve MINI</TitleLine>{' '}
					<TitleLine className={styles.titleAccent}>Yedek Parçaları</TitleLine>
				</h1>
				<HeroItem>
				<p className={styles.lead}>
					Orijinal, OEM ve ikinci el parçalar tek adreste. OEM numarasını yazın, parçanızı bulun —
					stoktaki ürünler aynı gün kargoda.
				</p>
				</HeroItem>

				<HeroItem className={styles.search}>
					<SearchForm variant="hero" />
					<p className={styles.quick}>
						<span>Popüler:</span>
						{QUICK.map((q) => (
							<Link key={q} href={`/arama?q=${encodeURIComponent(q)}`} className={styles.chip}>
								{q}
							</Link>
						))}
					</p>
				</HeroItem>

				<HeroItem className={styles.ctas}>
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
				</HeroItem>
			</HeroStagger>
		</section>
	);
}
