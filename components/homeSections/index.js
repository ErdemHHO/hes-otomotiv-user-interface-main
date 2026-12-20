import Image from 'next/image';
import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';
import { FiArrowRight, FiArrowUpRight, FiAward, FiPackage, FiSearch, FiTruck, FiPhoneCall } from 'react-icons/fi';
import HeroImage from '@/components/heroImage';
import WhatsAppLink from '@/components/WhatsAppLink';
import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { CONTACT, whatsappHref } from '@/lib/site';
import styles from './styles.module.css';

/* ---------------- Güven şeridi ---------------- */
const TRUST = [
	{ icon: FiAward, title: '20+ Yıl Tecrübe', text: "2001'den beri BMW & MINI uzmanlığı" },
	{ icon: FiPackage, title: 'Orijinal & OEM', text: 'Sıfır ve ikinci el geniş stok' },
	{ icon: FiTruck, title: 'Aynı Gün Kargo', text: "16:00'ya kadar verilen siparişlerde" },
	{ icon: FiPhoneCall, title: 'Uzman Destek', text: 'Şasi no ile doğru parça tespiti' },
];

export function TrustStrip() {
	return (
		<section className={styles.trust} aria-label="Neden HES OTOMOTİV">
			<Stagger as="ul" className={`shell ${styles.trustGrid}`}>
				{TRUST.map(({ icon: Icon, title, text }) => (
					<StaggerItem as="li" key={title} className={styles.trustItem}>
						<span className={styles.trustIcon}>
							<Icon aria-hidden="true" />
						</span>
						<span>
							<strong>{title}</strong>
							<span>{text}</span>
						</span>
					</StaggerItem>
				))}
			</Stagger>
		</section>
	);
}

/* ---------------- Seri ızgarası ---------------- */
export function SeriesGrid({ series = [] }) {
	if (!series.length) return null;
	return (
		<section className="section section--white" aria-labelledby="seriler-baslik">
			<div className="shell">
				<Reveal className="section-head">
					<div>
						<span className="eyebrow">Modele göre alışveriş</span>
						<h2 id="seriler-baslik" className="section-title">
							Serinizi Seçin
						</h2>
						<p className="section-lead">
							1 Serisi&apos;nden X Serisi&apos;ne, MINI Cooper&apos;a kadar tüm modeller için yedek
							parçaları seri ve kasa koduna göre listeleyin.
						</p>
					</div>
					<Link href="/urunler" className="link-arrow">
						Tüm ürünler <FiArrowRight aria-hidden="true" />
					</Link>
				</Reveal>

				<Stagger as="ul" className={styles.seriesGrid}>
					{series.map((s, i) => (
						<StaggerItem as="li" key={s._id}>
							<Link href={`/urunler/${s.slug}`} className={styles.seriesCard}>
								<span className={styles.seriesMedia}>
									{s.image_urls?.[0] && (
										<Image
											src={s.image_urls[0]}
											alt={`BMW ${s.name} yedek parça`}
											fill
											sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
											loading={i < 5 ? 'eager' : 'lazy'}
										/>
									)}
								</span>
								<span className={styles.seriesBody}>
									<span className={styles.seriesName}>
										{/mini/i.test(s.name) ? s.name : `BMW ${s.name}`}
									</span>
									<FiArrowUpRight aria-hidden="true" />
								</span>
							</Link>
						</StaggerItem>
					))}
				</Stagger>
			</div>
		</section>
	);
}

