import Contact from '@/components/contact';
import PageHeader from '@/components/pageHeader';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
	title: 'İletişim – Ümraniye BMW ve MINI Yedek Parça Mağazası',
	description:
		"HES OTOMOTİV iletişim: +90 532 240 90 58 · Gümrükçüler Sanayi Sitesi A Blok No:26 Ümraniye/İstanbul. BMW ve MINI yedek parça siparişi ve fiyat bilgisi için arayın ya da WhatsApp'tan yazın.",
	keywords: ['HES Otomotiv iletişim', 'HES Otomotiv telefon', 'HES Otomotiv adres', 'Ümraniye BMW yedek parça', 'Gümrükçüler sanayi sitesi BMW'],
	path: '/iletisim',
});

export default function Page() {
	return (
		<main>
			<PageHeader
				title="İletişim"
				eyebrow="Bize ulaşın"
				lead="Parça sorgusu, fiyat ve sipariş için arayın, WhatsApp'tan yazın ya da Ümraniye'deki mağazamıza uğrayın."
				crumbs={[{ name: 'İletişim', href: '/iletisim' }]}
			/>
			<Contact />
		</main>
	);
}
