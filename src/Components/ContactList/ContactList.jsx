import React, { useContext } from 'react'
import { ContactContext } from '../../Context/ContactContext'
import { NavLink } from 'react-router'

/*
Normaliza un texto para compararlo sin importar mayusculas ni acentos.
Ej: "María" -> "maria"
*/
function normalizarTexto(texto) {
    return texto
        .toString()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim()
}

export default function ContactList({ filtroNombre = '' }) {

    /* 
    Cuando consumimos el contexto mediante useContext(Context)
    la funcion nos retornara el "value" prop del <Context.Provider></.Provider>

    En este caso result es igual a providerValues en ContactContext
    */
    //Consumimos el estado global de ContactContext
    const result = useContext(ContactContext)

    //Utilizamos especificamente la lista de contactos
    const contacts = result.contacts

    //Texto que se esta buscando, ya normalizado para comparar
    const busquedaNormalizada = normalizarTexto(filtroNombre)

    //Filtramos por nombre mientras el usuario escribe
    const contactosFiltrados = busquedaNormalizada === ''
        ? contacts
        : contacts.filter((contact) =>
            normalizarTexto(contact.nombre).includes(busquedaNormalizada)
        )

    //Si la lista de contactos esta vacia dar x mensaje
    if(contacts.length === 0){
        return <span>No hay contactos agregados</span>
    }

    //Si hay contactos pero ninguno coincide con la busqueda
    if(contactosFiltrados.length === 0){
        return <span>No se encontraron contactos</span>
    }

    //SINO
    //Generamos una lista de contactos JSX (tarjetas)
    const contactListJSX = []

    //Por cada contacto vamos llenando la lista de tarjetas 
    for(const contact of contactosFiltrados){
        const ultimo_mensaje = contact.mensajes.length > 0
            ? contact.mensajes[contact.mensajes.length - 1].contenido
            : 'Sin mensajes'

        contactListJSX.push(
            //Usamos el id del contacto como clave unica de cada tarjeta (React pide esto)
            //NavLink agrega aria-current="page" al contacto activo
            <NavLink key={contact.id} to={'/contact/' + contact.id}>
                <h2>{contact.nombre}</h2>
                <p>{ultimo_mensaje}</p>
                <div>{contact.ultima_conexion}</div>
            </NavLink>
        )
    }
    //Renderizamos
    return (
        <div>
            {contactListJSX}
        </div>
    )
}
