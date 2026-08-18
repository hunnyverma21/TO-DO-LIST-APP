function addTask() {
  let input = document.querySelector("#taskinput");
  let tasktext = input.value;
  if (tasktext.trim() === "") return;
  let li = document.createElement("li");
  li.textContent=tasktext;
  let deletebtn = document.createElement("button");
  deletebtn.className="delete";
  deletebtn.innerText="Delete"
deletebtn.onclick=function(){
li.remove();
  };
  li.appendChild(deletebtn);
  document.getElementById("tasklist").appendChild(li);
  input.value="";
  console.log(li.innerText);
}
