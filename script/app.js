let ul = document.querySelector("ul");
let userTask = document.querySelector(".user_task");
let addBtn = document.querySelector(".addBtn");
let ToDoListTitle = document.querySelector(".ToDoList_title");


function addListItem() {
    if (userTask.value) {
        let boxToDoItem = document.createElement("div");
        let liBoxIformation = document.createElement("div");
        let newLi = document.createElement("li");
        let newTime = document.createElement("h3");
        let liBoxBtn = document.createElement("div");
        let checkBtn = document.createElement("img");
        let deleteBtn = document.createElement("img");
        //
        boxToDoItem.classList = "boxToDo_item";
        liBoxIformation.classList = "li_box_info";
        newLi.classList = "boxToDo_item_li";
        newTime.classList = "boxToDo_item_time";
        liBoxBtn.classList = "boxToDo_item_btn";
        deleteBtn.classList = "btn_icon_delete";
        checkBtn.classList = "btn_icon_check";
        //
        checkBtn.setAttribute("src", "./image/check.png");
        deleteBtn.setAttribute("src", "./image/delete.png");
        //
        newLi.textContent = userTask.value;
        userTask.value = "";
        newTime.textContent = new Date().toLocaleString();
        //
        liBoxIformation.append(newLi, newTime);
        liBoxBtn.append(checkBtn, deleteBtn);
        boxToDoItem.append(liBoxIformation, liBoxBtn);
        ul.append(boxToDoItem);
        updateTitle();

        saveToLocalStorage();

    } else {
        alert("لطفا کار خود را وارد کنید");
    };
};
function addListItemWithEnter(event) {
    if (event.key === "Enter" && userTask.value.trim()) {
        let boxToDoItem = document.createElement("div");
        let liBoxIformation = document.createElement("div");
        let newLi = document.createElement("li");
        let newTime = document.createElement("h3");
        let liBoxBtn = document.createElement("div");
        let checkBtn = document.createElement("img");
        let deleteBtn = document.createElement("img");
        //
        boxToDoItem.classList = "boxToDo_item";
        liBoxIformation.classList = "li_box_info";
        newLi.classList = "boxToDo_item_li";
        newTime.classList = "boxToDo_item_time";
        liBoxBtn.classList = "boxToDo_item_btn";
        deleteBtn.classList = "btn_icon_delete";
        checkBtn.classList = "btn_icon_check";
        //
        checkBtn.setAttribute("src", "./image/check.png");
        deleteBtn.setAttribute("src", "./image/delete.png");
        //
        newLi.textContent = userTask.value;
        userTask.value = "";
        newTime.textContent = new Date().toLocaleString();
        //
        liBoxIformation.append(newLi, newTime);
        liBoxBtn.append(checkBtn, deleteBtn);
        boxToDoItem.append(liBoxIformation, liBoxBtn);
        ul.append(boxToDoItem);
        updateTitle();
        saveToLocalStorage();
    }
    else {
        ""
    }
};
function mangeBtn(event) {
    let target = event.target;

    // چک کردن
    if (target.classList.contains("btn_icon_check")) {
        let parentBox = target.closest(".boxToDo_item");
        parentBox.style.cssText = "border-left: 5px solid #48b02c; background: #c7e7be;";
        target.setAttribute("src", "./image/retern.png");
        target.classList.replace("btn_icon_check", "btn_icon_retern");
        // --- اضافه شده: ذخیره پس از تغییر به حالت انجام‌شده
        saveToLocalStorage();
    }
    else if (target.classList.contains("btn_icon_retern")) {
        let parentBox = target.closest(".boxToDo_item");
        parentBox.style.cssText = "background: #ffffff; border-left: 5px solid #3360f2;";
        target.setAttribute("src", "./image/check.png");
        target.classList.replace("btn_icon_retern", "btn_icon_check");
        // --- اضافه شده: ذخیره پس از برگرداندن به حالت انجام‌نشده
        saveToLocalStorage();
    }

    // حذف کردن
    if (target.classList.contains("btn_icon_delete")) {
        let parentBox = target.closest(".boxToDo_item");
        parentBox.remove();
        updateTitle();
        // --- اضافه شده: ذخیره پس از حذف
        saveToLocalStorage();
    }
};
function updateTitle() {
    if (ul.querySelectorAll(".boxToDo_item").length === 0) {
        ToDoListTitle.style.display = "block";
    } else {
        ToDoListTitle.style.display = "none";
    }
};
//localstorage
function saveToLocalStorage() {

    let tasks = [];
    document.querySelectorAll(".boxToDo_item").forEach(item => {
        let text = item.querySelector(".boxToDo_item_li").textContent;
        let time = item.querySelector(".boxToDo_item_time").textContent;
        // let isDone = item.querySelector(".btn_icon_retern") && true || false ;
        let isDone = !!item.querySelector(".btn_icon_retern")  ;
        tasks.push({ text, time, isDone });
    });
    localStorage.setItem("todoList", JSON.stringify(tasks));
};

function loadFromLocalStorage() {

    let savedTasks = JSON.parse(localStorage.getItem("todoList")) || [];
    savedTasks.forEach(task => {
        let boxToDoItem = document.createElement("div");
        let liBoxIformation = document.createElement("div");
        let newLi = document.createElement("li");
        let newTime = document.createElement("h3");
        let liBoxBtn = document.createElement("div");
        let checkBtn = document.createElement("img");
        let deleteBtn = document.createElement("img");
        //
        boxToDoItem.classList = "boxToDo_item";
        liBoxIformation.classList = "li_box_info";
        newLi.classList = "boxToDo_item_li";
        newTime.classList = "boxToDo_item_time";
        liBoxBtn.classList = "boxToDo_item_btn";
        deleteBtn.classList = "btn_icon_delete";

        if (task.isDone) {
            checkBtn.classList = "btn_icon_retern";
            checkBtn.setAttribute("src", "./image/retern.png");
            boxToDoItem.style.cssText = "border-left: 5px solid #48b02c; background: #c7e7be;";
        } else {
            checkBtn.classList = "btn_icon_check";
            checkBtn.setAttribute("src", "./image/check.png");
        }
        deleteBtn.setAttribute("src", "./image/delete.png");

        newLi.textContent = task.text;
        newTime.textContent = task.time;

        liBoxIformation.append(newLi, newTime);
        liBoxBtn.append(checkBtn, deleteBtn);
        boxToDoItem.append(liBoxIformation, liBoxBtn);
        ul.append(boxToDoItem);
    });
    updateTitle();
};

document.addEventListener("DOMContentLoaded", loadFromLocalStorage);
userTask.addEventListener("keydown", addListItemWithEnter);
ul.addEventListener("click", mangeBtn);
addBtn.addEventListener("click", addListItem);
