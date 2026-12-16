import Markdown from '../Markdown'

export default function LegalPage({ title, updated, content }: { title: string; updated: string; content: string }) {
  return (
    <>
      <header className="on-dark bg-ink text-paper">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-16 pb-10 md:pt-20 md:pb-12">
          <h1 className="heading text-[2.4rem] sm:text-[3.2rem]">{title}</h1>
          <p className="text-fog mt-4">Last updated {updated}</p>
        </div>
      </header>
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-12 md:py-16">
        <Markdown content={content} />
      </div>
    </>
  )
}
