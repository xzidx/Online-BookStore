import { categories } from "../data/books"

function BookFilters({
  search,
  setSearch,
  category,
  setCategory,
  sort,
  setSort,
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_200px_200px]">

      {/* Search */}
      <input
        type="text"
        placeholder="Search books or authors..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-lg border border-stone-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-stone-500 sm:col-span-2 lg:col-span-1"
      />

      {/* Category */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full rounded-lg border border-stone-200 bg-white px-4 py-3 text-sm outline-none focus:border-stone-500"
      >
        {categories.map((item) => (
          <option key={item} value={item}>
            {item === "All" ? "All Categories" : item}
          </option>
        ))}
      </select>

      {/* Sort */}
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="w-full rounded-lg border border-stone-200 bg-white px-4 py-3 text-sm outline-none focus:border-stone-500"
      >
        <option value="default">Default Sorting</option>
        <option value="price-low">Price: Low to High</option>
        <option value="price-high">Price: High to Low</option>
        <option value="rating">Highest Rated</option>
        <option value="name">Name: A to Z</option>
      </select>

    </div>
  )
}

export default BookFilters