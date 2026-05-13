'use client'

import { useState } from 'react'
import S from './page.module.scss'
import { ShareModal } from '../components/ShareModal/ShareModal'
import { WalletsInfoModal } from '../components/WalletsInfoModal/WalletsInfoModal'
import Image from 'next/image'

const INVITED_COUNT = 10
const ACTIVE_COUNT = 7
const REFERRAL_LINK = 'https://t.me/ViDiPayBot?start=31'

type ActiveTab = 'program' | 'friends' | 'history'

const REWARD_ITEMS = [
	{ text: 'Ваш друг пополнил личную виртуальную карту', amount: '+ 1$' },
	{
		text: 'Ваш друг оформил пакет данных для eSim от 10GB в любую страну',
		amount: '+ 2$',
	},
	{
		text: 'Ваш друг внёс ежемесячный платёж по обслуживанию виртуальной карты',
		amount: '+ 2$',
	},
	{
		text: 'Ваш друг оформил ежемесячную подписку Travel за 10$ или 599⭐',
		amount: '+ 3$',
	},
	{
		text: 'Ваш друг выполнил условия подписки Travel для бесплатного обслуживания сервиса',
		amount: '+ 10$',
	},
] as const

export default function GamePage() {
	const [activeTab, setActiveTab] = useState<ActiveTab>('program')
	const [isShareOpen, setIsShareOpen] = useState(false)
	const [isWalletsInfoOpen, setIsWalletsInfoOpen] = useState(false)

	function handleCopyLink(): void {
		navigator.clipboard.writeText(REFERRAL_LINK).catch(() => {})
	}

	return (
		<div className={S.screen}>
			<div className={S.scrollContent}>
				<div className={S.referralCard}>
					<div className={S.cardTopWrapper}>
						<span className={S.cardLabel}>Реферальный счёт</span>
						<span className={S.cardBalance}>1 467 $</span>
					</div>
					<button className={S.transferButton} onClick={() => {}}>
						<Image
							src='/assets/arrow_alt_top.svg'
							alt=''
							width={24}
							height={24}
						/>
						Перевести
					</button>
				</div>

				<div className={S.linkBlock}>
					<span className={S.linkLabel}>Индивидуальная ссылка</span>
					<div className={S.linkRow}>
						<div className={S.linkInput}>
							<Image src='/assets/link.svg' alt='' width={24} height={24} />
							<span className={S.linkText}>{REFERRAL_LINK}</span>
							<button
								className={S.copyButton}
								onClick={handleCopyLink}
								aria-label='Скопировать ссылку'
							>
								<Image src='/assets/copy.svg' alt='' width={24} height={24} />
							</button>
						</div>
						<button
							className={S.qrIconButton}
							onClick={() => setIsShareOpen(true)}
							aria-label='Показать QR код'
						>
							<Image src='/assets/qr_code.svg' alt='' width={24} height={24} />
						</button>
					</div>
				</div>

				<button className={S.inviteButton} onClick={() => setIsShareOpen(true)}>
					Пригласить друзей
				</button>

				<div className={S.statsRow}>
					<div className={S.statBlock}>
						<span className={S.statBlockLabel}>Приглашенные</span>
						<span className={S.statBlockLabel}>{INVITED_COUNT}</span>
					</div>
					<div className={S.statBlock}>
						<span className={`${S.statBlockValue} ${S.statBlockValueActive}`}>
							Активные
						</span>
						<span className={`${S.statBlockValue} ${S.statBlockValueActive}`}>
							{ACTIVE_COUNT}
						</span>
					</div>
				</div>

				<div className={S.tabsContainer}>
					<button
						className={`${S.tabPill} ${activeTab === 'program' ? S.tabPillActive : ''}`}
						onClick={() => setActiveTab('program')}
					>
						Программа
					</button>
					<button
						className={`${S.tabPill} ${activeTab === 'friends' ? S.tabPillActive : ''}`}
						onClick={() => setActiveTab('friends')}
					>
						Друзья
					</button>
					<button
						className={`${S.tabPill} ${activeTab === 'history' ? S.tabPillActive : ''}`}
						onClick={() => setActiveTab('history')}
					>
						Истории
					</button>
				</div>

				{activeTab === 'program' && (
					<div className={S.rewardsCard}>
						<div className={S.rewardsCardTopTexts}>
							<p className={S.rewardsSectionTitle}>
								Приглашайте друзей за денежные вознаграждения
							</p>
							<p className={S.rewardsSubtitle}>
								Засчитываются только активные друзья
							</p>
						</div>

						<div className={S.rewardsCardWrapper}>
							{REWARD_ITEMS.map(item => (
								<div className={S.rewardItem} key={item.text}>
									<p className={S.rewardText}>{item.text}</p>
									<div className={S.rewardRight}>
										<span className={S.rewardLabel}>Вы получите</span>
										<span className={S.rewardAmount}>{item.amount}</span>
									</div>
								</div>
							))}
						</div>
					</div>
				)}

				{activeTab === 'friends' && (
					<div className={S.emptyTab}>Список друзей появится здесь</div>
				)}

				{activeTab === 'history' && (
					<div className={S.emptyTab}>История появится здесь</div>
				)}

				<p className={S.legalText}>
					Соблюдайте условия <a href='#'>«Лицензионного соглашения»</a> на
					использование товарного знака «ViDi» в рамках реферальной программы
				</p>
				<button
					className={S.transferButton}
					onClick={() => setIsWalletsInfoOpen(true)}
				>
					Важная информация
				</button>
			</div>

			<ShareModal isOpen={isShareOpen} onClose={() => setIsShareOpen(false)} />
			<WalletsInfoModal
				isOpen={isWalletsInfoOpen}
				onClose={() => setIsWalletsInfoOpen(false)}
			/>
		</div>
	)
}
