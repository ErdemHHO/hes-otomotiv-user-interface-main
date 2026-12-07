import Link from 'next/link';
import SearchForm from '@/components/searchForm';

export const metadata = { title: 'Sayfa Bulunamadı', robots: { index: false } };

export default function NotFound() {
	return (
		<main className="status-page">
			<p className="eyebrow">Hata 404</p>
			<h1>Sayfa bulunamadı</h1>
			<p style={{ color: 'var(--hes-muted)', maxWidth: '48ch', margin: 0 }}>
				Aradığınız sayfa kaldırılmış ya da taşınmış olabilir. Parçanızı OEM numarasıyla arayabilirsiniz.
			</p>
			<div style={{ width: 'min(100%, 460px)' }}>
				<SearchForm variant="nav" />
			</div>
			<Link href="/" className="btn-hes">
				Anasayfaya Dön
			</Link>
		</main>
	);
}
