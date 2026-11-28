import { useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Play, X } from "lucide-react";

const videos = [
  {
    id: "LgFGlkEzgIY",
    title: "Highlights of the TAGIP GTH Competition 2026",
    label: "Competition highlights",
  },
  {
    id: "IXnihqP-6C8",
    title: "TAGIP GTH Competition Highlights 2",
    label: "More highlights",
  },
  {
    id: "QmM3zuTnDZ4",
    title: "TAGIP GTH 2026",
    label: "YouTube short",
  },
] as const;

type Video = (typeof videos)[number];

const thumbnail = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
const fallbackThumbnail = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
const embedUrl = (id: string) =>
  `https://www.youtube.com/embed/${id}?autoplay=1&playsinline=1&rel=0`;

export function VideoShowcase() {
  const [active, setActive] = useState<Video | null>(null);

  return (
    <section className="bg-accent/40 py-24 sm:py-32" aria-labelledby="videos-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--flame)]">
            Stories in motion
          </span>
          <h2
            id="videos-heading"
            className="mt-3 text-balance text-4xl font-extrabold tracking-tight sm:text-5xl"
          >
            See the impact. Hear the excitement.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Watch highlights from the Girl Talent Hunt Competition and the moments shaping our
            girls.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {videos.map((video, i) => (
            <button
              key={video.id}
              type="button"
              onClick={() => setActive(video)}
              aria-label={`Play ${video.title}`}
              className="group overflow-hidden rounded-3xl border border-border bg-card text-left shadow-sm transition hover:-translate-y-1 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="relative aspect-video overflow-hidden bg-[color:var(--royal-deep)]">
                <img
                  src={thumbnail(video.id)}
                  alt={`YouTube thumbnail for ${video.title}`}
                  loading={i === 0 ? "eager" : "lazy"}
                  onError={(event) => {
                    const image = event.currentTarget;
                    const fallback = fallbackThumbnail(video.id);
                    if (!image.src.endsWith(fallback)) image.src = fallback;
                  }}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span
                  className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute inset-0 grid place-items-center" aria-hidden="true">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-gradient-flame text-white shadow-elevated ring-2 ring-white/40 transition group-hover:scale-110">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </span>
                </span>
              </div>
              <div className="p-6">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--flame)]">
                  {video.label}
                </div>
                <h3 className="mt-2 text-lg font-bold leading-snug">{video.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">Tap to play right here</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <DialogPrimitive.Root
        open={active !== null}
        onOpenChange={(open) => {
          if (!open) setActive(null);
        }}
      >
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
          <DialogPrimitive.Content className="fixed left-1/2 top-1/2 z-[70] w-[calc(100vw-2rem)] max-w-5xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl bg-black shadow-elevated focus:outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95">
            <DialogPrimitive.Title className="sr-only">
              {active?.title ?? "FARGEF video"}
            </DialogPrimitive.Title>
            <DialogPrimitive.Description className="sr-only">
              Playing the YouTube video directly on this page. Press Escape to close.
            </DialogPrimitive.Description>
            <div className="aspect-video w-full">
              {active && (
                <iframe
                  key={active.id}
                  src={embedUrl(active.id)}
                  title={active.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              )}
            </div>
            <DialogPrimitive.Close
              aria-label="Close video"
              className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-black/60 text-white ring-1 ring-white/30 transition hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="h-5 w-5" />
            </DialogPrimitive.Close>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </section>
  );
}
