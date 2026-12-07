import Link from 'next/link';
import { FiChevronRight } from 'react-icons/fi';
import { SITE_URL, buildBreadcrumbJsonLd } from '@/lib/seo';
import styles from './styles.module.css';

/**
 * İç sayfa başlığı: görünür breadcrumb + BreadcrumbList JSON-LD + tek H1.
 * crumbs: [{ name, href }] — Ana Sayfa otomatik eklenir, son öğe mevcut sayfadır.
 */
export default function PageHeader({ title, eyebrow, lead, crumbs = [], children }) {
	const items = [{ name: 'Ana Sayfa', href: '/' }, ...crumbs];
	return (
		<section className={styles.header}>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(
						buildBreadcrumbJsonLd(items.map((c) => ({ name: c.name, url: `${SITE_URL}${c.href === '/' ? '' : c.href}` })))
					),
				}}
			/>
			<div className={`shell ${styles.inner}`}>
				<nav aria-label="Sayfa konumu">
					<ol className={styles.crumbs}>
						{items.map((c, i) => {
							const last = i === items.length - 1;
							return (
								<li key={c.href}>
									{last ? (
										<span aria-current="page">{c.name}</span>
									) : (
										<>
											<Link href={c.href}>{c.name}</Link>
											<FiChevronRight aria-hidden="true" />
										</>
									)}
								</li>
							);
						})}
					</ol>
				</nav>
				{eyebrow && <p className="eyebrow">{eyebrow}</p>}
				<h1 className={styles.title}>{title}</h1>
				{lead && <p className={styles.lead}>{lead}</p>}
				{children}
			</div>
		</section>
	);
}