/* ---------------- Video bandı (lazy) ---------------- */
export function VideoBand() {
	return (
		<section className={styles.band} aria-labelledby="band-baslik">
			<HeroImage
				className={styles.bandMedia}
				src="/images/hero/bmw-motor-bolumu.jpg"
				alt="BMW TwinPower Turbo motor kapağı — orijinal ve OEM BMW motor yedek parçaları"
				position="center 45%"
			/>
			<div className={styles.bandScrim} aria-hidden="true" />
			<div className={`shell ${styles.bandContent}`}>
				<Reveal>
					<span className="eyebrow">Doğru parça, ilk seferde</span>
					<h2 id="band-baslik" className={styles.bandTitle}>
						Parçanızı bulamadınız mı?
					</h2>
					<p className={styles.bandText}>
						Şasi numaranızı veya parçanın fotoğrafını WhatsApp&apos;tan gönderin; uzman ekibimiz
						aracınıza uygun parçayı OEM numarasıyla tespit etsin.
					</p>
					<div className={styles.bandCtas}>
						<WhatsAppLink
							href={whatsappHref('Merhaba! Şasi numaramla parça sormak istiyorum.')}
							target="_blank"
							rel="noopener noreferrer"
							className="btn-hes btn-hes--wa"
						>
							<FaWhatsapp aria-hidden="true" /> WhatsApp&apos;tan Yaz
						</WhatsAppLink>
						<a href={CONTACT.phoneMobileHref} className="btn-hes btn-hes--ghost">
							<FiPhoneCall aria-hidden="true" /> {CONTACT.phoneMobile}
						</a>
					</div>
				</Reveal>
			</div>
		</section>
	);
}

/* ---------------- Nasıl çalışır ---------------- */
const STEPS = [
	{ icon: FiSearch, title: 'OEM no ile arayın', text: 'Parçanın üzerindeki veya kataloğdaki OEM numarasını arama kutusuna yazın.' },
	{ icon: FaWhatsapp, title: 'Uygunluğu doğrulayın', text: 'Emin değilseniz şasi numaranızla WhatsApp’tan sorun, uyumu kontrol edelim.' },
	{ icon: FiTruck, title: 'Aynı gün kargoda', text: "16:00'ya kadar onaylanan siparişler anlaşmalı kargoya aynı gün teslim edilir." },
];

export function HowItWorks() {
	return (
		<section className="section" aria-labelledby="nasil-baslik">
			<div className="shell">
				<Reveal className="section-head">
					<div>
						<span className="eyebrow">3 adımda sipariş</span>
						<h2 id="nasil-baslik" className="section-title">
							Nasıl Çalışır?
						</h2>
					</div>
				</Reveal>
				<Stagger as="ol" className={styles.steps}>
					{STEPS.map(({ icon: Icon, title, text }, i) => (
						<StaggerItem as="li" key={title} className={styles.step}>
							<span className={styles.stepNo} aria-hidden="true">
								0{i + 1}
							</span>
							<span className={styles.stepIcon}>
								<Icon aria-hidden="true" />
							</span>
							<h3 className={styles.stepTitle}>{title}</h3>
							<p className={styles.stepText}>{text}</p>
						</StaggerItem>
					))}
				</Stagger>
			</div>
		</section>
	);
}

/* ---------------- Marka şeridi (CSS marquee, JS yok) ---------------- */
const BRANDS = [
	['bmw.png', 'BMW'],
	['mini.png', 'MINI'],
	['hes-otomotiv-Bosch.png', 'Bosch'],
	['hes-otomotiv-Behr-Hella-Logo.png', 'Behr Hella'],
	['hes-otomotiv-mahle.png', 'Mahle'],
	['hes-otomotiv-luk.png', 'LuK'],
	['hes-otomotiv-valeo.png', 'Valeo'],
	['hes-otomotiv-hella.png', 'Hella'],
	['hes-otomotiv-ina.png', 'INA'],
	['hes-otomotiv-febi.png', 'Febi Bilstein'],
	['hes-otomotiv-textar.png', 'Textar'],
	['hes-otomotiv-lemforder.png', 'Lemförder'],
	['hes-otomotiv-boge.png', 'Boge'],
	['hes-otomotiv-gates.png', 'Gates'],
	['hes-otomotiv-nissens.png', 'Nissens'],
	['hes-otomotiv-manfilter.jpeg', 'MANN-FILTER'],
	['hes-otomotiv-delphi.png', 'Delphi'],
	['hes-otomotiv-glyco.png', 'Glyco'],
	['hes-otomotiv-goetze.png', 'Goetze'],
	['hes-otomotiv-wender.png', 'Wender'],
	['hes-otomotiv-cortego.png', 'Cortego'],
	['hes-otomotiv-swf.png', 'SWF'],
];

