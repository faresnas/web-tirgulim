const html = document.documentElement;
const userName = document.getElementById('userName');

window.onload = function () {
  let user = JSON.parse(localStorage.getItem('currentUser'))
  userName.innerHTML = user ? "Welcome " + user.username : "Please login first"

  fetch('db.json')
    .then(response => response.json())
    .then(jsonData => {
      users = jsonData.users; // שמירה במערך של users.js לצורך עדכון הקובץ
      populateTable('usersData', jsonData);
    });
};

function populateTable(tableId, jsonData) {
  const table = document.getElementById(tableId);
  const thead = table.querySelector('thead tr');
  const tbody = table.querySelector('tbody');
  thead.innerHTML = '';
  tbody.innerHTML = '';

  if (jsonData.users.length > 0) {
    const headers = Object.keys(jsonData.users[0]);
    headers.forEach(header => {
      if (header != "password") {
        const th = document.createElement('th');
        th.textContent = header;
        th.classList.add('px-4', 'py-2', 'text-left');
        thead.appendChild(th);
      }
    });
    jsonData.users.forEach((item, rowIndex) => {
      const tr = document.createElement('tr');
      headers.forEach(header => {
        if (header != "password") {
          const td = document.createElement('td');
          td.textContent = item[header];
          td.classList.add('border', 'px-4', 'py-2');
          // נשמור על התא לאיזה משתמש ואיזה שדה הוא שייך
          td.dataset.row = rowIndex;
          td.dataset.key = header;
          td.addEventListener("dblclick", () => editable.edit(td))
          tr.appendChild(td);
        }
      });
      tbody.appendChild(tr);
    });
  } else {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.textContent = "No data found in JSON.";
    tr.appendChild(td);
    tbody.appendChild(tr);
  }
}

let editable = {
  ccell: null,
  cval: null,
  edit: cell => {
    editable.ccell = cell;
    editable.cval = cell.innerHTML;
    cell.classList.add("edit");
    cell.contentEditable = true;
    cell.focus();
    cell.onblur = editable.done;
    cell.onkeydown = e => {
      if (e.key == "Enter") { e.preventDefault(); editable.done(); }
      if (e.key == "Escape") { editable.done(1); }
    }
  },
  done: discard => {
    editable.ccell.onblur = "";
    editable.ccell.onkeydown = "";
    editable.ccell.classList.remove("edit");
    editable.ccell.contentEditable = false;
    if (discard === 1) {
      editable.ccell.innerHTML = editable.cval;
    }
    // תרגיל: שמירה לקובץ לאחר שינוי
    if (editable.ccell.innerHTML != editable.cval) {
      const row = Number(editable.ccell.dataset.row);
      const key = editable.ccell.dataset.key;
      let newValue = editable.ccell.textContent.trim();
      if (key === "isAdmin") newValue = (newValue === "true"); // שמירה כ- boolean
      users[row][key] = newValue;
      updateData(); // הורדת db.json מעודכן
    }
  }
}
