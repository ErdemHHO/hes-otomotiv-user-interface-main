import { FaWhatsapp } from 'react-icons/fa';
import { FiPhoneCall, FiTruck, FiShield, FiMapPin } from 'react-icons/fi';
import WhatsAppLink from '@/components/WhatsAppLink';
import { CONTACT, whatsappHref } from '@/lib/site';
import styles from './styles.module.css';

function formatPrice(value) {
	const n = Number(value);
	if (value === undefined || value === null || Number.isNaN(n)) return null;
	return `${n.toLocaleString('tr-TR')} ₺`;
}

export default function ProductDetailInfo({ data }) {
	const price = formatPrice(data.sellingPrice);
	const oldPrice = Number(data.oldPrice) > Number(data.sellingPrice) ? formatPrice(data.oldPrice) : null;
	const unit = data.salesFormat === true ? 'Adet' : 'Takım';
	const inStock = typeof data.stock === 'number' ? data.stock > 0 : true;

	return (
		<div className={styles.panel}>
			<div className={styles.badges}>
				<span className={data.status ? styles.badgeNew : styles.badgeUsed}>{data.status ? 'Sıfır' : 'İkinci El'}</span>
				<span className={inStock ? styles.badgeStock : styles.badgeOut}>{inStock ? 'Stokta' : 'Stokta yok'}</span>
				{data.brand_id?.name && <span className={styles.badgeBrand}>{data.brand_id.name}</span>}
			</div>

			<h1 className={styles.title}>{data.title}</h1>

			<div className={styles.priceRow}>
				<p className={styles.price}>
					{oldPrice && (
						<del>
							<span className="visually-hidden">Eski fiyat: </span>
							{oldPrice}
						</del>
					)}
					<strong>{price ?? 'Fiyat için sorun'}</strong>
				</p>
				<span className={styles.unit}>{unit} fiyatıdır</span>
			</div>

			<dl className={styles.specs}>
				<div>
					<dt>OEM Numarası</dt>
					<dd>{data.oemNumber}</dd>
				</div>
				<div>
					<dt>Stok Kodu</dt>
					<dd>{data.stockCode}</dd>
				</div>
				<div>
					<dt>Marka</dt>
					<dd>{data.brand_id?.name ?? '—'}</dd>
				</div>
				<div>
					<dt>Durum</dt>
					<dd>{data.status ? 'Sıfır' : 'İkinci El'}</dd>
				</div>
				<div>
					<dt>Satış Türü</dt>
					<dd>{unit}</dd>
				</div>
			</dl>

			<div className={styles.ctas}>
				<WhatsAppLink
					href={whatsappHref(`Merhaba! ${data.stockCode} stok kodlu ürününüz hakkında bilgi almak istiyorum.`)}
					target="_blank"
					rel="noopener noreferrer"
					className="btn-hes btn-hes--wa btn-hes--block"
				>
					<FaWhatsapp aria-hidden="true" /> WhatsApp ile Sipariş / Bilgi
				</WhatsAppLink>
				<a href={CONTACT.phoneMobileHref} className="btn-hes btn-hes--outline btn-hes--block">
					<FiPhoneCall aria-hidden="true" /> Hemen Ara
				</a>
			</div>

			<ul className={styles.perks}>
				<li>
					<FiTruck aria-hidden="true" />
					<span>
						<strong>Aynı gün kargo.</strong> Resmi tatiller dışında 16:00&apos;ya kadar verilen siparişler aynı gün
						anlaşmalı kargoya indirimli olarak teslim edilir.
					</span>
				</li>
				<li>
					<FiShield aria-hidden="true" />
					<span>
						<strong>Doğru parça garantisi için</strong> şasi numaranızı paylaşın; OEM uyumunu sizin için kontrol
						edelim.
					</span>
				</li>
				<li>
					<FiMapPin aria-hidden="true" />
					<span>
						<strong>Mağaza:</strong> {CONTACT.streetAddress}, {CONTACT.locality} / {CONTACT.region}
					</span>
				</li>
			</ul>

			<section className={styles.desc} aria-labelledby="urun-aciklama">
				<h2 id="urun-aciklama">Ürün Açıklaması</h2>
				<p>
					<strong>{data.title}</strong> – OEM numarası <strong>{data.oemNumber}</strong>.{' '}
					{data.brand_id?.name ? `${data.brand_id.name} marka, ` : ''}
					{data.status ? 'sıfır' : 'ikinci el'} BMW / MINI yedek parçasıdır ve {unit.toLocaleLowerCase('tr-TR')}{' '}
					olarak satılır. Aracınıza uygunluğunu OEM numarasıyla veya şasi numaranızla teyit edebilirsiniz.
				</p>
			</section>
		</div>
	);
}
