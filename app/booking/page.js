'use client'
import styles from '../booking/page.module.css'
import Link from 'next/link'
import { useState } from 'react';


export default function Booking() {

        
  const [formData, setFormData] = useState({
    nom: "",
    prenoms: "",
    numero: "",
    date: "",
    heure: "",
    personnes: ""
  });

  // Quand on écrit dans un champ
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Quand on envoie
  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `📌 *Nouvelle réservation*
    
Nom: ${formData.nom}
Prénoms: ${formData.prenoms}
Numéro: ${formData.numero}
Date: ${formData.date}
Heure: ${formData.heure}
Personnes: ${formData.personnes}`;

    const numeroWhatsApp = "22507000000"; // 

    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  return (
    <section className={styles.form_section}>
      <form className={styles.form_container} onSubmit={handleSubmit}>
        
        <h2 className={styles.form_title}>Réservation</h2>

        <input
          type="text"
          name="nom"
          placeholder="Nom"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="prenoms"
          placeholder="Prénoms"
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="numero"
          placeholder="Numéro"
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="date"
          onChange={handleChange}
          required
        />

        <input
          type="time"
          name="heure"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="personnes"
          placeholder="Nombre de personnes"
          onChange={handleChange}
          required
        />

        <button type="submit">Réserver via WhatsApp</button>

      </form>
    </section>
  );
    
}