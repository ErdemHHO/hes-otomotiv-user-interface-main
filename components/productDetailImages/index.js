'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, m } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { canonicalImageUrl } from '@/lib/seo';
import styles from './styles.module.css';

export default function ProductDetailImages({ data }) {
	const [index, setIndex] = useState(0);
	const images = data?.image_urls ?? [];
	if (!images.length) return <div className={styles.empty}>Görsel yakında</div>;

	const go = (dir) => setIndex((i) => (i + dir + images.length) % images.length);

	return (
		<div className={styles.gallery}>
			<div
				className={styles.stage}
				onKeyDown={(e) => {
					if (e.key === 'ArrowLeft') go(-1);
					if (e.key === 'ArrowRight') go(1);
				}}
			>
				<AnimatePresence initial={false} mode="popLayout">
					<m.div
						key={index}
						className={styles.slide}
						initial={{ opacity: 0, scale: 0.98 }}
						animate={{ opacity: 1, scale: 1 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
					>
						{/* unoptimized: Google, şema ve site haritasındakiyle aynı görsel adresini görsün */}
						<Image
							src={canonicalImageUrl(images[index])}
							unoptimized
							alt={`${data.title} – OEM ${data.oemNumber} – görsel ${index + 1}`}
							fill
							priority={index === 0}
							className={styles.img}
						/>
					</m.div>
				</AnimatePresence>
				{images.length > 1 && (
					<>
						<button type="button" className={`${styles.nav} ${styles.prev}`} onClick={() => go(-1)} aria-label="Önceki görsel">
							<FiChevronLeft aria-hidden="true" />
						</button>
						<button type="button" className={`${styles.nav} ${styles.next}`} onClick={() => go(1)} aria-label="Sonraki görsel">
							<FiChevronRight aria-hidden="true" />
						</button>
						<span className={styles.counter} aria-live="polite">
							{index + 1} / {images.length}
						</span>
					</>
				)}
			</div>

			{images.length > 1 && (
				<ul className={styles.thumbs}>
					{images.map((url, i) => (
						<li key={url}>
							<button
								type="button"
								onClick={() => setIndex(i)}
								className={`${styles.thumb} ${i === index ? styles.thumbActive : ''}`}
								aria-label={`Görsel ${i + 1}`}
								aria-current={i === index ? 'true' : undefined}
							>
								<Image src={url} alt="" width={80} height={80} className={styles.thumbImg} />
							</button>
						</li>
					))}
				</ul>
			)}
		</div>
	);
}
