type CategoryFilterProps = {
  categories: string[];
  selectedCategories: string[];
  onToggle: (category: string) => void;
  onClear: () => void;
};

export function CategoryFilter({
  categories,
  selectedCategories,
  onToggle,
  onClear,
}: CategoryFilterProps) {
  const label =
    selectedCategories.length === 0
      ? "All categories"
      : selectedCategories.join(", ");

  return (
    <div className="mb-6 flex items-start gap-3">
      <details className="relative w-56">
        <summary className="cursor-pointer truncate rounded border border-gray-300 px-3 py-2 text-sm first-letter:uppercase">
          {label}
        </summary>
        <div className="absolute z-10 mt-1 w-full rounded border border-gray-300 bg-background p-2 shadow">
          {categories.map((category) => (
            <label
              key={category}
              className="flex cursor-pointer items-center gap-2 p-1 text-sm"
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() => onToggle(category)}
              />
              <span className="block first-letter:uppercase">{category}</span>
            </label>
          ))}
        </div>
      </details>
      <button
        type="button"
        onClick={onClear}
        className="cursor-pointer rounded border border-gray-300 px-3 py-2 text-sm"
      >
        Clear filters
      </button>
    </div>
  );
}
