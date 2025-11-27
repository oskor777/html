function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();

  if (text === "") return alert("Iltimos task yozing!");

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.innerText = text;

  const editBtn = document.createElement("button");
  editBtn.innerText = "Edit";
  editBtn.onclick = function () {
    const newText = prompt("Yangi matn kiriting:", span.innerText);
    if (newText && newText.trim() !== "") {
      span.innerText = newText.trim();
    }
  };

  const delBtn = document.createElement("button");
  delBtn.innerText = "Delete";
  delBtn.onclick = function () {
    li.remove();
  };

  li.appendChild(span);
  li.appendChild(editBtn);
  li.appendChild(delBtn);

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}
