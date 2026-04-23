'use client'
import styles from '../skills/page.module.css'
import Link from 'next/link'

export default  function Skills() {
   
    const dataSkills1 = [
        {
            id:1,
            name:"Massage",
            slug:"massages",
        },

        {
            id:2,
            name:"Soins du visage",
            slug:"soins-visage",
        },

        {
            id:3,
            name:"Soins du corps",
            slug:"soins-corps",
        },
    ]

     const dataSkills2 = [
        {
            id:1,
            name:"Hammam",
            slug:"hammam",
        },

        {
            id:2,
            name:"soins rapides",
            slug:"soins-rapides",
        },
    ]
    
    return(
        <main className={styles.page}>
            <h2 className={styles.title}>
                Decouvrer nos services
            </h2>
            <section className={styles.content}>
                {dataSkills1.map((data) =>(
                    <Link key={data.id} href={`/skills/${data.slug}`}  className={styles.box}>
                        {data.name}
                    </Link>
                ))}
            </section>
            <section className={styles.content}>
                {dataSkills2.map((data) =>(
                    <Link key={data.id} href={`/skills/${data.slug}`}  className={styles.box}>
                        {data.name}
                    </Link>
                ))}
            </section>
        </main>
    )
}