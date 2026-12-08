import { Outlet, useLocation } from 'react-router'
import Sidebar from '../Components/Sidebar/Sidebar'
import './HomeScreen.css'

export default function HomeScreen() {
    const { pathname } = useLocation()

    //En mobile el sidebar se oculta cuando hay una conversacion abierta
    const chatAbierto = pathname.startsWith('/contact/')

    return (
        <div className={`app-shell${chatAbierto ? ' app-shell--chat-open' : ''}`}>
            <Sidebar />
            <main className="app-shell__main">
                <Outlet />
            </main>
        </div>
    )
}
