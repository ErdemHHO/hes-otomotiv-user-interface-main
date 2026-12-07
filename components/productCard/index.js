import Image from 'next/image';
import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';
import WhatsAppLink from '@/components/WhatsAppLink';
import { whatsappHref } from '@/lib/site';
import styles from './styles.module.css';

function formatPrice(value) {
	if (value === undefined || value === null || value === '') return null;
	const n = Number(value);
	if (Number.isNaN(n)) return `${value} ₺`;
	return `${n.toLocaleString('tr-TR')} ₺`;
}

function ProductCard({ data, priority = false, headingLevel = 'h3' }) {
	const Heading = headingLevel;
	const image = data.image_urls?.[0];
	const price = formatPrice(data.sellingPrice);
	const oldPrice =
		data.oldPrice && Number(data.oldPrice) > Number(data.sellingPrice) ? formatPrice(data.oldPrice) : null;
	const discount = oldPrice
		? Math.round(((Number(data.oldPrice) - Number(data.sellingPrice)) / Number(data.oldPrice)) * 100)
		: 0;
	const href = `/${data.slug}`;

	return (
		<article className={styles.card}>
			<div className={styles.media}>
				{image && (
					<Image
						src={image}
						alt={data.title}
						fill
						sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 260px"
						priority={priority}
						loading={priority ? undefined : 'lazy'}
						className={styles.img}
					/>
				)}
				<span className={`${styles.badge} ${data.status ? styles.badgeNew : styles.badgeUsed}`}>
					{data.status ? 'Sıfır' : 'İkinci El'}
				</span>
				{discount > 0 && <span className={styles.discount}>%{discount}</span>}
			</div>

			<div className={styles.body}>
				<p className={styles.brand}>{data.brand_id?.name}</p>
				<Heading className={styles.title}>
					<Link href={href} className={styles.link}>
						{data.name || data.title}
					</Link>
				</Heading>
				<dl className={styles.meta}>
					<div>
						<dt>OEM</dt>
						<dd>{data.oemNumber}</dd>
					</div>
					<div>
						<dt>Stok</dt>
						<dd>{data.stockCode}</dd>
					</div>
				</dl>

				<div className={styles.footer}>
					<p className={styles.price}>
						{oldPrice && (
							<del>
								<span className="visually-hidden">Eski fiyat: </span>
								{oldPrice}
							</del>
						)}
						<strong>{price ?? 'Fiyat sorun'}</strong>
					</p>
					<WhatsAppLink
						href={whatsappHref(`Merhaba! ${data.stockCode} stok kodlu ürününüz hakkında bilgi almak istiyorum.`)}
						target="_blank"
						rel="noopener noreferrer"
						className={styles.wa}
						aria-label={`${data.name || data.title} için WhatsApp ile sor`}
					>
						<FaWhatsapp aria-hidden="true" />
					</WhatsAppLink>
				</div>
			</div>
		</article>
	);
}

export default ProductCard;
