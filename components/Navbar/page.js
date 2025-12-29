import React from 'react'
import styles from '../../components/Navbar/navbar.module.css'

const Navbar = () => {
  return (
    <div className={styles.Navbar}>
        <div className={styles.logo}>
            <p>Jobify</p>
        </div>

        <div className={styles.navlink}>
            <p><a>Home</a></p>
            <p><a>Jobs</a></p>
            <p><a>About</a></p>
            <p><a>Login</a></p>
        </div>

    </div>
  )
}

export default Navbar