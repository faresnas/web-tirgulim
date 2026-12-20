import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LabeledInput from '../UIComponents/LabeledInput';
import ActionButton from '../UIComponents/ActionButton';
import { login } from './usersService';

export default function Login(props) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    const user = login(username, password);
    if (user) {
      setError('');
      props.onLogin(user); // עדכון App שיש משתמש מחובר
      navigate(user.role === 'Admin' ? '/manage-users' : '/profile');
    } else {
      setError('Invalid username or password.');
    }
  };

  return (
    <div className="bg-white dark:bg-zinc-100/10 dark:text-white p-8 rounded shadow-md w-96">
      <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
      <form id="loginForm" onSubmit={e => { e.preventDefault(); handleLogin(); }}>
        <LabeledInput label="Username or Email" type="text" value={username}
          onChange={e => setUsername(e.target.value)} />
        <LabeledInput label="Password" type="password" value={password}
          onChange={e => setPassword(e.target.value)} />
        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
        <ActionButton type="submit" text="Login" backgroundColor="CornflowerBlue" />
        <ActionButton text="Register" backgroundColor="Gray" onClick={() => navigate('/register')} />
      </form>
    </div>
  );
}
