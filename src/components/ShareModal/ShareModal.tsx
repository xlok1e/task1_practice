'use client'

import { Sheet } from 'react-modal-sheet'
import { QRCode } from 'react-qrcode-logo'
import styles from './style.module.scss'
import Image from 'next/image'

const REFERRAL_URL = 'https://t.me/ViDiPayBot?start=31'

const SHARE_TEXT = `ViDiPay открывает горизонты ... Все для комфортных путешествий:
- Global eSim в 150+ странах
- Virtual Card с выгодным курсом
- USDT платежи по QR SBP
Подключайся, зови друзей — путешествуй выгодно!`

interface ShareModalProps {
	isOpen: boolean
	onClose: () => void
}

async function handleShare(): Promise<void> {
	if (!navigator.share) return
	await navigator.share({ title: REFERRAL_URL, text: SHARE_TEXT })
}

export function ShareModal({ isOpen, onClose }: ShareModalProps) {
	return (
		<Sheet isOpen={isOpen} onClose={onClose} detent='content-height'>
			<Sheet.Container className={styles.container}>
				<Sheet.Header className={styles.header} />
				<Sheet.Content>
					<div className={styles.content}>
						<div className={styles.contentTop}>
							<div className={styles.brandRow}>
								<Image src='/assets/logo.svg' alt='' width={40} height={40} />
								<span className={styles.brandTitle}>
									Путешествуйте с комфортом
								</span>
							</div>

							<p className={styles.subtitle}>
								От 20$ за каждого активного друга
							</p>
						</div>

						<div className={styles.qrWrapper}>
							<div className={styles.qrContainer}>
								<QRCode
									value={REFERRAL_URL}
									size={200}
									qrStyle='fluid'
									fgColor='#4482FF'
									bgColor='#ffffff'
									eyeRadius={[
										{ outer: 10, inner: 4 },
										{ outer: 10, inner: 4 },
										{ outer: 10, inner: 4 },
									]}
								/>
								<div className={styles.qrCenterBadge}>
									<Image
										src='/assets/logo.svg'
										alt='ViDi'
										width={32}
										height={32}
									/>
								</div>
							</div>
						</div>

						<p className={styles.scanHint}>Отсканируйте QR код</p>

						<button className={styles.shareButton} onClick={handleShare}>
							Поделиться
						</button>
					</div>
				</Sheet.Content>
			</Sheet.Container>
			<Sheet.Backdrop onTap={onClose} className={styles.backdrop} />
		</Sheet>
	)
}
