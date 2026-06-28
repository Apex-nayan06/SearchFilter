const users = [
  { name: "Boys", pic: "https://i.pravatar.cc/300?img=1", bio: "Silent chaos in a loud world | Not for everyone" },
  { name: "Amit Kumar", pic: "https://images.unsplash.com/photo-1615109398623-88346a601842?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFufGVufDB8fDB8fHww", bio: "Coffee, books, and endless dreams." },
  { name: "Rohan Verma", pic: "https://i.pravatar.cc/300?img=3", bio: "Creating memories one click at a time." },
  { name: "Aarav Singh", pic: "https://i.pravatar.cc/300?img=4", bio: "Tech lover | Gamer | Explorer" },
  { name: "Sneha Gupta", pic: "https://i.pravatar.cc/300?img=5", bio: "Smiling through every season." },
  { name: "Rahul Yadav", pic: "https://i.pravatar.cc/300?img=6", bio: "Learning something new every day." },
  { name: "Ananya Kapoor", pic: "https://i.pravatar.cc/300?img=7", bio: "Music heals everything." },
  { name: "Kabir Mehta", pic: "https://i.pravatar.cc/300?img=8", bio: "Adventure begins where comfort ends." },
];

// Cache DOM references — avoid querying the DOM repeatedly
const container = document.querySelector(".cards");
const inp = document.querySelector(".inp");

// Build a single card's HTML string instead of creating many DOM nodes one by one
function createCardHTML({ name, pic, bio }) {
  return `
    <div class="card">
      <img src="${pic}" alt="${name}" class="bg-img" />
      <div class="blurred-layer" style="background-image: url(${pic})"></div>
      <div class="content">
        <h3>${name}</h3>
        <p>${bio}</p>
      </div>
    </div>
  `;
}

// Render all cards at once using innerHTML — single reflow instead of one per card
function showUsers(arr) {
  container.innerHTML = arr.map(createCardHTML).join("");
}

// Debounce — waits 200ms after user stops typing before filtering
// Prevents filtering on every single keystroke
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

function filterUsers() {
  const query = inp.value.trim().toLowerCase(); // trim whitespace + case-insensitive
  const filtered = query
    ? users.filter(({ name }) => name.toLowerCase().startsWith(query))
    : users; // if input is empty, show all users
  showUsers(filtered);
}

showUsers(users);
inp.addEventListener("input", debounce(filterUsers, 200));