import { useContext } from 'react'
import { Navigate } from 'react-router'
import Chat from '../Components/Chat/Chat'
import { ContactDetailContext } from '../Context/ContactDetailContext'

export default function ChatScreen() {
    const { contact_selected } = useContext(ContactDetailContext)

    //Si la URL tiene un id que no existe, volvemos al estado vacio
    if (!contact_selected) {
        return <Navigate to="/home" replace />
    }

    return <Chat key={contact_selected.id} contact={contact_selected} />
}
