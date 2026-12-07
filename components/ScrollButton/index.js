'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { FiArrowUp } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import WhatsAppLink from '@/components/WhatsAppLink';
import { whatsappHref } from '@/lib/site';
import styles from './styles.module.css';

export default function ScrollButton() {
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const onScroll = () => setVisible(window.scrollY > 600);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	return (
		<div className={styles.dock}>
			<AnimatePresence>
				{visible && (
					<m.button
						key="top"
						type="button"
						className={styles.top}
						onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
						aria-label="Sayfanın başına dön"
						initial={{ opacity: 0, y: 12, scale: 0.9 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: 12, scale: 0.9 }}
						transition={{ duration: 0.2 }}
					>
						<FiArrowUp aria-hidden="true" />
					</m.button>
				)}
			</AnimatePresence>
			<WhatsAppLink
				href={whatsappHref()}
				target="_blank"
				rel="noopener noreferrer"
				className={styles.wa}
				aria-label="WhatsApp ile yazın"
			>
				<FaWhatsapp aria-hidden="true" />
			</WhatsAppLink>
		</div>
	);
}
