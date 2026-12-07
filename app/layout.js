import '@/styles/reset.css';
import '@/styles/variables.css';
import '@/styles/global.css';

import { Barlow, Barlow_Condensed } from 'next/font/google';
import Script from 'next/script';
import Header from '@/components/header';
import Footer from '@/components/footer';
import Navbar from '@/components/navbar';
import ScrollButton from '@/components/ScrollButton';
import { MotionProvider } from '@/components/motion';

import {
	SITE_URL,
	SITE_NAME,
	DEFAULT_OG_IMAGE,
	buildOrganizationJsonLd,
	buildWebsiteJsonLd,
} from '@/lib/seo';

const barlow = Barlow({
	subsets: ['latin', 'latin-ext'],
	weight: ['400', '500', '600'],
	display: 'swap',
	variable: '--font-barlow',
});

const barlowCondensed = Barlow_Condensed({
	subsets: ['latin', 'latin-ext'],
	weight: ['600', '700'],
	display: 'swap',
	variable: '--font-barlow-condensed',
});

const DEFAULT_TITLE = `${SITE_NAME} | BMW ve MINI Yedek Parça – Ümraniye, İstanbul`;
const DEFAULT_DESCRIPTION =
	"BMW ve MINI için orijinal ve OEM yedek parça. OEM numarasıyla arayın, stoktan aynı gün kargo. İstanbul Ümraniye'de 20 yılı aşkın tecrübe – HES OTOMOTİV.";

export const metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: DEFAULT_TITLE,
		template: `%s | ${SITE_NAME}`,
	},
	description: DEFAULT_DESCRIPTION,
	applicationName: SITE_NAME,
	authors: [{ name: SITE_NAME }],
	creator: SITE_NAME,
	publisher: SITE_NAME,
	formatDetection: { telephone: true, email: true, address: true },
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-image-preview': 'large',
			'max-snippet': -1,
			'max-video-preview': -1,
		},
	},
	openGraph: {
		type: 'website',
		locale: 'tr_TR',
		url: SITE_URL,
		siteName: SITE_NAME,
		title: DEFAULT_TITLE,
		description: DEFAULT_DESCRIPTION,
		images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }],
	},
	twitter: {
		card: 'summary_large_image',
		title: DEFAULT_TITLE,
		description: DEFAULT_DESCRIPTION,
		images: [DEFAULT_OG_IMAGE],
	},
	alternates: {
		canonical: SITE_URL,
	},
	icons: {
		icon: '/images/logos/hes-otomotiv-logo-1-2.png',
		shortcut: '/images/logos/hes-otomotiv-logo-1-2.png',
		apple: '/images/logos/hes-otomotiv-logo-1-2.png',
	},
	themeColor: '#0b0f14',
};

export default function RootLayout({ children }) {
	return (
		<html lang="tr" className={`${barlow.variable} ${barlowCondensed.variable}`}>
			<head>
				<Script
					src="https://www.googletagmanager.com/gtag/js?id=AW-17910373522"
					strategy="afterInteractive"
				/>
				<Script id="google-ads" strategy="afterInteractive">
					{`
						window.dataLayer = window.dataLayer || [];
						function gtag(){dataLayer.push(arguments);}
						gtag('js', new Date());
						gtag('config', 'AW-17910373522');
					`}
				</Script>
				{/* JS kapalıysa animasyon başlangıç durumları içeriği gizlemesin */}
				<noscript>
					<style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
				</noscript>
			</head>
			<body>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify([buildOrganizationJsonLd(), buildWebsiteJsonLd()]),
					}}
				/>
				<a href="#icerik" className="skip-link">
					İçeriğe geç
				</a>
				<MotionProvider>
					<Header />
					<Navbar />
					<div id="icerik">{children}</div>
					<Footer />
					<ScrollButton />
				</MotionProvider>
			</body>
		</html>
	);
}
