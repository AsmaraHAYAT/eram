import { PRODUCTS, type Product } from '../../../data/products'
import Link from 'next/link'

type Params = { params: { slug: string } }

// simple recommendation scoring on server side
function scoreProduct(target: Product, candidate: Product) {
  if (target.id === candidate.id) return -Infinity
  let score = 0

  // same category: +3
  if (target.category === candidate.category) score += 3

  // price proximity: smaller diff => higher score (max +2)
  const priceDiff = Math.abs(target.price - candidate.price)
  const priceScore = Math.max(0, 2 - Math.floor(priceDiff / 50)) // coarse bins
  score += priceScore

  // tag overlap: +1 per shared tag
  const sharedTags = target.tags.filter(t => candidate.tags.includes(t)).length
  score += sharedTags

  return score
}

function recommend(product: Product, all: Product[], count = 4) {
  const scored = all.map(p => ({ p, s: scoreProduct(product, p) }))
  scored.sort((a, b) => b.s - a.s)
  return scored.slice(0, count).map(x => x.p)
}

export default function ProductPage({ params }: Params) {
  const slug = params.slug
  const product = PRODUCTS.find(p => p.slug === slug)
  if (!product) {
    return <div>Product not found</div>
  }

  const recommendations = recommend(product, PRODUCTS, 4)

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 bg-white rounded shadow p-6">
        <img src={product.image} alt={product.name} className="w-full h-80 object-cover rounded" />
        <h1 className="text-2xl font-bold mt-4">{product.name}</h1>
        <p className="text-indigo-600 font-bold">${product.price}</p>
        <p className="mt-3 text-gray-700">{product.description}</p>

        <div className="mt-4">
          <h4 className="font-semibold">Tags:</h4>
          <div className="flex gap-2 mt-2 flex-wrap">
            {product.tags.map(t => <span key={t} className="text-sm bg-gray-100 px-2 py-1 rounded">{t}</span>)}
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button className="px-4 py-2 bg-green-600 text-white rounded">Add to cart</button>
          <button
            className="px-4 py-2 bg-gray-200 rounded"
            onClick={() => { /* placeholder for wishlist or server action */ }}
          >
            Save
          </button>
        </div>
      </div>

      <aside className="bg-white rounded shadow p-4">
        <h3 className="font-semibold mb-3">Recommended for you</h3>
        <div className="space-y-3">
          {recommendations.map(r => (
            <div key={r.id} className="flex gap-3 items-center">
              <img src={r.image} alt={r.name} className="w-16 h-12 object-cover rounded" />
              <div>
                <Link href={`/products/${r.slug}`} className="font-medium text-indigo-700 hover:underline">{r.name}</Link>
                <div className="text-sm text-gray-600">${r.price} • {r.category}</div>
                <div className="text-xs text-gray-500">Score: {scoreProduct(product, r)}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-xs text-gray-500">
          <p>
            Recommendation logic: same category (+3), price proximity (up to +2), tag overlap (+1 per tag).
            The displayed “Score” explains why the item is suggested.
          </p>
        </div>
      </aside>
    </div>
  )
}
