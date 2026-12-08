const addText = document.getElementById("add-text");
const addButton = document.getElementById("add-button");
const memoList = document.getElementById("memo-list");

addButton.addEventListener("click", () => {
    const text = addText.value;

    if (text === "") {
        return;
    }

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
    memoList.appendChild(li);

    addText.value = "";
})// 
