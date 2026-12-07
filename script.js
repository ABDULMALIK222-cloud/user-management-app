const searchInput = document.grtElementById("searchInput");
const loading = document.grtElementById("Loading");
const erroe = document.grtElementById("Error");
const userContainer = document.grtElementById("UserContainer");
const API_URL = "https://jsonplaceholder.typicode.com/users";

async function fetchUsers(){
  try{
    loading.style.display="block";
    const response = await fetch(API_URL);
    if(!response.ok){
      throw new Error("failed to fetch users");
    }
    const users = await response,json();
    displayUsers(users);
  }
  catch(err){
    error.textContent = err.message;
  }
  finally{
    loading.style.display = "none";
  }
}
fetchUsers();
function displayUsers(users){
  userContainer.innerHTML="";
  user.forEach(user => {
    const userCard= document.createElemnt("div");
    userCard.innerHTML =`<h3>${user.name}</h3>
                         <p>${user.email}</p>
                         <p>${user.username}</p>
                         <p>${user.address.city}</p>
                         `;
    userContainer.appemdchild(usercard);
  });
}
