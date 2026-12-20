import { useState } from 'react';
import ActionButton from '../UIComponents/ActionButton';
import { getUsers, updateUser } from './usersService';

// תרגיל סעיף 4: קומפוננטת מנהל - צפייה בכל המשתמשים + עדכון פרטי משתמש
// הסיסמא לא מוצגת (מידע רגיש)
export default function ManageUsers(props) {
  const [users, setUsers] = useState(getUsers());
  const [editId, setEditId] = useState(null);
  const [draft, setDraft] = useState({});
  const [error, setError] = useState('');

  const startEdit = (user) => {
    setEditId(user.id);
    setDraft({ username: user.username, name: user.name, email: user.email, role: user.role });
    setError('');
  };

  const saveEdit = () => {
    const result = updateUser(editId, draft);
    if (result.error) {
      setError(result.error);
      return;
    }
    setUsers(getUsers());
    setEditId(null);
    setError('');
    if (props.currentUser && props.currentUser.id === editId) props.onUpdate(result.user);
  };

  const inputClass = 'border rounded p-1 w-full bg-white text-black';

  return (
    <div className="bg-white dark:bg-zinc-100/10 dark:text-white p-8 rounded shadow-md w-fit max-w-full overflow-x-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Manage Users</h2>
      {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
      <table className="min-w-full">
        <thead className="bg-gray-200 dark:bg-zinc-700">
          <tr>
            <th className="px-4 py-2 text-left">ID</th>
            <th className="px-4 py-2 text-left">Username</th>
            <th className="px-4 py-2 text-left">Name</th>
            <th className="px-4 py-2 text-left">Email</th>
            <th className="px-4 py-2 text-left">Role</th>
            <th className="px-4 py-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td className="border px-4 py-2">{user.id}</td>
              {editId === user.id ? (
                <>
                  <td className="border px-2 py-1"><input className={inputClass} value={draft.username} onChange={e => setDraft({ ...draft, username: e.target.value })} /></td>
                  <td className="border px-2 py-1"><input className={inputClass} value={draft.name} onChange={e => setDraft({ ...draft, name: e.target.value })} /></td>
                  <td className="border px-2 py-1"><input className={inputClass} value={draft.email} onChange={e => setDraft({ ...draft, email: e.target.value })} /></td>
                  <td className="border px-2 py-1">
                    <select className={inputClass} value={draft.role} onChange={e => setDraft({ ...draft, role: e.target.value })}>
                      <option>User</option>
                      <option>Admin</option>
                    </select>
                  </td>
                  <td className="border px-2 py-1 whitespace-nowrap">
                    <ActionButton text="Save" backgroundColor="MediumSeaGreen" onClick={saveEdit} />
                    <ActionButton text="Cancel" backgroundColor="Gray" onClick={() => setEditId(null)} />
                  </td>
                </>
              ) : (
                <>
                  <td className="border px-4 py-2">{user.username}</td>
                  <td className="border px-4 py-2">{user.name}</td>
                  <td className="border px-4 py-2">{user.email}</td>
                  <td className="border px-4 py-2">{user.role}</td>
                  <td className="border px-2 py-1">
                    <ActionButton text="Edit" backgroundColor="CornflowerBlue" onClick={() => startEdit(user)} />
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
