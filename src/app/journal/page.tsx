import { JOURNAL_POSTS } from "@/data/cafeData";

export default function JournalPage() {
  return (
    <main className="min-h-screen bg-[#FAF5EB] pt-28 pb-24 px-6 sm:px-10">
      <div className="mx-auto max-w-4xl space-y-14">
        <div className="border-b-2 border-[#14231B] pb-8">
          <span className="inline-block rounded-full bg-[#173F2D] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F7C6D0] mb-3">
            @getschmucked
          </span>
          <h1
            style={{ fontFamily: "var(--font-display)" }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#173F2D]"
          >
            SCHMUCKS NOTES
          </h1>
          <p className="mt-3 text-sm text-[#14231B]/75">
            Morning takeaways, house specials, and Saturday-only Tiramisu.
          </p>
        </div>

        <div className="space-y-8">
          {JOURNAL_POSTS.map((post) => (
            <article
              key={post.id}
              className="rounded-[2rem] border-2 border-[#14231B] bg-white p-7 sm:p-9 shadow-[6px_6px_0px_#173F2D] space-y-4"
            >
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs font-semibold text-[#173F2D]">
                <span className="rounded-full bg-[#F7C6D0] px-3 py-0.5">
                  {post.category}
                </span>
                <span className="text-[#14231B]/60">{post.date}</span>
                <span className="text-[#14231B]/60">· {post.readTime}</span>
              </div>
              <h2
                style={{ fontFamily: "var(--font-display)" }}
                className="text-2xl sm:text-3xl font-bold text-[#173F2D]"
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
