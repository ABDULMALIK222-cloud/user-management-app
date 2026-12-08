const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", function() {
    console.log(searchInput.value);
});
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const userContainer = document.getElementById("userContainer");

const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const usernameInput = document.getElementById("usernameInput");

const addUserBtn = document.getElementById("addUserBtn");
const API_URL = "https://jsonplaceholder.typicode.com/users";
let allusers = [];

async function fetchUsers(){
  try{
    loading.style.display="block";
    const response = await fetch(API_URL);
    if(!response.ok){
      throw new Error("failed to fetch users");
    }
    const users = await response.json();
	allUsers = users;
    displayUsers(users);
  }
  catch(err){
    error.textContent = err.message;
  }
  finally{
    loading.style.display="none";
  }
}
fetchUsers();
function displayUsers(users) {
  userContainer.innerHTML = "";
  users.forEach(user => {
    const userCard = document.createElement("div");
    userCard.innerHTML = `
      <h3>${user.name}</h3>
      <p>${user.email}</p>
      <p>${user.username}</p>
      <p>${user.address?.city || "Vellulla"}</p>
    `;
    userContainer.appendChild(userCard);
  });
  searchInput.addEventListener("input", () => {

    const searchTerm = searchInput.value.toLowerCase();

    const filteredUsers = allUsers.filter(user => {

        return user.name.toLowerCase().includes(searchTerm);

    });

    displayUsers(filteredUsers);

});
async function addUser() {

    const newUser = {
        name: nameInput.value,
        email: emailInput.value,
        username: usernameInput.value
    };

    try {

        const response = await fetch(API_URL, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(newUser)
        });

        if (!response.ok) {
            throw new Error("Failed to add user");
        }

        const createdUser = await response.json();

        allUsers.push(createdUser);

        displayUsers(allUsers);

        nameInput.value = "";
        emailInput.value = "";
        usernameInput.value = "";

        console.log("User added:", createdUser);

    } catch (err) {

        error.textContent = err.message;

    }
}
addUserBtn.addEventListener("click", addUser);
}

