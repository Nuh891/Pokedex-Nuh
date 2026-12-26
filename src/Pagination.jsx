

const buttonStyle =
  "rounded-lg bg-slate-600 px-4 py-2 font-semibold text-white enabled:hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600";

export default function Pagination({ page, pageCount, onPageChange }) {
  return (
    <nav
      aria-label="Pokémon pages"
      className="flex flex-wrap items-center justify-center gap-4"
    >
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className={buttonStyle}
      >
        Previous
      </button>

      <p aria-live="polite" className="font-semibold">
        Page {page} of {pageCount}
      </p>

      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page === pageCount}
        className={buttonStyle}
      >
        Next
      </button>
    </nav>
  );
}