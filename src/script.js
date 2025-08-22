const cards = document.querySelectorAll('.card');
const lists = document.querySelectorAll('.list');

// console.log(cards);
// console.log(lists);
const input = document.querySelector("input");
const button = document.querySelector("button");
const todoList = document.getElementById("list1");

button.addEventListener("click", () => {
  const value = input.value.trim();
  if (!value) return;

  const newCard = document.createElement("div");
  newCard.className = "card bg-white p-2 mt-2 rounded-md shadow cursor-move";
  newCard.draggable = true;
  newCard.textContent = value;
  newCard.id = "card" + Date.now();

  // attach drag events to new card
  newCard.addEventListener("dragstart", dragStart);
  newCard.addEventListener("dragend", dragEnd);

  todoList.appendChild(newCard);
  input.value = "";
});


for (const card of cards) {
  card.addEventListener('dragstart', dragStart);
  card.addEventListener('dragend', dragEnd);
}

for (const list of lists) {
  list.addEventListener("dragover", dragOver);
  list.addEventListener("dragenter", dragEnter);
  list.addEventListener("dragleave", dragLeave);
  list.addEventListener("drop", dragDrop);
}

function dragStart(e) {

  // this have an id of what card we choose
  e.dataTransfer.setData("text/plain", this.id);
}

function dragEnd() {
  console.log('Moved Successfully');
}

function dragOver(e) {
  e.preventDefault();
}

function dragEnter(e) {
  e.preventDefault();
}

function dragLeave() {

}

function dragDrop(e) {
  const id = e.dataTransfer.getData("text/plain")

  const card = document.getElementById(id);
  this.appendChild(card)
}