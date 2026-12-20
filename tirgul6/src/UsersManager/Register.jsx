import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LabeledInput from '../UIComponents/LabeledInput';
import ActionButton from '../UIComponents/ActionButton';
import { register } from './usersService';

// תרגיל סעיף 1: לוגיקה לטופס רישום - המשתמש נשמר במערך users ב- session storage
export default function Register() {
  const [username, setUsername] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleRegister = () => {
    setSuccess('');
    if (!username || !name || !email || !password) {
      setError('All fields are required.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    const result = register(username, name, email, password);
    if (result.error) {
      setError(result.error);
      return;
    }
    setError('');
    setSuccess('Registration successful! You can now login.');
    setUsername(''); setName(''); setEmail(''); setPassword(''); setConfirmPassword('');
  };

  return (
    <div className="bg-white dark:bg-zinc-100/10 dark:text-white p-8 rounded shadow-md w-96">
      <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
      <form id="registerForm" onSubmit={e => { e.preventDefault(); handleRegister(); }}>
        <LabeledInput label="Username" type="text" value={username} onChange={e => setUsername(e.target.value)} />
        <LabeledInput label="Full Name" type="text" value={name} onChange={e => setName(e.target.value)} />
        <LabeledInput label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
        <LabeledInput label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <LabeledInput label="Confirm Password" type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
        {success && <p className="text-green-500 text-sm mb-3">{success}</p>}
        <ActionButton type="submit" text="Register" backgroundColor="MediumSeaGreen" />
        <ActionButton text="Back to Login" backgroundColor="Gray" onClick={() => navigate('/login')} />
      </form>
    </div>
  );
}
