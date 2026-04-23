import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <main className={styles.page}>
      <h2 className={styles.title}>
        SpaService
      </h2>

      <div className={styles.desc}>
        Au cœur de Abidjan, notre institut de bien-être vous propose massages et soins du corps dans un cadre calme et apaisant.

Nous vous offrons des moments de détente avec des soins adaptés à vos besoins : relaxation, énergie et beauté. Laissez-vous choyer et profitez d’une vraie pause de bien-être.
      </div>

      <div className={styles.choose}>
        <Link href= "/skills" className={styles.link}>
        Services
        </Link>

        <Link href= "/booking" className={styles.link}>
        Réserver
        </Link>
      </div>
    </main>
  );
}
