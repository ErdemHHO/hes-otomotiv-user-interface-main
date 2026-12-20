'use client';

import Image from 'next/image';
import { useEffect } from 'react';
import { m, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

import styles from './styles.module.css';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Hero arka planı: yavaş "yaklaşıp yerleşme" girişi + masaüstünde fareyle hafif parallax.
 * Görsel her zaman opaktır (LCP gecikmez); yalnızca transform anime edilir.
 */
export function HeroBackdrop({ children }) {
	const reduce = useReducedMotion();
	const x = useSpring(useMotionValue(0), { stiffness: 40, damping: 18, mass: 0.8 });
	const y = useSpring(useMotionValue(0), { stiffness: 40, damping: 18, mass: 0.8 });

	useEffect(() => {
		if (reduce || !window.matchMedia('(pointer: fine)').matches) return;
		const onMove = (e) => {
			x.set((e.clientX / window.innerWidth - 0.5) * -22);
			y.set((e.clientY / window.innerHeight - 0.5) * -14);
		};
		window.addEventListener('mousemove', onMove, { passive: true });
		return () => window.removeEventListener('mousemove', onMove);
	}, [reduce, x, y]);

	return (
		<m.div
			style={{ position: 'absolute', inset: 0, x, y }}
			initial={{ scale: 1.1 }}
			animate={{ scale: 1.0 }}
			transition={{ duration: 5, ease: EASE }}
		>
			{children}
		</m.div>
	);
}

/** İçerik sütunu: çocukları sırayla içeri alır. */
export function HeroStagger({ children, className }) {
	return (
		<m.div
			className={className}
			initial="hidden"
			animate="show"
			variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.6 } } }}
		>
			{children}
		</m.div>
	);
}

const rise = {
	hidden: { opacity: 0, y: 26 },
	show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export function HeroItem({ children, className }) {
	return (
		<m.div className={className} variants={rise}>
			{children}
		</m.div>
	);
}

/** Başlık satırı: aşağıdan maskeyle yukarı kayar. */
export function TitleLine({ children, className }) {
	return (
		<span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.08em' }}>
			<m.span
				className={className}
				style={{ display: 'block' }}
				variants={{
					hidden: { y: '112%' },
					show: { y: 0, transition: { duration: 0.95, ease: EASE } },
				}}
			>
				{children}
			</m.span>
		</span>
	);
}

/**
 * Far sahnesi: karanlıktan aydınlanma → iki kez selektör çakma → far parıltısı kalır.
 * - Far parıltıları görselin yüzdelik koordinatlarına bağlıdır (stage görsel oranını korur).
 * - Çakma 1,5 sn'de 2 kez, yalnızca bir kez oynar (saniyede 3'ten az: fotosensitif güvenli).
 * - "Hareketi azalt" açıkken: karartma yok, çakma yok, parıltı sabit.
 */
export function HeroStage({ src, alt }) {
	const reduce = useReducedMotion();
	const FLASH = { delay: 3.9, duration: 1.5, times: [0, 0.1, 0.3, 0.45, 0.65, 1], ease: 'easeOut' };
	const glowAnim = reduce ? { opacity: 0.6 } : { opacity: [0, 1, 0.1, 1, 0.15, 0.7] };
	const flashAnim = reduce ? { opacity: 0 } : { opacity: [0, 0.2, 0, 0.2, 0, 0] };

	return (
		<div className={styles.media}>
			<HeroBackdrop>
				<div className={styles.stage}>
					<Image
						src={src}
						alt={alt}
						fill
						priority
						quality={80}
						sizes="(max-width: 767px) and (orientation: portrait) 82vh, (max-width: 767px) 100vw, 112vw"
						className={styles.stageImg}
					/>
					<m.span aria-hidden="true" className={`${styles.glow} ${styles.glowL}`} initial={{ opacity: 0 }} animate={glowAnim} transition={reduce ? { duration: 0 } : FLASH} />
					<m.span aria-hidden="true" className={`${styles.glow} ${styles.glowR}`} initial={{ opacity: 0 }} animate={glowAnim} transition={reduce ? { duration: 0 } : FLASH} />
				</div>
			</HeroBackdrop>
			<m.div
				aria-hidden="true"
				className={styles.flash}
				initial={{ opacity: 0 }}
				animate={flashAnim}
				transition={reduce ? { duration: 0 } : FLASH}
			/>
			<m.div
				aria-hidden="true"
				className={styles.dark}
				initial={{ opacity: reduce ? 0 : 1 }}
				animate={{ opacity: 0 }}
				transition={{ duration: 4.2, ease: [0.45, 0, 0.2, 1] }}
			/>
		</div>
	);
}
