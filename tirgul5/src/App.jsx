import './App.css'
import logo from './assets/logo.svg'
import Footer from './UIComponents/Footer'
import Login from './UsersManager/Login'
import Register from './UsersManager/Register'
import Profile from './UsersManager/Profile'
import Users from './UsersManager/Users'

// נתוני דוגמה (עוד אין Hooks / שרת - יגיעו בתרגולים הבאים)
const sampleUsers = [
  { username: 'lala', email: 'lala@gmail.com', password: '1234', dob: '1990-10-13', isAdmin: true },
  { username: 'fares', email: 'fares@gmail.com', password: '5678', dob: '2002-05-20', isAdmin: false },
]

function App() {
  const menuItems = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Contact', path: '/contact' },
    { label: 'Login', path: '/login' },
  ]

  return (
    <div className="w-full min-h-full absolute bg-linear-to-r from-blue-400 to-emerald-400">
      <header className="flex justify-between items-center py-6 px-8 md:px-32 bg-white text-black drop-shadow-md">
        <a href="#">
          <img src={logo} alt="Logo" className="w-20 hover:scale-120 transition-all" />
        </a>
        <ul className="hidden md:flex items-center gap-12 font-semibold text-base">
          {menuItems.map((item) => (
            <li key={item.path} className="p-3 hover:bg-sky-400 hover:text-white rounded-md transition-all cursor-pointer">
              {item.label}
            </li>
          ))}
        </ul>
      </header>

      {/* עוד אין Routing - כל הקומפוננטות מוצגות ידנית */}
      <Login />
      <Register />
      <Profile user={sampleUsers[1]} />
      <Users users={sampleUsers} />

      <Footer />
    </div>
  )
}

export default App
