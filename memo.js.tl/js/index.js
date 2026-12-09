const addText = document.getElementById("add-text");
const addButton = document.getElementById("add-button");
const memoList = document.getElementById("memo-list");

const createMemo = (text) => {
  const li = document.createElement("li");
  const div = document.createElement("div");

  const p = document.createElement("p");
  p.textContent = text;

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "削除";

  deleteButton.addEventListener("click", () => {
    memoList.removeChild(li);
  });

  div.appendChild(p);
  div.appendChild(deleteButton);
  li.appendChild(div);

  memoList.appendChild(li);
};

addButton.addEventListener("click", () => {
  const text = addText.value.trim();

  if (text === "") return;

  createMemo(text);

  addText.value = "";
});

const initialDeleteButtons = document.querySelectorAll("#memo-list button");
initialDeleteButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    const targetLi = event.target.closest("li");
    memoList.removeChild(targetLi);
  });
});
