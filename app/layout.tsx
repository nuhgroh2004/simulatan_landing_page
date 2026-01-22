import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'SIMULTAN - Simulasi Ujian Masuk Perguruan Tinggi Negeri',
  description: 'Persiapkan dirimu menghadapi ujian masuk PTN dengan SIMULTAN. Rasakan atmosfer ujian sebenarnya sebelum hari penentuan.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
