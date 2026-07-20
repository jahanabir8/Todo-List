const textInput = document.getElementById("task__input");
const addTask = document.getElementById("create");

const todoTask = document.getElementById("todo__task");

addTask.addEventListener("click", () => {
  let task = document.createElement("div");
  task.classList.add("task");

  let li = document.createElement("li");
  task.appendChild(li);
  li.innerText = textInput.value;

  let checkBtn = document.createElement("button");
  checkBtn.classList.add("check__btn");
  checkBtn.innerText = "check";
  task.appendChild(checkBtn);

  let deleteBtn = document.createElement("button");
  deleteBtn.classList.add("delete__btn");
  deleteBtn.innerText = "delete";
  task.appendChild(deleteBtn);

  if (textInput.value === "") {
    alert("Please Add Task");
  } else {
    todoTask.appendChild(task);
  }
  textInput.value = "";

  checkBtn.addEventListener("click", () => {
    if (li.classList.contains("lineThrough")) {
      li.classList.remove("lineThrough");
      checkBtn.innerText = "Check";
    } else {
      li.classList.add("lineThrough");
      checkBtn.innerText = "Uncheck";
    }
  });

  deleteBtn.addEventListener("click", (e) => {
    e.target.parentElement.remove();
  });


});


  const clearBtn = document.getElementById("clear");
  clearBtn.addEventListener("click", () => {
    const tasks = document.querySelectorAll(".task");
    tasks.forEach((task) => {
      task.remove();
    });
  });
