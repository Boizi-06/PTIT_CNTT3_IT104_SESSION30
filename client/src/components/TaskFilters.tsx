export default function TaskFilters({
  filter,
  setFilter,
}: {
  filter: "all" | "done" | "active";
  setFilter: (f: any) => void;
}) {
  return (
    <div className="filters-card">
      <button
        className={filter === "all" ? "filter-btn active" : "filter-btn"}
        onClick={() => setFilter("all")}
      >
        Tất cả
      </button>
      <button
        className={filter === "done" ? "filter-btn active" : "filter-btn"}
        onClick={() => setFilter("done")}
      >
        Hoàn thành
      </button>
      <button
        className={filter === "active" ? "filter-btn active" : "filter-btn"}
        onClick={() => setFilter("active")}
      >
        Đang thực hiện
      </button>
    </div>
  );
}
