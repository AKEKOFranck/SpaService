'use client'
import styles from '../Navigation/Navigation.module.css'
import Link from 'next/link'
import { RiHome9Line } from "react-icons/ri";
import { FaQuestionCircle } from "react-icons/fa";
import { GiRotaryPhone } from "react-icons/gi";
import { MdDesignServices } from "react-icons/md";


export default function Navigation() {
  const dataNav = [
    {
      id:1,
      ico:<RiHome9Line />,
      title:"Accueil",
      url:"/"
    },

    {
      id:2,
      ico:<MdDesignServices />,
      title:"Services",
      url:"/skills"
    },

    {
      id:3,
      ico:<FaQuestionCircle />,
      title:"Infos",
      url:"/about"
    },

    {
      id:4,
      ico:<GiRotaryPhone />,
      title:"Réserver",
      url:"/booking"
    },
  ]
    return(
        <header className={styles.header}>
          {dataNav.map((N) => (
            <Link href={N.url} className={styles.navItem} key={N.id}>
              <p className={styles.ico}> {N.ico} </p>
              <p className={styles.tilte}> {N.title} </p>
           </Link>
          ))}
        </header>
    )
}
