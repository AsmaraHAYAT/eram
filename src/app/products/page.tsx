import Link from 'next/link'
import { PRODUCTS } from '../../data/products'

export default function ProductsPage() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-4">Products</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {PRODUCTS.map((p) => (
          <div key={p.id} className="bg-white rounded shadow p-4">
            <img src={p.image} alt={p.name} className="w-full h-49 object-cover rounded" />
            <h3 className="mt-3 font-semibold">{p.name}</h3>
            <p className="text-gray-600">{p.category}</p>
            <p className="text-indigo-600 font-bold">${p.price}</p>
            <Link href={`/products/${p.slug}`} className="inline-block mt-2 text-indigo-700 hover:underline">
              View details
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
