פתרונות תרגולים 2, 3, 5

הרצה (לכל תיקייה בנפרד):
  cd tirgul2   (או tirgul3 / tirgul5)
  npm install
  npm run dev
ואז לפתוח את הקישור שמופיע בטרמינל.

tirgul2 - localStorage:
  /src/register.html -> המשתמש הראשון שנרשם = admin
  /src/login.html    -> שומר currentUser, admin עובר ל- userManagement.html

tirgul3 - db.json + fetch + CAPTCHA:
  משתמשים קיימים: lala / 1234 (admin), fares / 5678 (רגיל)
  ברישום או בעריכת טבלה יורד קובץ db.json חדש - צריך להחליף איתו את src/db.json
  ה- reCAPTCHA משתמש במפתח הבדיקה הציבורי של Google (עובד רק לבדיקה)

tirgul5 - React:
  קומפוננטות: UIComponents (Footer, LabeledInput, ActionButton)
              UsersManager (Login, Register, Profile, Users)
  אין עדיין Routing/Hooks, לכן הכל מוצג בעמוד אחד (כמו במדריך)

Git (בכל תיקייה):
  git init
  git add .
  git commit -m "tirgul X"
  git remote add origin <הקישור לריפו שלך>
  git push -u origin main
