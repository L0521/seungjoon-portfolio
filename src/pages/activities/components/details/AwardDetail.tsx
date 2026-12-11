import { FaExternalLinkAlt } from "react-icons/fa";
import type { Award, AwardPhoto } from "../../../../types/about.types";
import AwardBadge from "../AwardBadge";

function AwardImage({ src, caption }: AwardPhoto) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-gray-200 bg-white only:col-span-full">
      <img
        src={src}
        alt={caption}
        loading="lazy"
        decoding="async"
        className="max-h-96 w-full bg-gray-50 object-contain"
      />
      <figcaption className="px-4 py-3 text-sm text-gray-600">{caption}</figcaption>
    </figure>
  );
}

export default function AwardDetail({ award }: { award: Award }) {
  return (
    <article className="@container flex flex-col gap-9 break-keep pb-4">
      <div>
        <header className="border-b border-stone-200 pb-5">
          <div className="mb-3 flex flex-wrap items-center gap-3 text-sm">
            <AwardBadge title={award.title} className="gap-2 px-3 font-bold" />
            <time
              dateTime={award.date.replaceAll(".", "-")}
              className="text-gray-500"
            >
              {award.date}
            </time>
          </div>
          <h2 className="text-2xl font-bold leading-snug text-gray-900 md:text-3xl">
            {award.event}
          </h2>
          <p className="mt-3 leading-relaxed text-gray-600">{award.summary}</p>
        </header>

        <div className="divide-y divide-stone-200 border-b border-stone-200">
          {award.sections.map(({ title, body, photo }) => (
            <section
              key={title}
              className="grid gap-2 py-5 @lg:grid-cols-[9rem_minmax(0,1fr)] @lg:gap-6"
            >
              <h3 className="font-bold leading-relaxed text-gray-900">{title}</h3>
              <div>
                <p className="leading-relaxed text-gray-700">{body}</p>
                {photo && (
                  <div className="mt-4 max-w-md">
                    <AwardImage {...photo} />
                  </div>
                )}
              </div>
            </section>
          ))}
        </div>
      </div>

      {award.images && (
        <section>
          <h3 className="mb-4 text-xl font-bold text-gray-900">
            {award.imagesHeading ?? "관련 이미지"}
          </h3>
          <div className="grid gap-4 @lg:grid-cols-2">
            {award.images.map((photo) => (
              <AwardImage key={photo.src} {...photo} />
            ))}
          </div>
        </section>
      )}
      {award.sources && (
        <section>
          <h3 className="mb-4 text-xl font-bold text-gray-900">
            공식 수상 자료
          </h3>
          <ul className="grid gap-3 @lg:grid-cols-2">
            {award.sources.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full items-center justify-between gap-3 rounded-xl border border-stone-200 px-4 py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-amber-500"
                >
                  {label}
                  <FaExternalLinkAlt aria-hidden="true" className="shrink-0 text-xs text-gray-500" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
