// Form Functions
var total=0

function add(){

var name=document.getElementById("name").value
var age=document.getElementById("age").value

if(name==""||age==""){
alert("Fill all fields")
return
}

var table=document.getElementById("table")

var row=table.insertRow(-1)

var nameColumn=row.insertCell(0)
var ageColumn=row.insertCell(1)
var actionColumn=row.insertCell(2)      

nameColumn.innerHTML=name
ageColumn.innerHTML=age

actionColumn.innerHTML="<button onclick='del(this)'>Delete</button>"

total++

document.getElementById("count").innerHTML="Students: "+total

document.getElementById("name").value=""
document.getElementById("age").value=""

} 
// form input name function or eventhandler
name.oninput = () => {
  if (name.validity.valueMissing) msg.innerText = "Empty!";
  else if (name.validity.patternMismatch) msg.innerText = "Letters only!";
  else msg.innerText = "Good!";
};


// Form Function
function del(btn){

if(confirm("Delete student?")){

btn.parentNode.parentNode.remove()

total--

document.getElementById("count").innerHTML="Students: "+total

}

}
// Form Function
function clearData(){

document.getElementById("name").value=""
document.getElementById("age").value=""

}
document.getElementById("addBtn").addEventListener("click", add);
document.getElementById("clearBtn").addEventListener("click", clearData);
// search Functions
function searchStudent(){

var filter=document.getElementById("search").value.toUpperCase()

var table=document.getElementById("table")

var tr=table.getElementsByTagName("tr")

for(var i=1;i<tr.length;i++){

var td=tr[i].getElementsByTagName("td")[0]

if(td){

var txt=td.textContent||td.innerText

if(txt.toUpperCase().indexOf(filter)>-1){

tr[i].style.display=""

}else{

tr[i].style.display="none"

}

}

}

}
//  theme toggle button event
const themeBtn = document.getElementById('themeBtn');
themeBtn.onclick = () => document.body.classList.toggle('dark');
