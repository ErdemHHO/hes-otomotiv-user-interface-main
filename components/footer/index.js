import Image from 'next/image';
import Link from 'next/link';
import { FaWhatsapp, FaFacebookF, FaInstagram, FaPhoneAlt, FaMapMarkerAlt, FaEnvelope } from 'react-icons/fa';
import WhatsAppLink from '@/components/WhatsAppLink';
import { CONTACT, NAV_LINKS, whatsappHref } from '@/lib/site';
import styles from './styles.module.css';

const POPULAR = [
	{ href: '/urunler/1-serisi', label: 'BMW 1 Serisi Parçaları' },
	{ href: '/urunler/3-serisi', label: 'BMW 3 Serisi Parçaları' },
	{ href: '/urunler/5-serisi', label: 'BMW 5 Serisi Parçaları' },
	{ href: '/urunler/x-serisi', label: 'BMW X Serisi Parçaları' },
	{ href: '/urunler/mini-cooper', label: 'MINI Cooper Parçaları' },
];

function Footer() {
	const year = new Date().getFullYear();
	return (
		<footer className={styles.footer}>
			<div className={styles.stripe} aria-hidden="true" />
			<div className={`shell ${styles.grid}`}>
				<div className={styles.about}>
					<Link href="/" className={styles.brand} aria-label="HES OTOMOTİV anasayfa">
						<Image
							src="/images/logos/HES-OTOMOTIV-LOGO1-1.svg"
							alt="HES OTOMOTİV logo"
							width={120}
							height={120}
							className={styles.logo}
						/>
					</Link>
					<p className={styles.lead}>
						2001&apos;den beri İstanbul Ümraniye&apos;de BMW ve MINI için orijinal, OEM ve
						ikinci el yedek parça. Parçanızı OEM numarasıyla bulun, aynı gün kargoya verelim.
					</p>
					<div className={styles.social}>
						<WhatsAppLink href={whatsappHref()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp ile yazın">
							<FaWhatsapp aria-hidden="true" />
						</WhatsAppLink>
						<a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram sayfamız">
							<FaInstagram aria-hidden="true" />
						</a>
						<a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook sayfamız">
							<FaFacebookF aria-hidden="true" />
						</a>
					</div>
				</div>

				<nav aria-label="Kurumsal">
					<h2 className={styles.heading}>Kurumsal</h2>
					<ul className={styles.list}>
						{NAV_LINKS.map((l) => (
							<li key={l.href}>
								<Link href={l.href}>{l.label}</Link>
							</li>
						))}
					</ul>
				</nav>

				<nav aria-label="Popüler kategoriler">
					<h2 className={styles.heading}>Popüler Seriler</h2>
					<ul className={styles.list}>
						{POPULAR.map((l) => (
							<li key={l.href}>
								<Link href={l.href}>{l.label}</Link>
							</li>
						))}
					</ul>
				</nav>

				<div>
					<h2 className={styles.heading}>İletişim</h2>
					<address className={styles.contact}>
						<a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer">
							<FaMapMarkerAlt aria-hidden="true" />
							<span>
								{CONTACT.streetAddress}
								<br />
								{CONTACT.locality} / {CONTACT.region}
							</span>
						</a>
						<a href={CONTACT.phoneMobileHref}>
							<FaPhoneAlt aria-hidden="true" />
							<span>
								{CONTACT.phoneMobile}
								<br />
								{CONTACT.phoneLandline}
							</span>
						</a>
						<a href={CONTACT.emailHref}>
							<FaEnvelope aria-hidden="true" />
							<span>{CONTACT.email}</span>
						</a>
					</address>
				</div>
			</div>

			<div className={styles.bottom}>
				<div className={`shell ${styles.bottomInner}`}>
					<p>© {year} HES OTOMOTİV · BMW ve MINI Yedek Parça · Ümraniye / İstanbul</p>
					<p>
						Tasarım:{' '}
						<a href="https://github.com/ErdemHHO" target="_blank" rel="noopener noreferrer">
							Erdem Hacıhasanoğlu
						</a>
					</p>
				</div>
			</div>
		</footer>
	);
}

export default Footer;
