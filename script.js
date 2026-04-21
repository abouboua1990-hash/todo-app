const input=document.getElementById("taskInput");
const button=document.getElementById("addBtn");
const list=document.getElementById("list");
button.onclick= ()=> {
  if (input.value==="")  return;
  
  const li=document.createElement("li");
  li.textContent=input.value;

  li.onclick=() => {
  li.classList.toggle("done");
  };

const delbtn=document.createElement("button");
delbtn.textContent="❌";
delbtn.onclick=(e)=> {
    e.stopPropagation();
    li.remove();
};
li.appendChild(delbtn);
list.appendChild(li)
input.value="";
};
