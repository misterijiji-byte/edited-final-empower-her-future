import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CalendarDays } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { getNewsPost } from "@/data/news-posts";

export const Route = createFileRoute("/news/$postSlug")({
  head: ({ params }) => {
    const post = getNewsPost(params.postSlug);
    return {
      meta: post
        ? [
            { title: `${post.title} — FARGEF` },
            { name: "description", content: post.excerpt },
            { property: "og:title", content: post.title },
            { property: "og:description", content: post.excerpt },
            { property: "og:image", content: post.image },
          ]
        : [{ title: "Post not found — FARGEF" }],
    };
  },
  component: NewsPostPage,
});

function NewsPostPage() {
  const { postSlug } = Route.useParams();
  const post = getNewsPost(postSlug);
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    const update = () => setCurrent(api.selectedScrollSnap());
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  if (!post) {
    return (
      <section className="bg-gradient-brand pt-40 pb-24 text-center text-white">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <h1 className="text-4xl font-extrabold sm:text-5xl">This story could not be found.</h1>
          <Link
            to="/news"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[color:var(--royal)]"
          >
            <ArrowLeft className="h-4 w-4" /> Back to News &amp; Updates
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="bg-gradient-brand pt-32 pb-14 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/news"
            className="inline-flex items-center gap-2 text-sm font-medium text-white/80 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> News &amp; Updates
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em]">
            <span className="rounded-full bg-white/15 px-3 py-1">{post.tag}</span>
            <span className="inline-flex items-center gap-1.5 text-white/85">
              <CalendarDays className="h-3.5 w-3.5" /> {post.date}
            </span>
          </div>
          <h1 className="mt-4 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
            {post.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/85">{post.excerpt}</p>
        </div>
      </section>

      <section className="bg-[color:var(--royal-deep)] py-10" aria-label="Event photos">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Carousel setApi={setApi} opts={{ loop: true }} className="relative">
            <CarouselContent>
              {post.images.map((src, i) => (
                <CarouselItem key={src}>
                  <figure className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-black/40 sm:aspect-[16/10]">
                    <img
                      src={src}
                      alt={`Empower Her 3.0 event photo ${i + 1} of ${post.images.length}`}
                      loading={i === 0 ? "eager" : "lazy"}
                      className="h-full w-full object-contain"
                    />
                    <figcaption className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                      {i + 1} / {post.images.length}
                    </figcaption>
                  </figure>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2 h-10 w-10 border-white/30 bg-black/50 text-white hover:bg-black/70 hover:text-white sm:left-4" />
            <CarouselNext className="right-2 h-10 w-10 border-white/30 bg-black/50 text-white hover:bg-black/70 hover:text-white sm:right-4" />
          </Carousel>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-2" aria-label="Choose a photo">
            {post.images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => api?.scrollTo(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={current === i ? "true" : undefined}
                className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg transition ${
                  current === i
                    ? "ring-2 ring-white"
                    : "opacity-60 ring-1 ring-white/20 hover:opacity-100"
                }`}
              >
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {post.blocks.map((block, i) => {
            if (block.type === "dateline") {
              return (
                <p
                  key={i}
                  className="text-xs font-bold uppercase tracking-[0.18em] text-[color:var(--flame)]"
                >
                  {block.text}
                </p>
              );
            }
            if (block.type === "stats") {
              return (
                <div key={i} className="mt-8 grid gap-4 sm:grid-cols-3">
                  {block.items.map((stat) => (
                    <div key={stat.label} className="rounded-3xl border border-border bg-card p-6">
                      <div className="text-3xl font-extrabold tracking-tight text-[color:var(--royal)] sm:text-4xl">
                        {stat.value}
                      </div>
                      <div className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground sm:text-sm">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              );
            }
            if (block.type === "list") {
              return (
                <ul key={i} className="mt-5 space-y-2">
                  {block.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-lg leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--flame)]" />
                      {item}
                    </li>
                  ))}
                </ul>
              );
            }
            if (block.type === "heading") {
              return (
                <h2
                  key={i}
                  className="mt-12 text-2xl font-extrabold tracking-tight sm:text-3xl first:mt-0"
                >
                  {block.text}
                </h2>
              );
            }
            if (block.type === "lead") {
              return (
                <p key={i} className="text-xl leading-relaxed text-foreground sm:text-2xl">
                  {block.text}
                </p>
              );
            }
            if (block.type === "winners") {
              return (
                <div
                  key={i}
                  className="mt-6 overflow-hidden rounded-3xl border border-border bg-card"
                >
                  <div className="bg-gradient-brand px-5 py-4 text-white">
                    <h3 className="text-lg font-extrabold">The seven champions</h3>
                  </div>
                  <ul className="divide-y divide-border">
                    {block.items.map((item) => (
                      <li
                        key={item.category}
                        className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <span className="text-xs font-bold uppercase tracking-[0.14em] text-[color:var(--flame)]">
                          {item.category}
                        </span>
                        <span className="font-semibold">{item.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            }
            if (block.type === "quote") {
              return (
                <blockquote
                  key={i}
                  className="mt-12 border-l-4 border-[color:var(--flame)] pl-6 text-xl font-semibold leading-relaxed text-[color:var(--royal)] sm:text-2xl"
                >
                  {block.text}
                </blockquote>
              );
            }
            return (
              <p key={i} className="mt-5 text-lg leading-relaxed text-muted-foreground">
                {block.text}
              </p>
            );
          })}

          <div className="mt-14 border-t border-border pt-8">
            <Link
              to="/news"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--royal)]"
            >
              <ArrowLeft className="h-4 w-4" /> Back to all updates
            </Link>
          </div>
        </article>
      </section>
    </>
  );
}
