'use client';

import { useEffect, useRef, useState } from 'react';
import { FiPause, FiPlay } from 'react-icons/fi';
import styles from './styles.module.css';

/**
 * Performans dostu arka plan videosu.
 * - Poster (WebP, ~20 KB) LCP öğesidir; video sonradan oynar, LCP'yi geciktirmez.
 * - "Hareketi azalt" veya veri tasarrufu açıksa video hiç yüklenmez, sadece poster kalır.
 * - Ekran dışındayken veya sekme arka plandayken durur (pil + CPU).
 * - Mobilde dikey, masaüstünde yatay kaynak seçilir (gereksiz byte indirilmez).
 * - lazy=true: görünür alana yaklaşınca kaynak eklenir (sayfa altı videolar için).
 */
export default function HeroVideo({
	desktopSrc,
	mobileSrc,
	poster,
	mobilePoster,
	label,
	lazy = false,
	showToggle = true,
	className = '',
}) {
	const videoRef = useRef(null);
	const wrapRef = useRef(null);
	const [src, setSrc] = useState(null);
	const [paused, setPaused] = useState(false);
	const userPaused = useRef(false);

	// Kaynağı seç (yalnızca tarayıcıda; SSR'da sadece poster render edilir)
	useEffect(() => {
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const saveData = navigator.connection?.saveData;
		if (reduce || saveData) return;

		const pick = () =>
			mobileSrc && window.matchMedia('(max-width: 767px)').matches ? mobileSrc : desktopSrc;

		if (!lazy) {
			setSrc(pick());
			return;
		}
		const io = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setSrc(pick());
					io.disconnect();
				}
			},
			{ rootMargin: '200px' }
		);
		if (wrapRef.current) io.observe(wrapRef.current);
		return () => io.disconnect();
	}, [desktopSrc, mobileSrc, lazy]);

	// Görünürlük ve sekme durumuna göre oynat/durdur
	useEffect(() => {
		const video = videoRef.current;
		if (!video || !src) return;

		let inView = true;
		const sync = () => {
			if (userPaused.current) return;
			if (inView && document.visibilityState === 'visible') {
				video.play().catch(() => {});
			} else {
				video.pause();
			}
		};
		const io = new IntersectionObserver(([entry]) => {
			inView = entry.isIntersecting;
			sync();
		});
		io.observe(video);
		document.addEventListener('visibilitychange', sync);
		return () => {
			io.disconnect();
			document.removeEventListener('visibilitychange', sync);
		};
	}, [src]);

	function toggle() {
		const video = videoRef.current;
		if (!video) return;
		if (video.paused) {
			userPaused.current = false;
			video.play().catch(() => {});
			setPaused(false);
		} else {
			userPaused.current = true;
			video.pause();
			setPaused(true);
		}
	}

	return (
		<div ref={wrapRef} className={`${styles.wrap} ${className}`}>
			<picture className={styles.poster}>
				{mobilePoster && <source media="(max-width: 767px)" srcSet={mobilePoster} type="image/webp" />}
				<img src={poster} alt="" aria-hidden="true" fetchPriority={lazy ? 'auto' : 'high'} loading={lazy ? 'lazy' : 'eager'} decoding="async" />
			</picture>
			{src && (
				<video
					ref={videoRef}
					className={styles.video}
					src={src}
					muted
					loop
					playsInline
					autoPlay
					preload="auto"
					aria-label={label}
					disablePictureInPicture
					onPlaying={(e) => e.currentTarget.classList.add(styles.ready)}
				/>
			)}
			{src && showToggle && (
				<button
					type="button"
					className={styles.toggle}
					onClick={toggle}
					aria-label={paused ? 'Videoyu oynat' : 'Videoyu durdur'}
				>
					{paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
				</button>
			)}
		</div>
	);
}
