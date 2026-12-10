
// HTML要素を取得
const memoInput = document.getElementById("memoInput");
const addButton = document.getElementById("addButton");
const memoList = document.getElementById("memoList");

// メモを追加する処理
addButton.addEventListener("click", function () {

  // 入力内容を取得
  const memoText = memoInput.value;

  // 空欄の場合は追加しない
  if (memoText.trim() === "") {
    return;
  }

  // メモを表示する要素を作成
  const li = document.createElement("li");
  li.textContent = memoText;

  // 削除ボタンを作成
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "削除";

  // 削除ボタンの処理
  deleteButton.addEventListener("click", function () {
    li.remove();
  });

  // メモに削除ボタンを追加
  li.appendChild(deleteButton);

  // メモ一覧に追加
  memoList.appendChild(li);

  // 入力欄を空にする
  memoInput.value = "";
});

