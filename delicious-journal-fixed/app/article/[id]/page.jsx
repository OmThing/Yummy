import FlavorRadar from '@/components/FlavorRadar'

export default function ArticlePage() {
  return (
    <article className="prose max-w-none">
      <h1 className="font-serif">
        Critical Temperature Thresholds of the Maillard Reaction in Sous-vide Beef
      </h1>
      <p className="text-sm text-gray-500">
        Flavor Engineering Institute · Delicious Journal
      </p>

      <section>
        <h2>Abstract</h2>
        <p>
          This paper explores the thermodynamic boundaries of Maillard reactions
          under low-temperature cooking conditions.
        </p>
      </section>

      <section>
        <h2>Results & Discussion</h2>
        <FlavorRadar />
      </section>
    </article>
  )
}
