import { useContext } from 'react'
import { Link, Navigate } from 'react-router'
import { ContactDetailContext } from '../Context/ContactDetailContext'
import { obtenerColorAvatar, obtenerIniciales } from '../utils/contactVisuals'
import './ContactDetailScreen.css'

export default function ContactDetailScreen() {
    const { contact_selected } = useContext(ContactDetailContext)

    if (!contact_selected) {
        return <Navigate to="/home" replace />
    }

    return (
        <section className="profile">
            <header className="profile__header">
                <Link className="profile__back" to={`/contact/${contact_selected.id}`}>
                    <span aria-hidden="true">←</span> Volver al chat
                </Link>
                <h2 className="profile__title">Perfil</h2>
            </header>

            <div className="profile__content">
                <div
                    className="profile__avatar"
                    style={{ backgroundColor: obtenerColorAvatar(contact_selected.nombre) }}
                    aria-hidden="true"
                >
                    {obtenerIniciales(contact_selected.nombre)}
                </div>

                <h1 className="profile__name">{contact_selected.nombre}</h1>
                <p className="profile__estado">{contact_selected.estado}</p>

                <dl className="profile__info">
                    <div className="profile__info-row">
                        <dt>Última conexión</dt>
                        <dd>{contact_selected.ultima_conexion}</dd>
                    </div>
                    <div className="profile__info-row">
                        <dt>Mensajes en la conversación</dt>
                        <dd>{contact_selected.mensajes.length}</dd>
                    </div>
                </dl>
            </div>
        </section>
    )
}
