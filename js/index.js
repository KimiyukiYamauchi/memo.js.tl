
const addText = document.getElementById("add-text");
const addButton = document.getElementById("add-button");
const memoList = document.getElementById("memo-list");

// 追加ボタン
addButton.addEventListener("click", function () {

  const memoText = addText.value.trim();

  // 空欄チェック
  if (memoText === "") {
    alert("メモを入力してください");
    return;
  }

  // liを作成
  const li = document.createElement("li");

  // divを作成
  const div = document.createElement("div");

  // pを作成
  const p = document.createElement("p");
  p.textContent = memoText;

  // 削除ボタンを作成
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "削除";

  // 削除処理
  deleteButton.addEventListener("click", function () {
    li.remove();
  });

  // HTML構造を作る
  div.appendChild(p);
  div.appendChild(deleteButton);
  li.appendChild(div);

  // メモ一覧に追加
  memoList.appendChild(li);

  // 入力欄を空にする
  addText.value = "";
});
