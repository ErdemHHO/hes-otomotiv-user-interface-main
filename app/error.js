'use client';

import Link from 'next/link';

export default function Error({ reset }) {
	return (
		<main className="status-page">
			<p className="eyebrow">Bir sorun oluştu</p>
			<h2>Sayfa yüklenemedi</h2>
			<p style={{ color: 'var(--hes-muted)', margin: 0 }}>Lütfen tekrar deneyin ya da bizi arayın.</p>
			<div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
				<button type="button" className="btn-hes" onClick={() => reset()}>
					Tekrar Dene
				</button>
				<Link href="/" className="btn-hes btn-hes--outline">
					Anasayfa
				</Link>
			</div>
		</main>
	);
}
