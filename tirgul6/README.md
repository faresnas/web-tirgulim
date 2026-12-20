# Tirgul 6 - Routing, Theme, Login logic

הרצה:
```
npm install
npm run dev
```

משתמשים קיימים (סיסמא 1234):
- ajones - Admin (נכנס ל- Manage Users)
- jsmith, bwilson - User (נכנס ל- Profile)

מה בוצע:
- Navbar כקומפוננטה עם ניווט (react-router-dom)
- מעבר light / dark עם react-icons
- usersService: login, register, updateUser, logout - המשתמשים נשמרים ב- sessionStorage
- Register: משתמש חדש נוסף למערך users ב- session storage
- Profile: צפייה בפרופיל המשתמש המחובר + עדכון פרטים
- Login: בדיקה מול מערך users, הודעת שגיאה או מעבר לפרופיל
- ManageUsers (מנהל): צפייה בכל המשתמשים + עדכון פרטים
