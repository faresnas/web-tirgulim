// תרגיל: קומפוננטה להצגת פרטי המשתמשים עבור אדמין
// מציגים: שם משתמש, מייל, תאריך לידה, תפקיד
// לא מציגים: סיסמא (מידע רגיש שאסור לחשוף גם לאדמין)
export default function Users(props) {
  const columns = [
    { key: 'username', title: 'Username' },
    { key: 'email', title: 'Email' },
    { key: 'dob', title: 'Date of Birth' },
    { key: 'isAdmin', title: 'Role' },
  ];

  return (
    <div className="bg-white p-8 rounded shadow-md w-fit mx-auto my-16">
      <h2 className="text-2xl font-bold mb-6 text-center">Users (Admin)</h2>
      <table className="min-w-full bg-white shadow-md rounded-lg">
        <thead className="bg-gray-200">
          <tr>
            {columns.map((col) => (
              <th key={col.key} className="px-4 py-2 text-left">{col.title}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {props.users.map((user) => (
            <tr key={user.username}>
              {columns.map((col) => (
                <td key={col.key} className="border px-4 py-2">
                  {col.key === 'isAdmin' ? (user.isAdmin ? 'Admin' : 'User') : user[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
