import React, { useState } from 'react'
import ContactList from '../ContactList/ContactList'
import whatsappLogo from '../../assets/whatsapp-logo.svg'
import './Sidebar.css'

export default function Sidebar() {
  //Texto que el usuario va escribiendo en el buscador
  const [busqueda, setBusqueda] = useState('')

  return (
    <aside className="sidebar">
        <h1 className="sidebar__title">
            <img className="sidebar__logo" src={whatsappLogo} alt="WhatsApp" />
            WhatsApp Web
        </h1>
        <div className="sidebar__search">
            <input
                type="search"
                className="sidebar__search-input"
                placeholder="Buscar contactos por nombre"
                aria-label="Buscar contactos por nombre"
                value={busqueda}
                onChange={(evento) => setBusqueda(evento.target.value)}
            />
        </div>
        <div className="sidebar__contacts">
            {/* Le pasamos el texto buscado para que ContactList filtre por nombre */}
            <ContactList filtroNombre={busqueda}/>
        </div>
    </aside>
  )
}
