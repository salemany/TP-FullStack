import { useContext, useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { ContactContext } from '../../Context/ContactContext'
import { obtenerColorAvatar, obtenerIniciales } from '../../utils/contactVisuals'
import './Chat.css'

/* Extrae la hora de un texto como "Hoy a las 15:30" */
function extraerHora(fecha = '') {
    const coincidencia = String(fecha).match(/(\d{1,2}:\d{2})/)
    return coincidencia ? coincidencia[1] : fecha
}

function etiquetaEstado(estado) {
    if (estado === 'VISTO') return 'Visto'
    if (estado === 'RECIBIDO') return 'Recibido'
    return 'Enviado'
}

function BackIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" fill="currentColor" />
        </svg>
    )
}

function SearchIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 1 0-.7.7l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z" fill="currentColor" />
        </svg>
    )
}

function MenuIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M12 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm0 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" fill="currentColor" />
        </svg>
    )
}

function EmojiIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zM8.5 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm7 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM12 17.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" fill="currentColor" />
        </svg>
    )
}

function AttachIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M16.5 6v11.5a4.5 4.5 0 0 1-9 0V5a3 3 0 0 1 6 0v11a1.5 1.5 0 0 1-3 0V6H9v10a3 3 0 0 0 6 0V5a4.5 4.5 0 0 0-9 0v12.5a6 6 0 0 0 12 0V6h-1.5z" fill="currentColor" />
        </svg>
    )
}

function SendIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z" fill="currentColor" />
        </svg>
    )
}

export default function Chat({ contact }) {
    const { crearMensaje } = useContext(ContactContext)
    const navigate = useNavigate()

    const [texto, setTexto] = useState('')
    const bodyRef = useRef(null)
    const inputRef = useRef(null)

    //Mantiene la conversacion scrolleada al ultimo mensaje
    useEffect(() => {
        const body = bodyRef.current

        if (body) {
            body.scrollTop = body.scrollHeight
        }
    }, [contact.id, contact.mensajes.length])

    function enviarMensaje(evento) {
        evento.preventDefault()

        const contenido = texto.trim()

        if (contenido === '') {
            return
        }

        //El mensaje solo vive en el estado de React: al recargar desaparece
        crearMensaje(contact.id, contenido)
        setTexto('')
        inputRef.current?.focus()
    }

    return (
        <section className="chat" aria-label={`Conversación con ${contact.nombre}`}>
            <header className="chat__header">
                <button
                    type="button"
                    className="chat__back"
                    onClick={() => navigate('/home')}
                    aria-label="Volver a la lista de chats"
                >
                    <BackIcon />
                </button>

                <div
                    className="chat__avatar"
                    style={{ backgroundColor: obtenerColorAvatar(contact.nombre) }}
                    aria-hidden="true"
                >
                    {obtenerIniciales(contact.nombre)}
                </div>

                <div className="chat__contact">
                    <h2 className="chat__name">{contact.nombre}</h2>
                    <p className="chat__status">
                        Últ. vez {(contact.ultima_conexion || 'recientemente').toLowerCase()}
                    </p>
                </div>

                <div className="chat__actions">
                    <Link
                        className="chat__profile-link"
                        to={`/contact/${contact.id}/profile`}
                    >
                        Perfil
                    </Link>
                    <button
                        type="button"
                        className="chat__icon-btn chat__icon-btn--search"
                        aria-label="Buscar en la conversación"
                    >
                        <SearchIcon />
                    </button>
                    <button
                        type="button"
                        className="chat__icon-btn chat__icon-btn--menu"
                        aria-label="Opciones de la conversación"
                    >
                        <MenuIcon />
                    </button>
                </div>
            </header>

            <div className="chat__body" ref={bodyRef}>
                <div className="chat__messages">
                    <span className="chat__date">Hoy</span>

                    {contact.mensajes.length === 0 && (
                        <p className="chat__empty">
                            Todavía no hay mensajes en esta conversación.
                        </p>
                    )}

                    {contact.mensajes.map((mensaje, index) => {
                        const esMio = mensaje.autor === 'YO'

                        return (
                            <div
                                key={`${mensaje.fecha}-${index}`}
                                className={`chat__row ${esMio ? 'chat__row--out' : 'chat__row--in'}`}
                            >
                                <div
                                    className={`chat__bubble ${esMio ? 'chat__bubble--out' : 'chat__bubble--in'}`}
                                >
                                    <p className="chat__text">{mensaje.contenido}</p>
                                    <span className="chat__meta">
                                        <span className="chat__time">
                                            {extraerHora(mensaje.fecha)}
                                        </span>
                                        {esMio && (
                                            <span
                                                className={`chat__ticks ${mensaje.estado === 'VISTO' ? 'chat__ticks--visto' : ''}`}
                                                aria-label={etiquetaEstado(mensaje.estado)}
                                            >
                                                {mensaje.estado === 'ENVIADO' ? '✓' : '✓✓'}
                                            </span>
                                        )}
                                    </span>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            <footer className="chat__composer">
                <form className="chat__composer-form" onSubmit={enviarMensaje}>
                    <button
                        type="button"
                        className="chat__icon-btn chat__icon-btn--emoji"
                        aria-label="Elegir un emoji"
                    >
                        <EmojiIcon />
                    </button>
                    <button
                        type="button"
                        className="chat__icon-btn chat__icon-btn--attach"
                        aria-label="Adjuntar un archivo"
                    >
                        <AttachIcon />
                    </button>

                    <input
                        ref={inputRef}
                        className="chat__input"
                        type="text"
                        placeholder="Escribe un mensaje"
                        aria-label="Escribe un mensaje"
                        autoComplete="off"
                        value={texto}
                        onChange={(evento) => setTexto(evento.target.value)}
                    />

                    <button
                        type="submit"
                        className="chat__send"
                        disabled={texto.trim() === ''}
                        aria-label="Enviar mensaje"
                    >
                        <SendIcon />
                    </button>
                </form>
            </footer>
        </section>
    )
}
