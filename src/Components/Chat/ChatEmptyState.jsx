import whatsappLogo from '../../assets/whatsapp-logo.svg'
import './ChatEmptyState.css'

export default function ChatEmptyState() {
    return (
        <section className="chat-empty">
            <img className="chat-empty__logo" src={whatsappLogo} alt="" />
            <h2 className="chat-empty__title">WhatsApp Web</h2>
            <p className="chat-empty__text">
                Aún no has seleccionado ningún contacto.
            </p>
            <p className="chat-empty__hint">
                Elegí una conversación del sidebar para empezar a chatear.
            </p>
        </section>
    )
}
