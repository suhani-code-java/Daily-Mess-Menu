const defaultMenu = {
    Monday:    { breakfast: "Poha", lunch: "Dal Rice", dinner: "Roti Sabji" },
    Tuesday:   { breakfast: "Idli", lunch: "Rajma Rice", dinner: "Chapati Veg" },
    Wednesday: { breakfast: "Upma", lunch: "Chole Rice", dinner: "Paratha Aloo" },
    Thursday:  { breakfast: "Sandwich", lunch: "Pulao", dinner: "Paneer Roti" },
    Friday:    { breakfast: "Paratha", lunch: "Dal Fry", dinner: "Khichdi" },
    Saturday:  { breakfast: "Poori Bhaji", lunch: "Veg Biryani", dinner: "Roti Mix Veg" },
    Sunday:    { breakfast: "Pancake", lunch: "Fried Rice", dinner: "Special Thali" }
  };
  
  let menu = JSON.parse(localStorage.getItem("weeklyMenu")) || defaultMenu;
  
  
  function showMenu() {
    let table = document.getElementById("menuTable");
    table.innerHTML = `
      <tr>
        <th>Day</th>
        <th>Breakfast</th>
        <th>Lunch</th>
        <th>Dinner</th>
      </tr>`;
    for (let day in menu) {
      let row = `
        <tr>
          <td><b>${day}</b></td>
          <td><input id="${day}-breakfast" value="${menu[day].breakfast}"></td>
          <td><input id="${day}-lunch" value="${menu[day].lunch}"></td>
          <td><input id="${day}-dinner" value="${menu[day].dinner}"></td>
        </tr>`;
      table.innerHTML += row;
    }
  }
  
  
  function saveMenu() {
    for (let day in menu) {
      menu[day].breakfast = document.getElementById(`${day}-breakfast`).value;
      menu[day].lunch = document.getElementById(`${day}-lunch`).value;
      menu[day].dinner = document.getElementById(`${day}-dinner`).value;
    }
    localStorage.setItem("weeklyMenu", JSON.stringify(menu));
    alert("✅ Weekly menu saved!");
  }
  
  
  function resetMenu() {
    if (confirm("Reset to default menu?")) {
      menu = JSON.parse(JSON.stringify(defaultMenu));
      localStorage.setItem("weeklyMenu", JSON.stringify(menu));
      showMenu();
    }
  }
  
  showMenu();