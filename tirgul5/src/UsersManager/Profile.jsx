// תרגיל: קומפוננטה להצגת פרופיל המשתמש (מקבלת את המשתמש דרך props)
export default function Profile(props) {
  const user = props.user;

  if (!user) {
    return (
      <div className="bg-white p-8 rounded shadow-md w-96 mx-auto my-16 text-center">
        No user is logged in.
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded shadow-md w-96 mx-auto my-16">
      <div className="flex flex-col items-center mb-6">
        <div className="w-20 h-20 rounded-full bg-sky-400 text-white text-3xl font-bold flex items-center justify-center">
          {user.username.charAt(0).toUpperCase()}
        </div>
        <h2 className="text-2xl font-bold mt-3">{user.username}</h2>
        <span className={`mt-1 text-xs px-2 py-1 rounded ${user.isAdmin ? 'bg-amber-200' : 'bg-gray-200'}`}>
          {user.isAdmin ? 'Admin' : 'User'}
        </span>
      </div>
      <p className="mb-2"><span className="font-semibold">Email:</span> {user.email}</p>
      <p className="mb-2"><span className="font-semibold">Date of Birth:</span> {user.dob}</p>
    </div>
  );
}
