// İletişim ve işletme bilgileri: tek kaynak (NAP tutarlılığı yerel SEO için önemli).
export const CONTACT = {
	phoneMobile: '+90 532 240 90 58',
	phoneMobileHref: 'tel:+905322409058',
	phoneLandline: '0 (216) 630 16 16',
	phoneLandlineHref: 'tel:+902166301616',
	email: 'hesotomotiv34@gmail.com',
	emailHref:
		'mailto:hesotomotiv34@gmail.com?subject=%C3%9Cr%C3%BCnleriniz%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.',
	streetAddress: 'Gümrükçüler Sanayi Sitesi A Blok No:26',
	locality: 'Ümraniye',
	region: 'İstanbul',
	mapsUrl: 'https://goo.gl/maps/7noGMW1iSryeCF9u6',
	instagram: 'https://www.instagram.com/hesotomotiv34/',
	facebook: 'https://www.facebook.com/hesotomotiv34/',
};

export function whatsappHref(text = 'Merhaba! Ürünleriniz hakkında bilgi almak istiyorum.') {
	return `https://api.whatsapp.com/send/?phone=%2B905322409058&text=${encodeURIComponent(
		text
	)}&type=phone_number&app_absent=0`;
}

export const NAV_LINKS = [
	{ href: '/', label: 'Anasayfa' },
	{ href: '/urunler', label: 'Ürünlerimiz' },
	{ href: '/hakkimizda', label: 'Hakkımızda' },
	{ href: '/teslimat', label: 'Teslimat & İade' },
	{ href: '/iletisim', label: 'İletişim' },
];
