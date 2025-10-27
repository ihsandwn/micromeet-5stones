import './globals.css'

export const metadata = {
  title: 'Medical Consultation Chat',
  description: 'Doctor-patient conversation with AI-powered medical record generation',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}