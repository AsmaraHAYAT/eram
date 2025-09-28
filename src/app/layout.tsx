import Link from 'next/link'
import './globals.css'

export const metadata = {
  title: 'SmartShop',
  description: 'Demo e-commerce with smart product recommendations'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <header className="bg-indigo-600 text-white">
          <div className="container mx-auto flex items-center justify-between p-4">
            <h1 className="text-xl font-bold">SmartShop</h1>
            <nav className="space-x-4">
              <Link href="/" className="hover:underline">Home</Link>
              <Link href="/products" className="hover:underline">Products</Link>
              <Link href="/about" className="hover:underline">About</Link>
              <Link href="/contact" className="hover:underline">Contact</Link>
            </nav>
          </div>
        </header>

        <main className="flex-1 container mx-auto p-6">{children}</main>

        <footer className="bg-indigo-600 text-white text-center p-4">
          © {new Date().getFullYear()} SmartShop — demo with recommendations
        </footer>
      </body>
    </html>
  )
}
