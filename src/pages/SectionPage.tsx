interface SectionPageProps {
  title: string
}

function SectionPage({ title }: SectionPageProps) {
  return (
    <section>
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="mt-2 text-muted-foreground">This page is coming soon.</p>
    </section>
  )
}

export default SectionPage
