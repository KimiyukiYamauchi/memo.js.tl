// ここに処理を記述する
const STORAGE_KEY = "simple_memo_app_data";

const addText = document.getElementById("add-text");
const addButton = document.getElementById("add-button");
const memoList = document.getElementById("memo-list");

const loadMemos = () => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
        return JSON.parse(savedData);
    }
    return [{ text: "本を読む", createdAt: "初期サンプル" }];
};

let memos = loadMemos();

const saveMemos = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memos));
};

const getFormattedDate = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    return `${year}/${month}/${day} ${hours}:${minutes}`;
};

const renderMemos = () => {
    memoList.innerHTML = "";
    
    memos.forEach((memo, index) => {
        const li = document.createElement("li");
        const div = document.createElement("div");
        
        const p = document.createElement("p");
        p.textContent = memo.text;
        
        const dateSpan = document.createElement("span");
        dateSpan.textContent = `(${memo.createdAt})`;
        dateSpan.classList.add("memo-date");
        
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "削除";
        deleteButton.addEventListener("click", () => {
            memos.splice(index, 1);
            saveMemos();
            renderMemos();
        });
        
        div.appendChild(p);
        div.appendChild(dateSpan);
        div.appendChild(deleteButton);
        li.appendChild(div);
        memoList.appendChild(li);
    });
};

addButton.addEventListener("click", () => {
    const text = addText.value.trim();
    
    if (text === "") {
        addText.classList.add("input-error");
        addText.placeholder = "メモを入力してください！";
        addText.focus();
        return;
    }
    
    addText.classList.remove("input-error");
    addText.placeholder = "";
    
    memos.push({
        text: text,
        createdAt: getFormattedDate(),
    });
    
    addText.value = "";
    saveMemos();
    renderMemos();
});

addText.addEventListener("input", () => {
    if (addText.value.trim() !== "") {
        addText.classList.remove("input-error");
        addText.placeholder = "";
    }
});

renderMemos();