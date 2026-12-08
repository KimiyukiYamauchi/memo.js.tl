const input = document.getElementById("add-text");
const addButton = document.getElementById("add-button");
const memoList = document.getElementById("memo-list");

const error = document.createElement("p");
error.style.color = "red";
addButton.after(error);

let memos = JSON.parse(localStorage.getItem("memos") || "[]");

function saveMemos() {
  localStorage.setItem("memos", JSON.stringify(memos));
}

function renderMemos() {
  memoList.replaceChildren();

  memos.forEach((memo, index) => {
    const li = document.createElement("li");
    const div = document.createElement("div");
    const p = document.createElement("p");
    const date = document.createElement("small");
    const button = document.createElement("button");

    p.textContent = memo.text;
    date.textContent = memo.date;
    button.textContent = "削除";

    button.addEventListener("click", () => {
      memos.splice(index, 1);
      saveMemos();
      renderMemos();
    });

    div.append(p, date, button);
    li.append(div);
    memoList.append(li);
  });
}

function addMemo() {
  const text = input.value.trim();

  if (text === "") {
    error.textContent = "メモを入力してください。";
    return;
  }

  memos.push({
    text: text,
    date: new Date().toLocaleString("ja-JP")
  });

  saveMemos();
  renderMemos();

  input.value = "";
  error.textContent = "";
  input.focus();
}

addButton.addEventListener("click", addMemo);

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.isComposing) {
    addMemo();
  }
});

renderMemos();
