import styles from "./page.module.css";
import Link from "next/link";
import { RiTimerFill } from "react-icons/ri";
import { FaPhoneSquare } from "react-icons/fa";
import { FaMapLocationDot } from "react-icons/fa6";
import { MdOutgoingMail } from "react-icons/md";

export default function Home() {
  const dataAbout = [
   {
    "id": 1,
    "title": "À propos",
    "text": [
      "Bienvenue dans votre havre de paix au cœur de Abidjan.",
      "Notre spa est un espace dédié au bien-être, à la détente et",
      "à la revitalisation du corps et de l’esprit.",
      "Inspirés par les traditions africaines et les techniques modernes,",
      "nous vous offrons une expérience sensorielle unique."
    ]
  },
  {
    "id": 2,
    "title": "Notre mission",
    "text": [
      "Offrir à chaque client un moment d’évasion loin du stress quotidien.",
      "Nous croyons que le bien-être est essentiel pour un équilibre de vie sain.",
      "Notre objectif est de vous reconnecter à vous-même à travers des soins de qualité.",
      "Chaque visite est pensée pour vous apporter relaxation, énergie et sérénité."
    ]
  },
  {
    "id": 3,
    "title": "Notre expertise",
    "text": [
      "Une équipe de professionnels qualifiés à votre écoute.",
      "Des soins personnalisés adaptés à vos besoins et à votre peau.",
      "Massages relaxants, soins du visage et rituels bien-être complets.",
      "Nous utilisons des produits naturels pour garantir efficacité et douceur."
    ]
  }
  ]

   const dataInfo1 = [

     {

     id:1,
      name:"Nos horaires",
      ico: <RiTimerFill />,
    openingHours: [
    {
      "day": "Lundi",
      "open": "09:00",
      "close": "20:00"
    },
    {
      "day": "Mardi",
      "open": "09:00",
      "close": "20:00"
    },
    {
      "day": "Mercredi",
      "open": "09:00",
      "close": "20:00"
    },
    {
      "day": "Jeudi",
      "open": "09:00",
      "close": "20:00"
    },
    {
      "day": "Vendredi",
      "open": "09:00",
      "close": "21:00"
    },
    {
      "day": "Samedi",
      "open": "10:00",
      "close": "21:00"
    },
    {
      "day": "Dimanche",
      "open": "11:00",
      "close": "18:00"
    }
  ]
}
]
  const dataInfo2 = [
    {
      id:1,
      name:"Contacts",
      ico:<FaPhoneSquare />,
      subtitle:"tel",
      url:"tel:+2250700000000",
      ico2:<MdOutgoingMail />,
      subtitle2:"Mail",
      url2:"mailto:contact@tonspa.com"
    },
     {
      id:2,
      name:"Lieux",
      ico:<FaMapLocationDot />,
      subtitle:"Localisation",
      url:"https://maps.app.goo.gl/roubmetTcDSu9cjA8",
    }
  ]
  return (
    <main className={styles.page}>

      
     



      {dataAbout.map((about) =>(
        <section className={styles.container} key={about.id}>
          <h2 className={styles.title}> {about.title} </h2>
          
            <ul className={styles.text}>
              {about.text.map((A,idx) =>(
                <li key={idx}> {A} </li>
              ))}
            </ul>
        
        </section>
      ))}
       

          <section className={styles.content}> 
          {dataInfo1.map((hours) =>(
         <div className={styles.box}  key={hours.id} >
    <div className={styles.desc}>
      <ul>
        {hours.openingHours.map((items, idx) =>(
         <li key={items.day}>
  <strong>{items.day}</strong>
  <span>{items.open} - {items.close}</span>
</li>
        ))}
      </ul>
    </div>
    <div className={styles.name}>
      {hours.name}
    </div>
  </div>
   ))}

   {dataInfo2.map((cont) =>(
    <div className={styles.box} key={cont.id}>
    <div className={styles.desc}>
      <a href={cont.url} className={styles.info}>
        <div className={styles.info_ico}>
          {cont.ico}
        </div> 
         <div className={styles.info_subtitle}>
          {cont.subtitle}
         </div> 
      </a>

        <a href={cont.url2} className={styles.info}>
        <div className={styles.info_ico}>
            {cont.ico2} 
        </div> 
          
          
         <div className={styles.info_subtitle}>
          {cont.subtitle2}
         </div> 
          
      </a>
    </div>
    <div className={styles.name}>
      {cont.name}
    </div>
  </div>
   ))}
        </section>

    </main>
  );
}
