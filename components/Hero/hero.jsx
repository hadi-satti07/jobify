'use client'
import React from 'react'
import SearchBar from '../Searchbar/search'
import styles from '../Hero/hero.module.css'
import LocationDropdown from '../Location/location'

const Hero = ({ search, setSearch }) => {
  return (
    <section className={styles.Hero}>
        <div className={styles.main}>
            <div className={styles.sec}>
                <p>Job Title / Keywords</p>
                <SearchBar search={search} setSearch={setSearch} />
            </div>
            <div className={styles.sec}>
                <p>Location</p>
                <LocationDropdown/>
            </div>
            <div className={styles.but}>
                <button>Search Jobs</button>
            </div>
        </div>
    </section>
  )
}

export default Hero
