'use client';

import { useRouter } from 'next/navigation';
import { useId, useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import styles from './styles.module.css';

/**
 * Ortak ürün arama formu.
 * action="/arama" + name="q": JS yüklenmeden de çalışır (progressive enhancement).
 */
export default function SearchForm({ variant = 'nav', autoFocus = false, onSubmitted, defaultValue = '' }) {
	const router = useRouter();
	const [query, setQuery] = useState(defaultValue);
	const id = useId();

	function handleSubmit(e) {
		e.preventDefault();
		const q = query.trim();
		if (!q) return;
		router.push(`/arama?q=${encodeURIComponent(q)}`);
		onSubmitted?.();
	}

	return (
		<form
			action="/arama"
			method="get"
			role="search"
			onSubmit={handleSubmit}
			className={`${styles.form} ${styles[variant] ?? ''}`}
		>
			<label htmlFor={id} className="visually-hidden">
				OEM numarası veya ürün adı ile ara
			</label>
			<FiSearch className={styles.icon} aria-hidden="true" />
			<input
				id={id}
				name="q"
				type="search"
				inputMode="search"
				autoComplete="off"
				enterKeyHint="search"
				autoFocus={autoFocus}
				placeholder={variant === 'hero' ? 'OEM no veya parça adı – örn. 11517644809' : 'OEM no / parça ara'}
				value={query}
				onChange={(e) => setQuery(e.target.value)}
				className={styles.input}
			/>
			<button type="submit" className={styles.button}>
				Ara
			</button>
		</form>
	);
}
