
// ===============================
// 🌙 THEME TOGGLE (DARK MODE)
// ===============================
function toggleTheme(){
  document.body.classList.toggle("dark");

  localStorage.setItem("theme",
    document.body.classList.contains("dark") ? "dark" : "light");
}

// ===============================
// 🔐 LOGIN SYSTEM
// ===============================
function login(){
  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value.trim();

  if(user && pass){
    document.getElementById("loginSection").style.display="none";
    document.getElementById("mainContent").style.display="block";
  } else {
    alert("Please enter username & password");
  }
}

function logout(){
  document.getElementById("mainContent").style.display="none";
  document.getElementById("loginSection").style.display="block";
}

// ===============================
// 🏠 NAVIGATION
// ===============================
function goHome(){
  window.location.href="index.html";
}

// ===============================
// 📞 CONTACT FORM
// ===============================
function submitForm(e){
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  if(name.length < 3){
    alert("Name must be at least 3 characters");
    return;
  }

  if(!email.includes("@")){
    alert("Enter valid email");
    return;
  }

  alert("Form Submitted Successfully!");
}

// ===============================
// 🔍 TABLE SEARCH
// ===============================
function searchTable(){
  const input = document.getElementById("search").value.toLowerCase();
  const rows = document.querySelectorAll("#table tr");

  rows.forEach((row, index) => {
    if(index === 0) return;

    row.style.display =
      row.innerText.toLowerCase().includes(input) ? "" : "none";
  });
}

// ===============================
// ✏️ EDIT & DELETE
// ===============================
function editRow(btn){
  const row = btn.closest("tr");
  const cell = row.children[0];

  const value = prompt("Edit crop name:", cell.innerText);
  if(value) cell.innerText = value;
}

function deleteRow(btn){
  btn.closest("tr").remove();
}

// ===============================
// 🌱 FERTILIZER CALCULATOR
// ===============================
function calculateFertilizer(){
  const land = Number(document.getElementById("land").value);
  const crop = Number(document.getElementById("cropType").value);

  if(!land){
    alert("Enter land area");
    return;
  }

  document.getElementById("result").innerText =
    (land * crop) + " kg fertilizer needed";
}

// ===============================
// 🌦️ WEATHER
// ===============================
async function getWeather(){
  const city = document.getElementById("city").value;

  if(!city){
    alert("Enter city name");
    return;
  }

  try{
    const res = await fetch(`https://wttr.in/${city}?format=3`);
    const data = await res.text();
    document.getElementById("weather").innerText = data;
  }catch{
    document.getElementById("weather").innerText = "Error fetching weather";
  }
}

// ===============================
// 🌾 CROP DATA (FINAL CLEAN)
// ===============================
const cropData = {

rice: {
  img: "https://th.bing.com/th?q=Rice+Crop",
  img:"https://tse3.mm.bing.net/th/id/OIP.ptNnB5djcvf5zwiPSJ1LWQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
  type: "Food Crop",
  season: "Kharif",
  water: "High",
  soil: "Clay",
  place: "West Bengal, AP"
},

wheat: {
  img: "https://th.bing.com/th?q=Wheat+Crop",
  type: "Food Crop",
  season: "Rabi",
  water: "Medium",
  soil: "Loamy",
  place: "Punjab, Haryana"
},

cotton: {
  img: "https://th.bing.com/th?q=Cotton+Crop",
  type: "Cash Crop",
  season: "Kharif",
  water: "Medium",
  soil: "Black",
  place: "Maharashtra"
},

maize: {
  img: "https://th.bing.com/th?q=Maize+Crop",
  type: "Food Crop",
  season: "Kharif",
  water: "Moderate",
  soil: "Well-drained",
  place: "Karnataka"
},

sugarcane: {
  img: "https://th.bing.com/th?q=Sugarcane",
  type: "Cash Crop",
  season: "Annual",
  water: "High",
  soil: "Loamy",
  place: "UP, Maharashtra"
}
};

// ===============================
// 🌾 LOAD CROP PAGE (IMAGE + TABLE)
// ===============================
function getCropFromURL(){

  const params = new URLSearchParams(window.location.search);
  const name = params.get("name");

  const container = document.getElementById("cropDetails");

  if(!name || !cropData[name]){
    if(container) container.innerText = "No data found";
    return;
  }

  let crop = cropData[name];

  container.innerHTML = `
    <img src="${crop.img}" width="250">

    <table border="1">
      <tr><th>Property</th><th>Details</th></tr>
      <tr><td>Crop Name</td><td>${name.toUpperCase()}</td></tr>
      <tr><td>Type</td><td>${crop.type}</td></tr>
      <tr><td>Season</td><td>${crop.season}</td></tr>
      <tr><td>Water</td><td>${crop.water}</td></tr>
      <tr><td>Soil</td><td>${crop.soil}</td></tr>
      <tr><td>Major Place</td><td>${crop.place}</td></tr>
    </table>
  `;
}

// ===============================
// 🚀 SINGLE WINDOW LOAD (FIXED)
// ===============================
window.onload = function(){

  // Load theme
  if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
  }

  // Load crop page if exists
  if(window.location.pathname.includes("crop.html")){
    getCropFromURL();
  }
};
async function getWeather(){
  const city = document.getElementById("city").value.trim();
  const weatherBox = document.getElementById("weather");

  if(!city){
    alert("Enter city name");
    return;
  }

  try{
    weatherBox.innerText = "Loading...";

    // ✅ Working API
    const res = await fetch(`https://goweather.herokuapp.com/weather/${city}`);
    const data = await res.json();

    if(!data.temperature){
      throw new Error("Invalid city");
    }

    weatherBox.innerHTML = `
      🌡 Temperature: ${data.temperature} <br>
      💨 Wind: ${data.wind} <br>
      🌥 Description: ${data.description}
    `;

  }catch(error){
    weatherBox.innerText = "❌ Unable to fetch weather. Try city like Hyderabad";
    console.log(error);
  }
}