import { useState } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import './App.css'
import Navbar from './UIComponents/Navbar'
import Footer from './UIComponents/Footer'
import Login from './UsersManager/Login'
import Register from './UsersManager/Register'
import Profile from './UsersManager/Profile'
import ManageUsers from './UsersManager/ManageUsers'
import { getCurrentUser, logout } from './UsersManager/usersService'

function App() {
  const [theme, setTheme] = useState('');
  const [currentUser, setCurrentUser] = useState(getCurrentUser());
  const navigate = useNavigate();

  const changeTheme = () => {
    if (theme === '') {
      setTheme('dark');
    } else {
      setTheme('');
    }
  };

  const handleLogout = () => {
    logout();
    setCurrentUser(null);
    navigate('/login');
  };

  const isAdmin = currentUser && currentUser.role === 'Admin';

  return (
    <div className={`${theme ? 'dark' : ''} bg-white dark:bg-zinc-800 dark:text-white w-screen min-h-screen`}>
      <Navbar onClick={() => changeTheme()} theme={theme} currentUser={currentUser} onLogout={handleLogout}></Navbar>
      <div className="flex min-h-screen w-screen justify-center items-center pt-28 pb-16 px-4">
        <Routes>
          <Route path="/login" element={<Login onLogin={setCurrentUser} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={currentUser ? <Profile key={currentUser.id} currentUser={currentUser} onUpdate={setCurrentUser} /> : <Navigate to="/login" />} />
          <Route path="/manage-users" element={isAdmin ? <ManageUsers currentUser={currentUser} onUpdate={setCurrentUser} /> : <Navigate to="/login" />} />
          <Route path="*" element={<Navigate to={currentUser ? '/profile' : '/login'} />} />
        </Routes>
      </div>
      <Footer></Footer>
    </div>
  )
}

export default App
