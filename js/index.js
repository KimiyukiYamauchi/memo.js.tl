
let memoList = ["本を読む"];

const addButton = document.getElementById("add-button");
const addText = document.getElementById("add-text");
const memoListEl = document.getElementById("memo-list");

// メモを追加
addButton.addEventListener("click", () => {
  const text = addText.value.trim();

  if (text === "") return;

  memoList.push(text);
  addText.value = "";

  renderMemoList();
});

// メモ一覧を表示
function renderMemoList() {
  memoListEl.innerHTML = "";

  memoList.forEach((memo, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <p>${memo}</p>
      <button onclick="deleteMemo(${index})">削除</button>
    `;

    memoListEl.appendChild(li);
  });
}

// メモを削除
function deleteMemo(index) {
  memoList.splice(index, 1);
  renderMemoList();
}

// 最初の表示
renderMemoList();



