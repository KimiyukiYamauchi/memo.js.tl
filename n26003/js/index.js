
// HTML要素を取得
const addText = document.getElementById("add-text");
const addButton = document.getElementById("add-button");
const memoList = document.getElementById("memo-list");
const emptyMessage = document.getElementById("empty-message");
const memoCount = document.getElementById("memo-count");

// 保存データを読み込む
let memos = JSON.parse(localStorage.getItem("memos")) || [];

// メモを保存する関数
function saveMemos() {
  localStorage.setItem("memos", JSON.stringify(memos));
}

// メモ一覧を表示する関数
function renderMemos() {
  // 一度一覧を空にする
  memoList.innerHTML = "";

  // メモの件数を更新
  memoCount.textContent = memos.length;

  // メモがない場合
  if (memos.length === 0) {
    emptyMessage.classList.remove("hidden");
  } else {
    emptyMessage.classList.add("hidden");
  }

  // メモを1つずつ表示
  memos.forEach((memo) => {
    // li要素
    const li = document.createElement("li");

    // div要素
    const div = document.createElement("div");

    // メモの文字と日付
    const textArea = document.createElement("div");
    textArea.className = "text-area";

    const p = document.createElement("p");
    p.className = "memo-text";
    p.textContent = memo.text;

    const date = document.createElement("span");
    date.className = "memo-date";
    date.textContent = memo.date;

    textArea.appendChild(p);
    textArea.appendChild(date);

    // 削除ボタン
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "削除";
    deleteButton.className = "delete-button";

    // 削除ボタンを押したとき
    deleteButton.addEventListener("click", () => {
      memos = memos.filter((item) => item.id !== memo.id);

      // 削除後に保存
      saveMemos();

      // 一覧を更新
      renderMemos();
    });

    // 要素を組み立てる
    div.appendChild(textArea);
    div.appendChild(deleteButton);
    li.appendChild(div);

    memoList.appendChild(li);
  });
}

// メモを追加する関数
function addMemo() {
  const text = addText.value.trim();

  // 空欄なら追加しない
  if (text === "") {
    addText.focus();
    return;
  }

  // 新しいメモを作成
  const newMemo = {
    id: Date.now(),
    text: text,
    date: new Date().toLocaleString("ja-JP")
  };

  // 配列に追加
  memos.push(newMemo);

  // localStorageに保存
  saveMemos();

  // 画面を更新
  renderMemos();

  // 入力欄を空にする
  addText.value = "";
  addText.focus();
}

// 追加ボタンをクリックしたとき
addButton.addEventListener("click", addMemo);

// Enterキーでも追加できる
addText.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addMemo();
  }
});

// 最初に保存済みメモを表示
renderMemos();
