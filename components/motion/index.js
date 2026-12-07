'use client';

/**
 * framer-motion yardımcıları.
 * - LazyMotion + domAnimation: yalnızca gereken özellikler yüklenir (~15 KB yerine tam paket değil).
 * - MotionConfig reducedMotion="user": işletim sistemindeki "hareketi azalt" tercihine uyar.
 * - Reveal yalnızca transform + opacity anime eder (layout kaydırmaz, CLS üretmez).
 *   İçerik SSR HTML'inde her zaman vardır; arama motorları metni görür.
 */
import { LazyMotion, MotionConfig, domAnimation, m } from 'framer-motion';

export function MotionProvider({ children }) {
	return (
		<LazyMotion features={domAnimation} strict>
			<MotionConfig reducedMotion="user">{children}</MotionConfig>
		</LazyMotion>
	);
}

const EASE = [0.22, 1, 0.36, 1];

export function Reveal({ children, delay = 0, y = 24, as = 'div', className, ...rest }) {
	const Tag = m[as] ?? m.div;
	return (
		<Tag
			className={className}
			initial={{ opacity: 0, y }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: '0px 0px -10% 0px' }}
			transition={{ duration: 0.5, ease: EASE, delay }}
			{...rest}
		>
			{children}
		</Tag>
	);
}

const staggerParent = {
	hidden: {},
	show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

const staggerChild = {
	hidden: { opacity: 0, y: 18, scale: 0.98 },
	show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: EASE } },
};

export function Stagger({ children, as = 'div', className, ...rest }) {
	const Tag = m[as] ?? m.div;
	return (
		<Tag
			className={className}
			variants={staggerParent}
			initial="hidden"
			whileInView="show"
			viewport={{ once: true, margin: '0px 0px -8% 0px' }}
			{...rest}
		>
			{children}
		</Tag>
	);
}

export function StaggerItem({ children, as = 'div', className, ...rest }) {
	const Tag = m[as] ?? m.div;
	return (
		<Tag className={className} variants={staggerChild} {...rest}>
			{children}
		</Tag>
	);
}

export { m };
