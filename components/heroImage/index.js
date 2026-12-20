import Image from 'next/image';
import styles from './styles.module.css';

/**
 * Tam ekran arka plan görseli (video yerine).
 * - next/image: otomatik WebP/AVIF, ekran genişliğine göre srcset (Full HD+ için 2560px kaynak).
 * - priority=true: LCP görseli olarak önceden yüklenir; altındaki bölümler lazy kalır.
 * - alt metni arama motorları ve ekran okuyucular için aracı tarif eder.
 */
export default function HeroImage({ src, alt, priority = false, quality = 80, position = 'center', className = '' }) {
	return (
		<div className={`${styles.wrap} ${className}`}>
			<Image
				src={src}
				alt={alt}
				fill
				sizes="100vw"
				quality={quality}
				priority={priority}
				className={styles.img}
				style={{ objectPosition: position }}
			/>
		</div>
	);
}
