import { getTechIconColor } from "../data/techColors";
import { TECH_ICONS } from "../data/techIcons";

export default function TechChip({ name }: { name: string }) {
  const Icon = TECH_ICONS[name];

  return (
    <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700">
      {Icon && (
        <Icon
          aria-hidden="true"
          className={`shrink-0 text-[15px] ${getTechIconColor(name)}`}
        />
      )}
      <span className="min-w-0 wrap-break-word">{name}</span>
    </span>
  );
}
