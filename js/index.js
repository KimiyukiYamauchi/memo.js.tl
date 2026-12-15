// ここに処理を記述する

// HTML要素を取得
const addText = document.getElementById("add-text");
const addButton = document.getElementById("add-button");
const memoList = document.getElementById("memo-list");

// 追加ボタンをクリックしたときの処理
addButton.addEventListener("click", () => {
  // 入力された文字を取得
  const memoText = addText.value;

  // 空欄の場合は追加しない
  if (memoText.trim() === "") {
    return;
  }

  // li要素を作成
  const li = document.createElement("li");

  // div要素を作成
  const div = document.createElement("div");

  // p要素を作成
  const p = document.createElement("p");
  p.textContent = memoText;

  // 削除ボタンを作成
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "削除";

  // 削除ボタンをクリックしたときの処理
  deleteButton.addEventListener("click", () => {
    memoList.removeChild(li);
  });

  // 要素を組み立てる
  div.appendChild(p);
  div.appendChild(deleteButton);
  li.appendChild(div);

  // メモ一覧に追加
  memoList.appendChild(li);

  // 入力欄を空にする
  addText.value = "";
});
