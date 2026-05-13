import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.scss'

const interSans = Inter({
	variable: '--font-inter',
	subsets: ['latin'],
})

export const metadata: Metadata = {
	title: 'ViDiPay — Game',
	description: 'Referral module',
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang='ru'>
			<body className={interSans.variable}>{children}</body>
		</html>
	)
}
