const room = document.getElementById("room");
const avatar = document.getElementById("avatar");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const list = document.getElementById("list");

let pos = { x: 120, y: 360 };
const STEP = 10;

const artworks = [
  { id: 1, title: "Serie Neon", img: "https://images.unsplash.com/photo-1504198453319-5ce911bafcde?w=800", x: 220, y: 120 },
  { id: 2, title: "Rostos", img: "https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?w=800", x: 520, y: 120 },
  { id: 3, title: "Paisagens Vintage", img: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800", x: 360, y: 320 },
];

function renderArtworks() {
  room.querySelectorAll(".artwork").forEach(a => a.remove());
  list.innerHTML = "";

  artworks.forEach(a => {
    const div = document.createElement("div");
    div.className = "artwork";
    div.style.left = (a.x - 80) + "px";
    div.style.top = (a.y - 55) + "px";
    div.innerHTML = `<img src="${a.img}" alt="${a.title}" />`;
    div.onclick = () => tryOpen(a);
    room.appendChild(div);

    const li = document.createElement("li");
    li.textContent = a.title;
    li.onclick = () => tryOpen(a);
    list.appendChild(li);
  });
}

function moveAvatar() {
  avatar.style.left = pos.x + "px";
  avatar.style.top = pos.y + "px";
}

function distance(a, b) {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
}

function tryOpen(a) {
  if (distance(pos, { x: a.x, y: a.y }) < 120) {
    openModal(a);
  } else {
    pos.x = Math.min(Math.max(a.x - 40, 20), room.clientWidth - 60);
    pos.y = Math.min(Math.max(a.y + 80, 20), room.clientHeight - 72);
    moveAvatar();
  }
}

function openModal(a) {
  modal.style.display = "flex";
  modalImg.src = a.img;
  modalTitle.textContent = a.title;
}

function closeModal() {
  modal.style.display = "none";
}

window.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();
  if (key === "arrowup" || key === "w") pos.y -= STEP;
  if (key === "arrowdown" || key === "s") pos.y += STEP;
  if (key === "arrowleft" || key === "a") pos.x -= STEP;
  if (key === "arrowright" || key === "d") pos.x += STEP;

  pos.x = Math.max(20, Math.min(room.clientWidth - 60, pos.x));
  pos.y = Math.max(20, Math.min(room.clientHeight - 72, pos.y));

  moveAvatar();
});

renderArtworks();
moveAvatar();

