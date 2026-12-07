import Link from 'next/link';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import styles from './Pagination.module.css';

/**
 * Taranabilir sayfalama: her sayfa gerçek bir <a href> (Googlebot butonlara tıklamaz).
 * Sunucu bileşenidir; JS gerektirmez.
 */
function pageNumbers(current, total) {
	const delta = 2;
	const out = [1];
	const start = Math.max(2, current - delta);
	const end = Math.min(total - 1, current + delta);
	if (start > 2) out.push('…');
	for (let i = start; i <= end; i++) out.push(i);
	if (end < total - 1) out.push('…');
	if (total > 1) out.push(total);
	return out;
}

export default function Pagination({ basePath, currentPage, totalPages, total, limit }) {
	if (!totalPages || totalPages <= 1) return null;
	const href = (p) => (p > 1 ? `${basePath}?page=${p}` : basePath);
	const startItem = (currentPage - 1) * limit + 1;
	const endItem = Math.min(currentPage * limit, total);

	return (
		<div className={styles.wrapper}>
			<p className={styles.info}>
				<strong>
					{startItem}–{endItem}
				</strong>{' '}
				/ <strong>{total}</strong> ürün gösteriliyor
			</p>
			<nav aria-label="Sayfalama">
				<ul className={styles.list}>
					<li>
						{currentPage > 1 ? (
							<Link href={href(currentPage - 1)} className={styles.item} rel="prev" aria-label="Önceki sayfa">
								<FiChevronLeft aria-hidden="true" />
							</Link>
						) : (
							<span className={`${styles.item} ${styles.disabled}`} aria-hidden="true">
								<FiChevronLeft />
							</span>
						)}
					</li>
					{pageNumbers(currentPage, totalPages).map((p, i) =>
						p === '…' ? (
							<li key={`d${i}`} className={styles.hideSm}>
								<span className={`${styles.item} ${styles.dots}`}>…</span>
							</li>
						) : (
							<li key={p} className={p === currentPage ? undefined : styles.hideSm}>
								<Link
									href={href(p)}
									className={`${styles.item} ${p === currentPage ? styles.active : ''}`}
									aria-current={p === currentPage ? 'page' : undefined}
									aria-label={`Sayfa ${p}`}
								>
									{p}
								</Link>
							</li>
						)
					)}
					<li>
						{currentPage < totalPages ? (
							<Link href={href(currentPage + 1)} className={styles.item} rel="next" aria-label="Sonraki sayfa">
								<FiChevronRight aria-hidden="true" />
							</Link>
						) : (
							<span className={`${styles.item} ${styles.disabled}`} aria-hidden="true">
								<FiChevronRight />
							</span>
						)}
					</li>
				</ul>
			</nav>
		</div>
	);
}
