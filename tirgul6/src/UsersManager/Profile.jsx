import { useState } from 'react';
import LabeledInput from '../UIComponents/LabeledInput';
import ActionButton from '../UIComponents/ActionButton';
import { updateUser } from './usersService';

// תרגיל סעיף 2: פרופיל המשתמש המחובר + אפשרות לעדכון פרטים
export default function Profile(props) {
  const user = props.currentUser;
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSave = () => {
    if (!name || !email) {
      setError('Name and email are required.');
      return;
    }
    const changes = { name, email };
    if (password) changes.password = password; // סיסמא מתעדכנת רק אם הוזנה חדשה
    const result = updateUser(user.id, changes);
    if (result.error) {
      setError(result.error);
      return;
    }
    setError('');
    setSuccess('Profile updated!');
    setPassword('');
    setIsEditing(false);
    props.onUpdate(result.user);
  };

  const handleCancel = () => {
    setName(user.name);
    setEmail(user.email);
    setPassword('');
    setError('');
    setIsEditing(false);
  };

  return (
    <div className="bg-white dark:bg-zinc-100/10 dark:text-white p-8 rounded shadow-md w-96">
      <div className="flex flex-col items-center mb-6">
        <div className="w-20 h-20 rounded-full bg-sky-400 text-white text-3xl font-bold flex items-center justify-center">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <h2 className="text-2xl font-bold mt-3">{user.name}</h2>
        <p className="text-sm text-gray-500 dark:text-gray-300">@{user.username}</p>
        <span className={`mt-1 text-xs px-2 py-1 rounded text-black ${user.role === 'Admin' ? 'bg-amber-200' : 'bg-gray-200'}`}>
          {user.role}
        </span>
      </div>

      {!isEditing ? (
        <>
          <p className="mb-2"><span className="font-semibold">Name:</span> {user.name}</p>
          <p className="mb-4"><span className="font-semibold">Email:</span> {user.email}</p>
          {success && <p className="text-green-500 text-sm mb-3">{success}</p>}
          <ActionButton text="Edit Profile" backgroundColor="CornflowerBlue" onClick={() => { setSuccess(''); setIsEditing(true); }} />
        </>
      ) : (
        <form onSubmit={e => { e.preventDefault(); handleSave(); }}>
          <LabeledInput label="Full Name" type="text" value={name} onChange={e => setName(e.target.value)} />
          <LabeledInput label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
          <LabeledInput label="New Password (optional)" type="password" value={password} onChange={e => setPassword(e.target.value)} />
          {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
          <ActionButton type="submit" text="Save" backgroundColor="MediumSeaGreen" />
          <ActionButton text="Cancel" backgroundColor="Gray" onClick={handleCancel} />
        </form>
      )}
    </div>
  );
}
