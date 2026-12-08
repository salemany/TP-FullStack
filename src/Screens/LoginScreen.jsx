import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import whatsappLogo from '../assets/whatsapp-logo.svg'
import './LoginScreen.css'

export function LoginScreen() {
    const navigate = useNavigate()

    const [usuario, setUsuario] = useState('')
    const [password, setPassword] = useState('')
    const [mostrarPassword, setMostrarPassword] = useState(false)
    const [errores, setErrores] = useState({})

    function handleUsuarioChange(evento) {
        setUsuario(evento.target.value)
        setErrores((erroresActuales) => ({ ...erroresActuales, usuario: undefined }))
    }

    function handlePasswordChange(evento) {
        setPassword(evento.target.value)
        setErrores((erroresActuales) => ({ ...erroresActuales, password: undefined }))
    }

    function handleSubmit(evento) {
        evento.preventDefault()

        const nuevosErrores = {}

        if (usuario.trim() === '') {
            nuevosErrores.usuario = 'Ingresá tu nombre de usuario.'
        }

        if (password.trim() === '') {
            nuevosErrores.password = 'Ingresá tu contraseña.'
        }

        setErrores(nuevosErrores)

        if (Object.keys(nuevosErrores).length > 0) {
            return
        }

        //No se valida contra ninguna base de datos: solo redirigimos
        navigate('/home')
    }

    return (
        <div className="login">
            <div className="login__card">
                <div className="login__brand">
                    <img className="login__logo" src={whatsappLogo} alt="WhatsApp" />
                    <h1 className="login__title">WhatsApp Web</h1>
                    <p className="login__subtitle">
                        Iniciá sesión para continuar con tus conversaciones.
                    </p>
                    <p className="login__demo">
                        Demo: ingresá cualquier usuario y contraseña.
                    </p>
                </div>

                <form className="login__form" onSubmit={handleSubmit} noValidate>
                    <div className="login__field">
                        <label className="login__label" htmlFor="usuario">
                            Nombre de usuario
                        </label>
                        <input
                            id="usuario"
                            name="usuario"
                            type="text"
                            className={`login__input ${errores.usuario ? 'login__input--error' : ''}`}
                            placeholder="Ej: sebastian"
                            autoComplete="username"
                            value={usuario}
                            onChange={handleUsuarioChange}
                            aria-invalid={Boolean(errores.usuario)}
                            aria-describedby={errores.usuario ? 'usuario-error' : undefined}
                        />
                        {errores.usuario && (
                            <p className="login__error" id="usuario-error" role="alert">
                                {errores.usuario}
                            </p>
                        )}
                    </div>

                    <div className="login__field">
                        <label className="login__label" htmlFor="password">
                            Contraseña
                        </label>
                        <div className="login__password">
                            <input
                                id="password"
                                name="password"
                                type={mostrarPassword ? 'text' : 'password'}
                                className={`login__input login__input--password ${errores.password ? 'login__input--error' : ''}`}
                                placeholder="Tu contraseña"
                                autoComplete="current-password"
                                value={password}
                                onChange={handlePasswordChange}
                                aria-invalid={Boolean(errores.password)}
                                aria-describedby={errores.password ? 'password-error' : undefined}
                            />
                            <button
                                type="button"
                                className="login__toggle"
                                onClick={() => setMostrarPassword((valor) => !valor)}
                                aria-label={mostrarPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                            >
                                {mostrarPassword ? 'Ocultar' : 'Mostrar'}
                            </button>
                        </div>
                        {errores.password && (
                            <p className="login__error" id="password-error" role="alert">
                                {errores.password}
                            </p>
                        )}
                    </div>

                    <button className="login__submit" type="submit">
                        Iniciar sesión
                    </button>
                </form>

                <p className="login__footer">
                    ¿No tenés cuenta? <Link to="/register">Registrate</Link>
                </p>
            </div>
        </div>
    )
}
