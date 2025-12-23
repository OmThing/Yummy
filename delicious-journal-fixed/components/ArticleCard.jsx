import Link from 'next/link'

export default function ArticleCard() {
  return (
    <div className="bg-white shadow-sm hover:shadow-md transition p-4">
      <div className="h-40 bg-gray-200 mb-4" />
      <h4 className="font-serif text-lg mb-1">
        Flavor Compound Evolution in Slow Cooking
      </h4>
      <p className="text-xs text-gray-500">
        Thermal Gastronomy Lab
      </p>
      <p className="text-sm mt-2 line-clamp-3">
        A systematic investigation into prolonged thermal exposure and umami synthesis.
      </p>
      <Link href="/article/1" className="inline-block mt-3 text-accentRed text-sm">
        阅读更多 →
      </Link>
    </div>
  )
}
