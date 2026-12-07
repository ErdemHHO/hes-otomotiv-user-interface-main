'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import SearchForm from '@/components/searchForm';
import WhatsAppLink from '@/components/WhatsAppLink';
import { NAV_LINKS, whatsappHref } from '@/lib/site';
import styles from './styles.module.css';

function isActive(pathname, href) {
	if (href === '/') return pathname === '/';
	return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
	const pathname = usePathname() || '/';
	const [open, setOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		setOpen(false);
	}, [pathname]);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 8);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	useEffect(() => {
		if (!open) return;
		const onKey = (e) => e.key === 'Escape' && setOpen(false);
		document.addEventListener('keydown', onKey);
		document.body.style.overflow = 'hidden';
		return () => {
			document.removeEventListener('keydown', onKey);
			document.body.style.overflow = '';
		};
	}, [open]);

	return (
		<header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
			<nav className={`shell ${styles.inner}`} aria-label="Ana menü">
				<Link href="/" className={styles.brand} aria-label="HES OTOMOTİV anasayfa">
					<Image
						src="/images/logos/HES-OTOMOTIV-LOGO.png"
						alt="HES OTOMOTİV logo"
						width={72}
						height={48}
						className={styles.logo}
						priority
					/>
					<span className={styles.brandText}>
						<span className={styles.brandName}>HES OTOMOTİV</span>
						<span className={styles.brandTag}>BMW · MINI Yedek Parça</span>
					</span>
				</Link>

				<ul className={styles.links}>
					{NAV_LINKS.map((link) => {
						const active = isActive(pathname, link.href);
						return (
							<li key={link.href}>
								<Link
									href={link.href}
									className={`${styles.link} ${active ? styles.active : ''}`}
									aria-current={active ? 'page' : undefined}
								>
									{link.label}
								</Link>
							</li>
						);
					})}
				</ul>

				<div className={styles.search}>
					<SearchForm variant="nav" />
				</div>

				<button
					type="button"
					className={styles.toggle}
					aria-expanded={open}
					aria-controls="mobil-menu"
					aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
					onClick={() => setOpen((v) => !v)}
				>
					{open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
				</button>
			</nav>
			<div className={styles.stripe} aria-hidden="true" />

			<AnimatePresence>
				{open && (
					<>
						<m.div
							key="backdrop"
							className={styles.backdrop}
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							transition={{ duration: 0.2 }}
							onClick={() => setOpen(false)}
						/>
						<m.div
							key="panel"
							id="mobil-menu"
							className={styles.panel}
							initial={{ x: '100%' }}
							animate={{ x: 0 }}
							exit={{ x: '100%' }}
							transition={{ type: 'spring', stiffness: 380, damping: 38 }}
							role="dialog"
							aria-modal="true"
							aria-label="Menü"
						>
							<div className={styles.panelHead}>
								<span className={styles.brandName}>Menü</span>
								<button type="button" className={styles.close} onClick={() => setOpen(false)} aria-label="Menüyü kapat" autoFocus>
									<FiX aria-hidden="true" />
								</button>
							</div>
							<SearchForm variant="nav" onSubmitted={() => setOpen(false)} />
							<ul className={styles.panelLinks}>
								{NAV_LINKS.map((link, i) => {
									const active = isActive(pathname, link.href);
									return (
										<m.li
											key={link.href}
											initial={{ opacity: 0, x: 16 }}
											animate={{ opacity: 1, x: 0 }}
											transition={{ delay: 0.05 + i * 0.04 }}
										>
											<Link
												href={link.href}
												className={`${styles.panelLink} ${active ? styles.panelActive : ''}`}
												aria-current={active ? 'page' : undefined}
											>
												{link.label}
											</Link>
										</m.li>
									);
								})}
							</ul>
							<WhatsAppLink
								href={whatsappHref()}
								target="_blank"
								rel="noopener noreferrer"
								className="btn-hes btn-hes--wa btn-hes--block"
							>
								<FaWhatsapp aria-hidden="true" /> WhatsApp ile Sorun
							</WhatsAppLink>
						</m.div>
					</>
				)}
			</AnimatePresence>
		</header>
	);
}
