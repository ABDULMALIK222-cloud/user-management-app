const searchInput = document.getElementById("searchInput");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const userContainer = document.getElementById("userContainer");
const API_URL = "https://jsonplaceholder.typicode.com/users";

async function fetchUsers(){
  try{
    loading.style.display="block";
    const response = await fetch(API_URL);
    if(!response.ok){
      throw new Error("failed to fetch users");
    }
    const users = await response.json();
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
      <p>${user.address.city}</p>
    `;
    userContainer.appendChild(userCard);
  });
}
