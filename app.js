let theme = localStorage.getItem("theme") || "dark";
document.body.className = theme;

async function getUsers() {
  const usersDiv = document.getElementById("users");
  const loader = document.getElementById("loader");
  const nat = document.getElementById("nation").value;

  usersDiv.innerHTML = "";
  loader.style.display = "block";

  try {
    const response = await axios.get(
      `https://randomuser.me/api/?results=6&nat=${nat}`
    );

    const users = response.data.results;

    users.forEach(user => {
      usersDiv.innerHTML += `
        <div class="card">
          <img src="${user.picture.large}">
          <h4>${user.name.first} ${user.name.last}</h4>
          <p>Age: ${user.dob.age}</p>
          <p>${user.location.country}</p>
        </div>
      `;
    });

  } catch (error) {
    usersDiv.innerHTML = "Failed to load users";
    console.log(error);
  } finally {
    loader.style.display = "none";
  }
}

function toggleTheme() {
  document.body.classList.toggle("light");
  theme = document.body.classList.contains("light") ? "light" : "dark";
  localStorage.setItem("theme", theme);
}


getUsers();
