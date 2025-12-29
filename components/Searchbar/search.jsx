"use client";
import styles from "../Searchbar/searchbar.module.css";

export default function SearchBar({ search, setSearch }) {
  return (
    <div className={styles.search}>
      <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-4 h-4"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
          />
        </svg>
      </div>

      <input
        type="text"
        placeholder="e.g. Product Designer"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className={`${styles.SearchBar} pl-10`}
      />
    </div>
  );
}
