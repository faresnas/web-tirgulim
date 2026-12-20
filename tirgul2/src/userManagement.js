const userName = document.getElementById('userName');

window.onload = function () {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  if (!currentUser) {
    userName.textContent = 'Please login first';
    return;
  }
  userName.textContent = 'Welcome ' + currentUser.username;

  const users = JSON.parse(localStorage.getItem('users')) || [];
  const table = document.getElementById('usersData');
  const thead = table.querySelector('thead tr');
  const tbody = table.querySelector('tbody');

  // כל העמודות חוץ מסיסמא
  const headers = ['username', 'email', 'dob', 'isAdmin'];
  headers.forEach(h => {
    const th = document.createElement('th');
    th.textContent = h;
    th.classList.add('px-4', 'py-2', 'text-left');
    thead.appendChild(th);
  });

  users.forEach(u => {
    const tr = document.createElement('tr');
    headers.forEach(h => {
      const td = document.createElement('td');
      td.textContent = u[h];
      td.classList.add('border', 'px-4', 'py-2');
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
};
