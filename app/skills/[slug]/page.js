import styles from './page.module.css'
import data from '@/lib/data/services.json'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  return data.map((item) => ({
    slug: item.slug,
  }));
}

export default async function SkillsDetails({ params }) {
    const { slug } = await params

    const serviceCategory = data.find(item => item.slug === slug)

    if (!serviceCategory) {
        return notFound()
    }

    return (
        <section className={styles.page}>
                <h2 className={styles.title}>
                Decouvrer nos services
            </h2>

            <div className={styles.container}>
                {serviceCategory.services.map((service) =>(
                    <div className={styles.content} key={service.id}>
                         <h2>{service.title}</h2>
                    <p>{service.price} FCFA - {service.duration} min</p>

                    <ul>
                        {service.feature.map((f, index) => (
                            <li key={index}>{f}</li>
                        ))}
                    </ul>
                    </div>
                ))}
            </div>
        </section>
    )
}