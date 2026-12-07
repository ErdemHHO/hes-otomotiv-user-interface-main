import { FaPhoneAlt, FaMapMarkerAlt, FaEnvelope, FaInstagram, FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import styles from './styles.module.css';
import WhatsAppLink from '@/components/WhatsAppLink';
import { CONTACT, whatsappHref } from '@/lib/site';

function Header() {
	return (
		<div className={styles.topbar}>
			<div className={`shell ${styles.inner}`}>
				<ul className={styles.info}>
					<li>
						<a href={CONTACT.phoneMobileHref} className={styles.item}>
							<FaPhoneAlt aria-hidden="true" />
							<span>{CONTACT.phoneMobile}</span>
						</a>
					</li>
					<li className={styles.hideSm}>
						<a href={CONTACT.phoneLandlineHref} className={styles.item}>
							<span>{CONTACT.phoneLandline}</span>
						</a>
					</li>
					<li className={styles.hideMd}>
						<a href={CONTACT.mapsUrl} className={styles.item} target="_blank" rel="noopener noreferrer">
							<FaMapMarkerAlt aria-hidden="true" />
							<span>
								{CONTACT.streetAddress}, {CONTACT.locality} / {CONTACT.region}
							</span>
						</a>
					</li>
					<li className={styles.hideLg}>
						<a href={CONTACT.emailHref} className={styles.item}>
							<FaEnvelope aria-hidden="true" />
							<span>{CONTACT.email}</span>
						</a>
					</li>
				</ul>
				<ul className={styles.social}>
					<li>
						<WhatsAppLink
							href={whatsappHref()}
							target="_blank"
							rel="noopener noreferrer"
							aria-label="WhatsApp ile yazın"
							className={styles.socialLink}
						>
							<FaWhatsapp aria-hidden="true" />
						</WhatsAppLink>
					</li>
					<li>
						<a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram sayfamız" className={styles.socialLink}>
							<FaInstagram aria-hidden="true" />
						</a>
					</li>
					<li>
						<a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook sayfamız" className={styles.socialLink}>
							<FaFacebookF aria-hidden="true" />
						</a>
					</li>
				</ul>
			</div>
		</div>
	);
}

export default Header;
