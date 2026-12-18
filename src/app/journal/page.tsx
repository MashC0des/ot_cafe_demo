import { JOURNAL_POSTS } from "@/data/cafeData";

export default function JournalPage() {
  return (
    <main className="min-h-screen bg-[#FAF5EB] pt-28 pb-24 px-6 sm:px-10">
      <div className="mx-auto max-w-4xl space-y-14">
        <div className="border-b border-[#14231B]/15 pb-8">
          <h1
            style={{ fontFamily: "var(--font-display)" }}
            className="text-5xl sm:text-6xl font-bold text-[#173F2D]"
          >
            SCHMUCKS NOTES
          </h1>
          <p className="mt-3 text-sm text-[#14231B]/75">
            Morning takeaways, house specials, and Saturday-only Tiramisu.
          </p>
        </div>

        <div className="divide-y divide-[#14231B]/15">
          {JOURNAL_POSTS.map((post) => (
            <article key={post.id} className="py-10 first:pt-0 space-y-4">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#173F2D]/65">
                <span className="font-bold text-[#173F2D]">{post.category}</span>
                <span>·</span>
                <span>{post.date}</span>
              </div>
              <h2
                style={{ fontFamily: "var(--font-display)" }}
                className="text-2xl sm:text-4xl font-bold text-[#173F2D]"
              >
                {post.title}
              </h2>
              <p className="text-base font-medium text-[#14231B]/80">
                {post.excerpt}
              </p>
              <div className="space-y-3 pt-2 text-[15px] leading-relaxed text-[#14231B]/85">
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
