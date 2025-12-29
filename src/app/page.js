'use client'
import React from 'react'
import Hero from '../../components/Hero/hero'
import  Jobs  from '../../components/Jobs-sec/job'
import Side from '../../components/sidebar/Side'
import styles from './home.module.css'
import { useState } from "react";

const Homepage = () => {
  const [search, setSearch] = useState("");
  return (
    <>
    <Hero search={search} setSearch={setSearch} />
    <div className={styles.lay}>
      <Jobs search={search} />
      <Side/>
    </div>
    </>
  )
}

export default Homepage