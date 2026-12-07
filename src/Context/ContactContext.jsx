import { createContext, useState } from "react"
import { initialContactState } from "../data/contactData"
import { useParams } from "react-router"

//Creamos el contexto
export const ContactContext = createContext()


//Este contexto provee la lista de contactos

//Creamos el componente proveedor de contexto
export function ContactContextProvider(props) {
    console.log("Contexto de contactos general activado")
    const [contacts, setContacts] = useState(initialContactState)


    function getContactById(contact_id){
        for(const contact of contacts){
            if(Number(contact.id) === Number(contact_id)){
                return contact
            }
        }
        return null
    }

    function crearMensaje(user_id, content){
        //Primero verificamos que exista un contacto con ese id
        let contacto_existente = null
        for(const contact of contacts){
            if(Number(contact.id) === Number(user_id)){
                contacto_existente = contact
            }
        }

        //Si el contacto no existe, no creamos nada
        if(!contacto_existente){
            return null
        }

        //Armamos el mensaje con la misma forma que los mensajes de contactData
        const nuevo_mensaje = {
            autor: 'YO',
            contenido: content,
            estado: "ENVIADO",
            fecha: `Hoy a las ${new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })}`
        }

        //Actualizamos el estado de forma inmutable: solo el contacto con ese id suma el mensaje
        setContacts((contacts_actuales) => {
            return contacts_actuales.map((contact) => {
                if(Number(contact.id) === Number(user_id)){
                    return {
                        ...contact,
                        mensajes: [...contact.mensajes, nuevo_mensaje]
                    }
                }
                return contact
            })
        })

        return nuevo_mensaje
    }

    //Este providerValues es el objeto que retorna mi contexto cuando se lo quiera consumir
    const providerValues = {
        contacts: contacts,
        getContactById: getContactById,
        crearMensaje: crearMensaje
    }
    return (
        <ContactContext.Provider
            value={providerValues}
        >
            {props.children}
        </ContactContext.Provider>
    )
}