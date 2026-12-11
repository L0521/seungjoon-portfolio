import { FaTrophy } from "react-icons/fa";

export default function AwardBadge({
  title,
  className,
}: {
  title: string;
  className: string;
}) {
  const color =
    title === "최우수상"
      ? "bg-amber-50 text-amber-800"
      : "bg-gray-100 text-gray-700";

  return (
    <span
      className={`inline-flex items-center rounded-full py-1 ${color} ${className}`}
    >
      <FaTrophy aria-hidden="true" />
      {title}
    </span>
  );
}
