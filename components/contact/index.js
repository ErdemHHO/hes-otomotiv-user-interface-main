import { FaWhatsapp, FaInstagram, FaFacebookF } from 'react-icons/fa';
import { FiMapPin, FiPhoneCall, FiMail } from 'react-icons/fi';
import WhatsAppLink from '@/components/WhatsAppLink';
import { Stagger, StaggerItem, Reveal } from '@/components/motion';
import { CONTACT, whatsappHref } from '@/lib/site';

const MAP_SRC =
	'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3010.119590958423!2d29.114788375828766!3d41.02263947134845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cac95a715f19db%3A0x7b4fbd39a1f28f70!2sHES%20OTOMOT%C4%B0V%20-%20BMW%20M%C4%B0N%C4%B0%20OTO%20YEDEK%20PAR%C3%87ALARI!5e0!3m2!1str!2str!4v1689276296091!5m2!1str!2str';

export default function Contact() {
	const cards = [
		{
			icon: FiMapPin,
			title: 'Adres',
			lines: [CONTACT.streetAddress, `${CONTACT.locality} / ${CONTACT.region}`],
			href: CONTACT.mapsUrl,
			external: true,
		},
		{ icon: FiPhoneCall, title: 'Telefon', lines: [CONTACT.phoneMobile, CONTACT.phoneLandline], href: CONTACT.phoneMobileHref },
		{ icon: FiMail, title: 'E-posta', lines: [CONTACT.email], href: CONTACT.emailHref },
		{ icon: FaWhatsapp, title: 'WhatsApp', lines: [CONTACT.phoneMobile, 'Şasi no ile parça sorun'], href: whatsappHref(), wa: true },
		{ icon: FaInstagram, title: 'Instagram', lines: ['@hesotomotiv34'], href: CONTACT.instagram, external: true },
		{ icon: FaFacebookF, title: 'Facebook', lines: ['hesotomotiv34'], href: CONTACT.facebook, external: true },
	];

	return (
		<section className="section">
			<div className="shell">
				<Stagger as="ul" className="contact-grid">
					{cards.map(({ icon: Icon, title, lines, href, external, wa }) => {
						const inner = (
							<>
								<span className={`contact-card__icon ${wa ? 'contact-card__icon--wa' : ''}`}>
									<Icon aria-hidden="true" />
								</span>
								<span>
									<h2>{title}</h2>
									{lines.map((l) => (
										<p key={l}>{l}</p>
									))}
								</span>
							</>
						);
						return (
							<StaggerItem as="li" key={title}>
								{wa ? (
									<WhatsAppLink href={href} target="_blank" rel="noopener noreferrer" className="contact-card">
										{inner}
									</WhatsAppLink>
								) : (
									<a
										href={href}
										className="contact-card"
										{...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
									>
										{inner}
									</a>
								)}
							</StaggerItem>
						);
					})}
				</Stagger>
				<Reveal className="contact-map">
					<iframe
						src={MAP_SRC}
						title="HES OTOMOTİV konumu – Google Haritalar"
						loading="lazy"
						referrerPolicy="no-referrer-when-downgrade"
						allowFullScreen
					/>
				</Reveal>
			</div>
		</section>
	);
}
