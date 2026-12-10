const addText = document.getElementById("add-text");
const addButton = document.getElementById("add-button");
const memoList = document.getElementById("memo-list");

addButton.addEventListener("click", () => {
  const text = addText.value;
  if (text.trim() === "") {
    return;
  }

  const item = document.createElement("li");
  const content = document.createElement("div");
  const memo = document.createElement("p");
  const deleteButton = document.createElement("button");
  const createdAt = new Date();
  const date = `${createdAt.getFullYear()}/${createdAt.getMonth() + 1}/${createdAt.getDate()}`;

  memo.textContent = `${text}(${date})`;
  deleteButton.type = "button";
  deleteButton.textContent = "削除";
  content.append(memo, deleteButton);
  item.append(content);
  memoList.append(item);

  addText.value = "";
});

memoList.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) {
    return;
  }

  const deleteButton = event.target.closest("button");
  if (!deleteButton || !memoList.contains(deleteButton)) {
    return;
  }

  deleteButton.closest("li")?.remove();
});
