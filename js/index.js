// ここに処理を記述する
const input = document.getElementById("add-text");
const addButton = document.getElementById("add-button");
const memoList = document.getElementById("memo-list");

// メモを1件作る関数
function createMemo(text) {
  const li = document.createElement("li");
  const div = document.createElement("div");
  const p = document.createElement("p");
  const deleteButton = document.createElement("button");

  p.textContent = text;
  deleteButton.textContent = "削除";

  deleteButton.addEventListener("click", () => {
    li.remove();
  });

  div.appendChild(p);
  div.appendChild(deleteButton);
  li.appendChild(div);

  return li;
}

// 追加ボタン
addButton.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") return;

  memoList.appendChild(createMemo(text));
  input.value = "";
});

// 最初から書いてある「本を読む」の削除ボタンも動くようにする
document.querySelectorAll("#memo-list button").forEach((button) => {
  button.addEventListener("click", () => {
    button.closest("li").remove();
  });
});