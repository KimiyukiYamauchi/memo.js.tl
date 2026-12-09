// メモを保存する配列
const memoList = JSON.parse(localStorage.getItem("memoList")) || [];

// HTML要素を取得
const addText = document.getElementById("add-text");
const addButton = document.getElementById("add-button");
const memoArea = document.getElementById("memo-list");
const errorMessage = document.getElementById("error-message");

// 追加ボタンをクリックしたときの処理
addButton.addEventListener("click", function () {
  // 入力された文字を取得
  const memoText = addText.value;

  // 入力が空の場合は追加しない
  //if (memoText.trim() === "") {
  //return;
  //}

  // 入力が空の場合
  if (memoText.trim() === "") {
    // エラーメッセージを表示
    errorMessage.textContent = "メモを入力してください";

    // 入力欄を赤く光らせる
    addText.classList.add("error");

    // 1秒後に赤い光を消す
    setTimeout(function () {
      addText.classList.remove("error");
    }, 1000);

    return;
  }

  // 正常に入力されていたらエラーメッセージを消す
  errorMessage.textContent = "";

  // 現在の日時を取得
  const now = new Date();
  const dateText = now.toLocaleString("ja-JP");

  // メモと追加日時を配列に追加
  memoList.push({
    text: memoText,
    date: dateText,
  });

  // localStorageに保存
  localStorage.setItem("memoList", JSON.stringify(memoList));

  // 入力欄を空にする
  addText.value = "";

  // メモ一覧を再表示
  displayMemos();
});

// メモ一覧を表示する関数
function displayMemos() {
  // 一度一覧を空にする
  memoArea.innerHTML = "";

  // 配列の中身を1つずつ取り出す
  memoList.forEach(function (memo, index) {
    // li要素を作成
    const li = document.createElement("li");

    // div要素を作成
    const div = document.createElement("div");

    // p要素を作成
    const p = document.createElement("p");

    // メモの内容を設定
    p.textContent = memo.text;

    // 追加日時を表示する要素を作成
    const date = document.createElement("small");
    date.textContent = `  ${memo.date}追加`;

    // 削除ボタンを作成
    const deleteButton = document.createElement("button");

    deleteButton.textContent = "削除";

    // 削除ボタンをクリックしたときの処理
    deleteButton.addEventListener("click", function () {
      // 配列から該当するメモを削除
      memoList.splice(index, 1);

      // localStorageを更新
      localStorage.setItem("memoList", JSON.stringify(memoList));

      // メモ一覧を再表示
      displayMemos();
    });

    // HTML要素を組み立てる
    div.appendChild(p);
    div.appendChild(date);
    div.appendChild(deleteButton);
    li.appendChild(div);

    // メモ一覧に追加
    memoArea.appendChild(li);
  });
}

// ページ読み込み時に保存済みメモを表示
displayMemos();
