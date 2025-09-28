import Link from 'next/link'
import { PRODUCTS } from '../data/products'

export default function Home() {
  const featured = PRODUCTS.slice(0, 3)
  return (
    <div>
      <section className="text-center mb-8">
        <h2 className="text-4xl font-bold">SmartShop</h2>
        <p className="mt-2 text-gray-700 max-w-2xl mx-auto">
          A minimal e-commerce demo that shows smart, explainable product recommendations
          based on category, price range and tag similarity.
        </p>
        <Link href="/products" className="inline-block mt-4 px-4 py-2 bg-indigo-600 text-white rounded">
          Browse Products
        </Link>
      </section>

      <section>
        <h3 className="text-2xl font-semibold mb-4">Featured</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {featured.map(p => (
            <div key={p.id} className="bg-white rounded shadow p-4">
              <img src={p.image} alt={p.name} className="w-50 h-40 object-cover rounded" />
              <h4 className="mt-3 font-semibold">{p.name}</h4>
              <p className="text-indigo-600 font-bold">${p.price}</p>
              <Link href={`/products/${p.slug}`} className="text-sm mt-2 inline-block text-indigo-700 hover:underline">
                View
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
