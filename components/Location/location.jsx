"use client";
import { useState, useRef, useEffect } from "react";
import styles from '../Location/location.module.css'

export default function LocationDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const countries = ["Pakistan", "USA", "UK", "Canada", "Germany", "Australia"];

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={styles.button}
      >
        {/* Inline SVG icon */}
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
            d="M12 11c1.5-1.5 2-3 2-5a4 4 0 10-8 0c0 2 0.5 3.5 2 5m0 0v6m0 0h-3m3 0h3"
          />
        </svg>
        <span> All Location</span>
      </button>

      {open && (
        <div className="absolute top-12 left-0 w-48 bg-white border rounded-lg shadow-lg z-50">
          {countries.map((country) => (
            <div
              key={country}
              onClick={() => setOpen(false)}
              className="px-2 py-2 text-2 cursor-pointer hover:bg-blue-600 "
            >
              {country}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
