let xp = 0;

// FEED ELEMENT
const feed = document.getElementById("feed");


// PROFILE IMAGE
document.getElementById("pfpInput").addEventListener("change", e => {
  document.getElementById("pfp").src =
    URL.createObjectURL(e.target.files[0]);
});


// NAME
function updateName() {
  let name = document.getElementById("nameInput").value.trim();
  if (name !== "") {
    document.getElementById("displayName").innerText = name;
  }
}


// XP SYSTEM
function earnXP() {
  xp += 25;
  if (xp > 100) xp = 100;

  document.getElementById("xpBar").style.width = xp + "%";
  document.getElementById("xpText").innerText = xp + " / 100 XP";

  if (xp >= 25) unlockBadge("b1", "🥾 Explorer");
  if (xp >= 50) unlockBadge("b2", "📸 Photographer");
  if (xp >= 75) unlockBadge("b3", "🏔 Trekker");
  if (xp >= 100) unlockBadge("b4", "👑 Master");
}


// BADGES
function unlockBadge(id, name) {
  let b = document.getElementById(id);

  if (!b.classList.contains("unlocked")) {
    b.classList.add("unlocked");

    showPopup("🎉 Congrats! " + name);

    new Audio("https://www.soundjay.com/buttons/sounds/button-3.mp3").play();
  }
}


// POPUP
function showPopup(msg) {
  let p = document.getElementById("popup");
  p.innerText = msg;
  p.style.display = "block";

  setTimeout(() => p.style.display = "none", 2000);
}


// CHECKLIST
function addTask() {
  let input = document.getElementById("taskInput");
  let val = input.value.trim();

  if (val === "") return;

  let li = document.createElement("li");
  li.innerText = val;

  li.onclick = () => li.classList.toggle("done");

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}


// --------------------
// FAKE POSTS
// --------------------
const fakePosts = [
  {
    name: "Daniee",
    img: "images/ki.jpg",
    postImg: "images/pun.jpg",
    caption: "Punakha dzong GUYSSSSS!"
  },
  {
    name: "I love BHUTAN",
    img: "images/gi.jpg",
    postImg: "images/dochula.jpg",
    caption: "The most beautiful place I have ever visited✨"
  },
  {
    name: "Rinchen",
    img: "images/li.jpg",
    postImg: "images/buddha.jpg",
    caption: "Blessed by god."
  }
];


// RENDER FAKE POSTS
fakePosts.forEach(p => {
  let div = document.createElement("div");
  div.className = "post";

  div.innerHTML = `
    <div class="post-header">
      <img src="${p.img}">
      <h4>${p.name}</h4>
    </div>

    <img class="post-img" src="${p.postImg}">
    <p class="caption">${p.caption}</p>
  `;

  feed.appendChild(div);
});


// --------------------
// USER POST
// --------------------
function addPost() {
  let text = document.getElementById("postText").value.trim();
  let file = document.getElementById("postImg").files[0];

  if (text === "" && !file) return;

  let div = document.createElement("div");
  div.className = "post";

  let imgTag = "";

  if (file) {
    imgTag = `<img class="post-img" src="${URL.createObjectURL(file)}">`;
  }

  div.innerHTML = `
    <div class="post-header">
      <img src="${document.getElementById("pfp").src}">
      <h4>${document.getElementById("displayName").innerText}</h4>
    </div>

    ${imgTag}

    <p class="caption">${text}</p>
  `;

  feed.prepend(div);

  document.getElementById("postText").value = "";
  document.getElementById("postImg").value = "";
}