import React, { useContext } from 'react'
import Navbar from '../Components/Navbar/Navbar'
import { ContactContext } from '../Context/ContactContext'
import { useNavigate } from 'react-router';

export function LoginScreen() {

    //Usar/Consumiendo el contexto
    const result = useContext(ContactContext)
    const navigate = useNavigate()

    console.log(result.contacts)
    return (
        <div>
            <form>
                <h1>Iniciar sesion</h1>
                <label htmlFor="username">Nombre de Usuario: </label>
                <input type="text" className='username' required/>
                <hr />
                <label htmlFor="pass">Contraseña: </label>
                <input type="password" className='pass'required/>
                <button onClick={() => navigate('/home')} type='submit'>Iniciar Sesion</button>
            </form>            
        </div>
    )
}


