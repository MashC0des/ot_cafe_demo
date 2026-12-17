import { JOURNAL_POSTS } from "@/data/cafeData";

export default function JournalPage() {
  return (
    <main className="min-h-screen bg-[#F6F6F4] pt-28 pb-24 px-6 sm:px-10 md:px-14">
      <div className="mx-auto max-w-4xl space-y-14">
        <div className="border-b border-[#121213]/12 pb-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.035em] text-[#121213]">
            Club Notes.
          </h1>
          <p className="mt-3 text-sm text-[#5C5E64]">
            Stories from the bar, Reading Room evenings, and Coffee, Remixed.
          </p>
        </div>

        <div className="space-y-12 divide-y divide-[#121213]/12">
          {JOURNAL_POSTS.map((post) => (
            <article key={post.id} className="pt-12 first:pt-0 space-y-4">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.08em] uppercase text-[#B51A1A]">
                <span>{post.category}</span>
                <span className="text-[#5C5E64]">·</span>
                <span className="text-[#5C5E64]">{post.date}</span>
                <span className="text-[#5C5E64]">·</span>
                <span className="text-[#5C5E64]">{post.readTime}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-normal tracking-[-0.025em] text-[#121213]">
                {post.title}
              </h2>
              <p className="text-lg text-[#5C5E64]">
                {post.excerpt}
              </p>
              <div className="space-y-3 pt-2 text-[15px] leading-relaxed text-[#121213]/85">
                {post.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
