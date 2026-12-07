import ProductCard from '@/components/productCard';
import { Reveal } from '@/components/motion';

/**
 * Her kart kendi görünürlüğüyle animasyonlanır (48 ürünlük sayfalarda uzun stagger zinciri olmaz).
 * Satır içi küçük gecikme (i % 4) dalga etkisi verir.
 */
export default function ProductGrid({ products = [], priorityCount = 0, emptyText = 'Bu kategoride henüz ürün bulunmuyor.' }) {
	if (!products.length) {
		return (
			<p className="card-panel" style={{ textAlign: 'center', color: 'var(--hes-muted)' }}>
				{emptyText}
			</p>
		);
	}
	return (
		<ul className="product-grid">
			{products.map((product, i) => (
				<Reveal as="li" key={product._id} y={16} delay={(i % 4) * 0.05}>
					<ProductCard data={product} priority={i < priorityCount} />
				</Reveal>
			))}
		</ul>
	);
}
