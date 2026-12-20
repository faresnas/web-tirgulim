import { Link } from 'react-router-dom';
import { LuSun, LuMoon } from 'react-icons/lu';
import logo from '../assets/logo.svg';

export default function Navbar(props) {
  // תפריט לפי מצב המשתמש: אורח / משתמש / מנהל
  const menuItems = [{ label: 'Home', path: '/' }];
  if (!props.currentUser) {
    menuItems.push({ label: 'Login', path: '/login' }, { label: 'Register', path: '/register' });
  } else {
    menuItems.push({ label: 'Profile', path: '/profile' });
    if (props.currentUser.role === 'Admin') menuItems.push({ label: 'Manage Users', path: '/manage-users' });
  }

  return (
    <header className="fixed w-full top-0 z-10 py-4 px-8 bg-white dark:bg-zinc-900 drop-shadow-md">
      <ul className="flex items-center text-black dark:text-white gap-6 md:gap-12 font-semibold text-base">
        <Link to="/"><img src={logo} alt="Logo" className="w-14 hover:scale-120 transition-all" /></Link>
        {menuItems.map((item) => (
          <Link key={item.path} to={item.path}>
            <li className="p-3 hover:bg-sky-400 hover:text-white rounded-md transition-all cursor-pointer">
              {item.label}
            </li>
          </Link>
        ))}
        {props.currentUser && (
          <li onClick={props.onLogout} className="p-3 hover:bg-red-400 hover:text-white rounded-md transition-all cursor-pointer">
            Logout ({props.currentUser.username})
          </li>
        )}
        <div className="ml-auto bg-zinc-100 p-2 rounded-xl">
          <button onClick={props.onClick} className="bg-transparent p-3 hover:bg-zinc-200 rounded-lg text-black" title="Toggle theme">
            {props.theme === 'dark' && <LuSun size={24} />}
            {props.theme === '' && <LuMoon size={24} />}
          </button>
        </div>
      </ul>
    </header>
  );
}
