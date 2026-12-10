interface SectionPageProps {
  title: string
}

function SectionPage({ title }: SectionPageProps) {
  return (
    <section>
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="mt-2 text-muted-foreground">This page is coming soon.</p>
    </section>
  )
}

export default SectionPage
