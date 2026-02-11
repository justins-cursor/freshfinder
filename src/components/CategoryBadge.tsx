const categoryStyles: Record<string, string> = {
  Produce: "badge-produce",
  "Baked Goods": "badge-baked-goods",
  Dairy: "badge-dairy",
  Meat: "badge-meat",
  Seafood: "badge-seafood",
  Flowers: "badge-flowers",
  "Prepared Foods": "badge-prepared-foods",
  Beverages: "badge-beverages",
  Specialty: "badge-specialty",
};

export function CategoryBadge({ category }: { category: string }) {
  const className = categoryStyles[category] || "badge-specialty";
  return (
    <span
      className={`${className} inline-block px-3 py-1 rounded-full text-xs font-semibold`}
    >
      {category}
    </span>
  );
}
