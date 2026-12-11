import { FaExternalLinkAlt, FaFilePdf } from "react-icons/fa";

export default function ActivityDocuments({
  documents,
}: {
  documents: { href: string; label: string }[];
}) {
  return (
    <section className="@container">
      <h3 className="mb-4 border-l-4 border-blue-500 pl-3 text-xl font-bold text-gray-900">
        활동 증빙
      </h3>
      <ul className="grid gap-3 @lg:grid-cols-2">
        {documents.map(({ href, label }) => (
          <li key={href}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} PDF 열기 (새 탭)`}
              className="flex h-full items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-800 transition-colors hover:border-blue-200 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-blue-500"
            >
              <FaFilePdf aria-hidden="true" className="shrink-0 text-blue-600" />
              <span className="flex-1">{label}</span>
              <FaExternalLinkAlt aria-hidden="true" className="shrink-0 text-xs text-gray-500" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
