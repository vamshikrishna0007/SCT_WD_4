 function addTask(){

      let taskInput = document.getElementById("taskInput");
      let taskDateTime = document.getElementById("taskDateTime");
      let taskList = document.getElementById("taskList");

      let taskText = taskInput.value.trim();
      let dateTime = taskDateTime.value;

      if(taskText === ""){
        alert("Please enter a task");
        return;
      }

      let li = document.createElement("li");

      let taskInfo = document.createElement("div");
      taskInfo.classList.add("task-info");

      let taskSpan = document.createElement("span");
      taskSpan.innerText = taskText;

      let time = document.createElement("small");
      time.innerText = dateTime
        ? "Due: " + dateTime.replace("T"," ")
        : "No Date & Time";

      taskInfo.appendChild(taskSpan);
      taskInfo.appendChild(time);

      let buttonDiv = document.createElement("div");
      buttonDiv.classList.add("task-buttons");

      // Complete Button
      let completeBtn = document.createElement("button");
      completeBtn.innerText = "Complete";
      completeBtn.classList.add("complete-btn");

      completeBtn.onclick = function(){
        taskSpan.classList.toggle("completed");
      };

      // Edit Button
      let editBtn = document.createElement("button");
      editBtn.innerText = "Edit";
      editBtn.classList.add("edit-btn");

      editBtn.onclick = function(){

        let updatedTask = prompt(
          "Edit your task",
          taskSpan.innerText
        );

        if(updatedTask !== null && updatedTask.trim() !== ""){
          taskSpan.innerText = updatedTask;
        }
      };

      // Delete Button
      let deleteBtn = document.createElement("button");
      deleteBtn.innerText = "Delete";
      deleteBtn.classList.add("delete-btn");

      deleteBtn.onclick = function(){
        li.remove();
      };

      buttonDiv.appendChild(completeBtn);
      buttonDiv.appendChild(editBtn);
      buttonDiv.appendChild(deleteBtn);

      li.appendChild(taskInfo);
      li.appendChild(buttonDiv);

      taskList.appendChild(li);

      taskInput.value = "";
      taskDateTime.value = "";
    }