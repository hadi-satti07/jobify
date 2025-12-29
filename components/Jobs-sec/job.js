import React from "react";
import styles from "./job.module.css";
import { jobs } from "../../src/data/jobs";

const Jobs = ({ search }) => {
  // 🔹 FILTER LOGIC (new)
  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className={styles.wrapper}>
      <div className={styles.grid}>
        {filteredJobs.map((job) => (
          <div className={styles.card} key={job.id}>
            <h3 className={styles.title}>{job.title}</h3>

            <p className={styles.company}>
              {job.company} • {job.location}
            </p>

            <span className={styles.badge}>{job.type}</span>

            <p className={styles.salary}>{job.salary}</p>

            <a href="#" className={styles.link}>
              View Details →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Jobs;
