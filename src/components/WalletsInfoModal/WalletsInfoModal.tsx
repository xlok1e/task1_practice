'use client'

import { Sheet } from 'react-modal-sheet'
import styles from './style.module.scss'
import Image from 'next/image'

interface WalletsInfoModalProps {
	isOpen: boolean
	onClose: () => void
}

const INFO_ITEMS = [
	{
		icon: 'card' as const,
		text: 'Пополняйте заранее виртуальную карту перед путешествиями',
	},
	{
		icon: 'warning' as const,
		text: 'Баланс USD Кошелька ≠ Баланс Виртуальной карты',
	},
	{
		icon: 'person' as const,
		text: 'Для онлайн платежей используйте свое Firstname и Lastname, как в загранпаспорте',
	},
] as const

function InfoIcon({ type }: { type: 'card' | 'warning' | 'person' }) {
	if (type === 'card') {
		return <Image src='/assets/card.svg' alt='' width={24} height={24} />
	}
	if (type === 'warning') {
		return (
			<Image src='/assets/status_warning.svg' alt='' width={24} height={24} />
		)
	}
	return <Image src='/assets/user.svg' alt='' width={24} height={24} />
}

export function WalletsInfoModal({ isOpen, onClose }: WalletsInfoModalProps) {
	return (
		<Sheet isOpen={isOpen} onClose={onClose} detent='content-height'>
			<Sheet.Container className={styles.container}>
				<Sheet.Header className={styles.header} />
				<Sheet.Content>
					<div className={styles.content}>
						<h2 className={styles.title}>Важная информация</h2>

						<ul className={styles.list}>
							{INFO_ITEMS.map(item => (
								<li key={item.text} className={styles.item}>
									<div className={styles.iconWrapper}>
										<InfoIcon type={item.icon} />
									</div>
									<p className={styles.itemText}>{item.text}</p>
								</li>
							))}
						</ul>

						<button className={styles.closeButton} onClick={onClose}>
							Закрыть
						</button>
					</div>
				</Sheet.Content>
			</Sheet.Container>
			<Sheet.Backdrop onTap={onClose} className={styles.backdrop} />
		</Sheet>
	)
}
