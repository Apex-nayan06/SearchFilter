let users = [
  {
    name: "Boys",
    pic: "https://i.pravatar.cc/300?img=1",
    bio: "Silent chaos in a loud world | Not for everyone",
  },
  {
    name: "Amit Kumar",
    pic: "https://images.unsplash.com/photo-1615109398623-88346a601842?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFufGVufDB8fDB8fHww",
    bio: "Coffee, books, and endless dreams.",
  },
  {
    name: "Rohan Verma",
    pic: "https://i.pravatar.cc/300?img=3",
    bio: "Creating memories one click at a time.",
  },
  {
    name: "Aarav Singh",
    pic: "https://i.pravatar.cc/300?img=4",
    bio: "Tech lover | Gamer | Explorer",
  },
  {
    name: "Sneha Gupta",
    pic: "https://i.pravatar.cc/300?img=5",
    bio: "Smiling through every season.",
  },
  {
    name: "Rahul Yadav",
    pic: "https://i.pravatar.cc/300?img=6",
    bio: "Learning something new every day.",
  },
  {
    name: "Ananya Kapoor",
    pic: "https://i.pravatar.cc/300?img=7",
    bio: "Music heals everything.",
  },
  {
    name: "Kabir Mehta",
    pic: "https://i.pravatar.cc/300?img=8",
    bio: "Adventure begins where comfort ends.",
  },
];

// saare users show karna
// filter karna har  baar input karne pe
// show karna filter users

function showUsers(arr){
    arr.forEach(function(user){
const card = document.createElement("div");
card.classList.add("card");

// Image
const img = document.createElement("img");
img.src = user.pic;
img.alt = "";
img.classList.add("bg-img");

// Blurred Layer
const blurredLayer = document.createElement("div");
blurredLayer.style.backgroundImage = `url(${user.pic})`;
blurredLayer.classList.add("blurred-layer");

// Content
const content = document.createElement("div");
content.classList.add("content");

// Heading
const heading = document.createElement("h3");
heading.textContent = user.name;

// Paragraph
const para = document.createElement("p");
para.textContent = user.bio;

// Append elements
content.appendChild(heading);
content.appendChild(para);

card.appendChild(img);
card.appendChild(blurredLayer);
card.appendChild(content);

// Append card to container

document.querySelector(".cards").appendChild(card);
    });
}
showUsers(users);

let inp = document.querySelector(".inp");
inp.addEventListener("input" , function(){
    let newUsers =  users.filter ((user) => {
        return user.name.startsWith(inp.value);
     });
     document.querySelector(".cards").innerHTML = "";
     showUsers(newUsers);
});