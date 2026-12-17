import { JOURNAL_POSTS } from "@/data/cafeData";

export default function JournalPage() {
  return (
    <main className="min-h-screen bg-white pt-28 pb-24 px-6 sm:px-10">
      <div className="mx-auto max-w-4xl space-y-14">
        <div className="border-b border-black/10 pb-8">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#B51A1A] mb-2">
            Journal
          </p>
          <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.035em] text-[#111111]">
            Club Notes
          </h1>
          <p className="mt-3 text-sm text-[#555555]">
            Stories from the bar, Reading Room evenings, and Coffee, Remixed.
          </p>
        </div>

        <div className="space-y-12 divide-y divide-black/10">
          {JOURNAL_POSTS.map((post) => (
            <article key={post.id} className="pt-12 first:pt-0 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#B51A1A]">
                <span>{post.category}</span>
                <span className="text-[#666666]">·</span>
                <span className="text-[#666666]">{post.date}</span>
                <span className="text-[#666666]">·</span>
                <span className="text-[#666666]">{post.readTime}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-normal tracking-[-0.025em] text-[#111111]">
                {post.title}
              </h2>
              <p className="text-base text-[#555555]">
                {post.excerpt}
              </p>
              <div className="space-y-3 pt-2 text-[15px] leading-relaxed text-[#222222]">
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
