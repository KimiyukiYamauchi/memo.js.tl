const input = document.getElementById("add-text");
const addButton = document.getElementById("add-button");
const memoList = document.getElementById("memo-list");

// メモの追加
addButton.addEventListener("click", function() {
    const memoText = input.value;

    if (memoText.trim() === "") {
        return;
    }

    const li = document.createElement("li");
    const div = document.createElement("div");
    const p = document.createElement("p");
    const deleteButton = document.createElement("button");

    p.textContent = memoText;
    deleteButton.textContent = "削除";

    div.appendChild(p);
    div.appendChild(deleteButton);
    li.appendChild(div);

    memoList.appendChild(li);

    input.value = "";
});

// メモの削除
memoList.addEventListener("click", function(event) {
    if (event.target.tagName === "BUTTON") {
        event.target.closest("li").remove();
    }
});