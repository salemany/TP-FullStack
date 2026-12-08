import { Route, Routes } from 'react-router'
import HomeScreen from './Screens/HomeScreen'
import { LoginScreen } from './Screens/LoginScreen'
import RegisterScreen from './Screens/RegisterScreen'
import NotFoundScreen from './Screens/NotFoundScreen'
import ContactDetailScreen from './Screens/ContactDetailScreen'
import ChatScreen from './Screens/ChatScreen'
import ChatEmptyState from './Components/Chat/ChatEmptyState'
import { ContactDetailContextProvider } from './Context/ContactDetailContext'
import './index.css'

export default function App() {
  return (
    <Routes>

      {/* Layout de WhatsApp: sidebar persistente + panel derecho */}
      <Route element={<HomeScreen />}>
        <Route
          path='/'
          element={<ChatEmptyState />}
        />
        <Route
          path='/home'
          element={<ChatEmptyState />}
        />

        <Route element={<ContactDetailContextProvider />}>
          <Route
            path='/contact/:contact_id'
            element={<ChatScreen />}
          />
          <Route
            path='/contact/:contact_id/profile'
            element={<ContactDetailScreen />}
          />
        </Route>
      </Route>

      <Route
        path='/login'
        element={<LoginScreen />}
      />
      <Route
        path='/register'
        element={<RegisterScreen />}
      />
      <Route
        path='/*'
        element={<NotFoundScreen />}
      />

    </Routes>
  )
}
