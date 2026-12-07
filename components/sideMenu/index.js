import Link from 'next/link';
import { FiChevronDown } from 'react-icons/fi';
import styles from './styles.module.css';

/**
 * Katalog kenar menüsü. Masaüstünde açık liste, mobilde katlanır (<details>, JS yok).
 * items: [{ _id, name, slug }], hrefFor: (item) => string, activeSlug
 */
export default function SideMenu({ title, items = [], hrefFor, activeSlug }) {
	if (!items.length) return null;
	const list = (
		<ul className={styles.list}>
			{items.map((item) => {
				const active = item.slug === activeSlug;
				return (
					<li key={item._id}>
						<Link
							href={hrefFor(item)}
							className={`${styles.link} ${active ? styles.active : ''}`}
							aria-current={active ? 'page' : undefined}
						>
							{item.name}
						</Link>
					</li>
				);
			})}
		</ul>
	);

	return (
		<aside className={styles.aside} aria-label={title}>
			<details className={styles.mobile}>
				<summary>
					{title} <FiChevronDown aria-hidden="true" />
				</summary>
				{list}
			</details>
			<div className={styles.desktop}>
				<h2 className={styles.title}>{title}</h2>
				{list}
			</div>
		</aside>
	);
}
