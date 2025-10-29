import '../styles/globals.css'
export const metadata = { title: 'Your Name • Portfolio' }
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 antialiased">
        {children}
      </body>
    </html>
  )
}
