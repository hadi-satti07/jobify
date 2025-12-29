"use client";
import React from "react";
import styles from "./side.module.css";

const Filters = () => {
  return (
    <aside className={styles.filters}>
      <h3 className={styles.heading}>Filters</h3>

      {/* Job Type */}
      <div className={styles.section}>
        <h4>Job Type</h4>
        <label>
          <input type="checkbox" /> Full Time
        </label>
        <label>
          <input type="checkbox" /> Part Time
        </label>
        <label>
          <input type="checkbox" /> Internship
        </label>
      </div>

      {/* Location */}
      <div className={styles.section}>
        <h4>Location</h4>
        <label>
          <input type="checkbox" /> Remote
        </label>
        <label>
          <input type="checkbox" /> San Francisco
        </label>
        <label>
          <input type="checkbox" /> New York
        </label>
        <label>
          <input type="checkbox" /> Austin
        </label>
      </div>

      {/* Salary */}
      <div className={styles.section}>
        <h4>Salary Range</h4>
        <label>
          <input type="checkbox" /> $0 - $50k
        </label>
        <label>
          <input type="checkbox" /> $50k - $100k
        </label>
        <label>
          <input type="checkbox" /> $100k - $150k
        </label>
        <label>
          <input type="checkbox" /> $150k+
        </label>
      </div>
    </aside>
  );
};

export default Filters;
