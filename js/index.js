// HTMLの要素を取得
const addText = document.getElementById("add-text");
const addButton = document.getElementById("add-button");
const memoList = document.getElementById("memo-list");

// localStorageからメモを読み込む
let memos = JSON.parse(localStorage.getItem("memos")) || [];

// メモ一覧を表示する関数
function displayMemos() {
  memoList.innerHTML = "";

  memos.forEach((memo, index) => {
    const li = document.createElement("li");
    const div = document.createElement("div");

    // メモの内容
    const p = document.createElement("p");
    p.textContent = memo.text;

    // 追加日時
    const time = document.createElement("small");
    time.textContent = memo.date;

    // 削除ボタン
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "削除";

    deleteButton.addEventListener("click", () => {
      memos.splice(index, 1);

      localStorage.setItem("memos", JSON.stringify(memos));

      displayMemos();
    });

    // HTMLに追加
    div.appendChild(p);
    div.appendChild(time);
    div.appendChild(deleteButton);

    li.appendChild(div);
    memoList.appendChild(li);
  });
}

// 追加ボタンを押したとき
addButton.addEventListener("click", () => {
  const text = addText.value.trim();

  // 空欄の場合
  if (text === "") {
    addText.classList.add("input-error");
    addText.focus();
    return;
  }

  // 現在の日時を取得
  const now = new Date();
  const date = now.toLocaleString("ja-JP");

  // 新しいメモを作成
  const newMemo = {
    text: text,
    date: date,
  };

  // メモを配列に追加
  memos.push(newMemo);

  // localStorageに保存
  localStorage.setItem("memos", JSON.stringify(memos));

  // 入力欄を空にする
  addText.value = "";
  addText.classList.remove("input-error");

  // メモ一覧を更新
  displayMemos();
});

// 入力したら赤い表示を解除
addText.addEventListener("input", () => {
  addText.classList.remove("input-error");
});

// ページを開いたときに保存済みのメモを表示
displayMemos();
