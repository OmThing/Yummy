import ArticleCard from '@/components/ArticleCard'

export default function HomePage() {
  return (
    <>
      <section className="mb-16">
        <div className="h-[360px] bg-gray-300 flex items-end p-8">
          <div className="bg-white/90 p-6 max-w-xl">
            <h2 className="font-serif text-3xl mb-2">
              Thermodynamic Analysis of Steak Searing
            </h2>
            <p className="text-sm text-gray-600">
              Flavor Physics Laboratory · Peer Reviewed
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="font-serif text-2xl mb-6">Latest Research</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ArticleCard />
          <ArticleCard />
          <ArticleCard />
        </div>
      </section>
    </>
  )
}
