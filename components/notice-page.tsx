import Link from "next/link";

export function NoticePage({ title, body, links }: { title: string; body: string; links: { t: string; href: string }[] }) {
  return (
    <section className="a-up glass stitch flex flex-col items-center gap-2.5 rounded-[20px] px-6 py-16 text-center">
      <span className="relative z-[2] text-prx">
        <svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16v-4M12 8h.01" />
        </svg>
      </span>
      <h1 className="relative z-[2] m-0 mt-2 text-[22px] text-tx1">{title}</h1>
      <p className="relative z-[2] m-0 max-w-[440px] text-pretty text-tx2">{body}</p>
      <div className="relative z-[2] mt-3 flex flex-wrap justify-center gap-2.5">
        {links.map((l) => (
          <Link key={l.href} href={l.href}
            className="inline-flex h-[38px] items-center rounded-[10px] border border-bd2 bg-menu px-4 text-[14px] font-medium text-tx1 no-underline transition-colors hover:bg-sf3 hover:no-underline">
            {l.t}
          </Link>
        ))}
      </div>
    </section>
  );
}
