import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import whatsappLogo from '../assets/whatsapp-logo.svg'
import './RegisterScreen.css'

export default function RegisterScreen() {
    const navigate = useNavigate()

    const [formulario, setFormulario] = useState({
        nombre: '',
        usuario: '',
        password: '',
        confirmarPassword: ''
    })
    const [errores, setErrores] = useState({})
    const [mostrarPassword, setMostrarPassword] = useState(false)
    const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false)

    function handleChange(campo, valor) {
        setFormulario((formularioActual) => ({ ...formularioActual, [campo]: valor }))
        setErrores((erroresActuales) => ({ ...erroresActuales, [campo]: undefined }))
    }

    function handleSubmit(evento) {
        evento.preventDefault()

        const nuevosErrores = {}

        if (formulario.nombre.trim() === '') {
            nuevosErrores.nombre = 'Ingresá tu nombre completo.'
        }

        if (formulario.usuario.trim() === '') {
            nuevosErrores.usuario = 'Elegí un nombre de usuario.'
        }

        if (formulario.password.trim() === '') {
            nuevosErrores.password = 'Creá una contraseña.'
        }

        if (formulario.confirmarPassword.trim() === '') {
            nuevosErrores.confirmarPassword = 'Repetí tu contraseña.'
        } else if (formulario.password !== formulario.confirmarPassword) {
            nuevosErrores.confirmarPassword = 'Las contraseñas no coinciden.'
        }

        setErrores(nuevosErrores)

        if (Object.keys(nuevosErrores).length > 0) {
            return
        }

        //Registro ficticio: no se guarda nada en ninguna base de datos
        navigate('/home')
    }

    return (
        <div className="register">
            <div className="register__card">
                <div className="register__brand">
                    <img className="register__logo" src={whatsappLogo} alt="WhatsApp" />
                    <h1 className="register__title">Crear cuenta</h1>
                    <p className="register__subtitle">
                        Registrate para empezar a usar WhatsApp Web.
                    </p>
                    <p className="register__demo">
                        Demo: completá los campos y entrá directamente.
                    </p>
                </div>

                <form className="register__form" onSubmit={handleSubmit} noValidate>
                    <div className="register__field">
                        <label className="register__label" htmlFor="nombre">
                            Nombre completo
                        </label>
                        <input
                            id="nombre"
                            name="nombre"
                            type="text"
                            className={`register__input ${errores.nombre ? 'register__input--error' : ''}`}
                            placeholder="Ej: Sebastián Pérez"
                            autoComplete="name"
                            value={formulario.nombre}
                            onChange={(evento) => handleChange('nombre', evento.target.value)}
                            aria-invalid={Boolean(errores.nombre)}
                            aria-describedby={errores.nombre ? 'nombre-error' : undefined}
                        />
                        {errores.nombre && (
                            <p className="register__error" id="nombre-error" role="alert">
                                {errores.nombre}
                            </p>
                        )}
                    </div>

                    <div className="register__field">
                        <label className="register__label" htmlFor="usuario">
                            Nombre de usuario
                        </label>
                        <input
                            id="usuario"
                            name="usuario"
                            type="text"
                            className={`register__input ${errores.usuario ? 'register__input--error' : ''}`}
                            placeholder="Ej: sebastian"
                            autoComplete="username"
                            value={formulario.usuario}
                            onChange={(evento) => handleChange('usuario', evento.target.value)}
                            aria-invalid={Boolean(errores.usuario)}
                            aria-describedby={errores.usuario ? 'usuario-error' : undefined}
                        />
                        {errores.usuario && (
                            <p className="register__error" id="usuario-error" role="alert">
                                {errores.usuario}
                            </p>
                        )}
                    </div>

                    <div className="register__field">
                        <label className="register__label" htmlFor="password">
                            Contraseña
                        </label>
                        <div className="register__password">
                            <input
                                id="password"
                                name="password"
                                type={mostrarPassword ? 'text' : 'password'}
                                className={`register__input register__input--password ${errores.password ? 'register__input--error' : ''}`}
                                placeholder="Tu contraseña"
                                autoComplete="new-password"
                                value={formulario.password}
                                onChange={(evento) => handleChange('password', evento.target.value)}
                                aria-invalid={Boolean(errores.password)}
                                aria-describedby={errores.password ? 'password-error' : undefined}
                            />
                            <button
                                type="button"
                                className="register__toggle"
                                onClick={() => setMostrarPassword((valor) => !valor)}
                                aria-label={mostrarPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                            >
                                {mostrarPassword ? 'Ocultar' : 'Mostrar'}
                            </button>
                        </div>
                        {errores.password && (
                            <p className="register__error" id="password-error" role="alert">
                                {errores.password}
                            </p>
                        )}
                    </div>

                    <div className="register__field">
                        <label className="register__label" htmlFor="confirmar-password">
                            Confirmar contraseña
                        </label>
                        <div className="register__password">
                            <input
                                id="confirmar-password"
                                name="confirmarPassword"
                                type={mostrarConfirmacion ? 'text' : 'password'}
                                className={`register__input register__input--password ${errores.confirmarPassword ? 'register__input--error' : ''}`}
                                placeholder="Repetí tu contraseña"
                                autoComplete="new-password"
                                value={formulario.confirmarPassword}
                                onChange={(evento) => handleChange('confirmarPassword', evento.target.value)}
                                aria-invalid={Boolean(errores.confirmarPassword)}
                                aria-describedby={errores.confirmarPassword ? 'confirmar-password-error' : undefined}
                            />
                            <button
                                type="button"
                                className="register__toggle"
                                onClick={() => setMostrarConfirmacion((valor) => !valor)}
                                aria-label={mostrarConfirmacion ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                            >
                                {mostrarConfirmacion ? 'Ocultar' : 'Mostrar'}
                            </button>
                        </div>
                        {errores.confirmarPassword && (
                            <p className="register__error" id="confirmar-password-error" role="alert">
                                {errores.confirmarPassword}
                            </p>
                        )}
                    </div>

                    <button className="register__submit" type="submit">
                        Crear cuenta
                    </button>
                </form>

                <p className="register__footer">
                    ¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link>
                </p>
            </div>
        </div>
    )
}