export function BrandMarquee() {
	const row = (hidden) =>
		BRANDS.map(([file, name]) => (
			<li key={`${file}-${hidden ? 'b' : 'a'}`} className={styles.brandItem} aria-hidden={hidden || undefined}>
				<Image
					src={`/images/brands/${file}`}
					alt={hidden ? '' : `${name} yedek parça`}
					width={140}
					height={70}
					loading="lazy"
					sizes="140px"
				/>
			</li>
		));
	return (
		<section className="section section--white" aria-labelledby="markalar-baslik">
			<div className="shell">
				<Reveal className="section-head">
					<div>
						<span className="eyebrow">Çalıştığımız markalar</span>
						<h2 id="markalar-baslik" className="section-title">
							Güvendiğiniz Markalar
						</h2>
					</div>
				</Reveal>
			</div>
			<div className={styles.marquee}>
				<ul className={styles.marqueeTrack}>
					{row(false)}
					{row(true)}
				</ul>
			</div>
		</section>
	);
}

/* ---------------- SSS ---------------- */
export const FAQ = [
	{
		q: 'BMW yedek parçayı OEM numarasıyla nasıl bulurum?',
		a: 'Sayfanın üstündeki arama kutusuna parçanın 11 haneli OEM numarasını (örneğin 11517644809) yazmanız yeterli. Numarayı bilmiyorsanız şasi numaranızı WhatsApp hattımıza gönderin, uygun parçayı sizin için bulalım.',
	},
	{
		q: 'Kargo ne zaman çıkar?',
		a: "Resmi tatiller dışında saat 16:00'ya kadar verilen siparişler aynı gün anlaşmalı kargo firmasına teslim edilir ve indirimli kargo ücretiyle adresinize gönderilir.",
	},
	{
		q: 'Sattığınız parçalar orijinal mi?',
		a: 'BMW ve MINI orijinal (BMW Group) parçalarının yanında Bosch, Mahle, Valeo, LuK, Lemförder gibi OEM üreticilerin parçalarını ve ikinci el parçaları satıyoruz. Her ürün sayfasında parçanın markası ve durumu (sıfır / ikinci el) yazar.',
	},
	{
		q: 'Mağazanız nerede?',
		a: "Mağazamız İstanbul Ümraniye'de, Gümrükçüler Sanayi Sitesi A Blok No:26 adresindedir. Çalışma saatlerimizde mağazamızı ziyaret edebilir, parçanızı yerinde inceleyebilirsiniz.",
	},
	{
		q: 'İade ve değişim yapabilir miyim?',
		a: 'Kullanılmamış, ambalajı açılmamış ve hasarsız ürünlerde iade ve değişim kabul edilir; elektronik ürünler işlem gördükten sonra iade alınmaz. İade veya değişim için önce müşteri hizmetlerimizle iletişime geçin. Ayrıntılar Teslimat & İade sayfamızdadır.',
	},
];

export function FaqSection() {
	return (
		<section className="section" aria-labelledby="sss-baslik">
			<div className={`shell ${styles.faqWrap}`}>
				<Reveal>
					<span className="eyebrow">Sık sorulan sorular</span>
					<h2 id="sss-baslik" className="section-title">
						Merak Edilenler
					</h2>
					<p className="section-lead">
						Aradığınız cevabı bulamadıysanız bizi arayın:{' '}
						<a href={CONTACT.phoneMobileHref}>{CONTACT.phoneMobile}</a>
					</p>
				</Reveal>
				<Stagger className={styles.faqList}>
					{FAQ.map((item) => (
						<StaggerItem key={item.q}>
							<details className={styles.faqItem}>
								<summary>{item.q}</summary>
								<p>{item.a}</p>
							</details>
						</StaggerItem>
					))}
				</Stagger>
			</div>
		</section>
	);
}
