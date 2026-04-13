let students = JSON.parse(localStorage.getItem("students")) || [];

function saveToStorage(){
localStorage.setItem("students", JSON.stringify(students));
}

/* LOGIN */
function login(){
let u=document.getElementById("loginUser").value;
let p=document.getElementById("loginPass").value;

let error=document.getElementById("loginError");

if(u==="admin" && p==="1234"){
document.getElementById("loginPage").style.display="none";
document.getElementById("app").style.display="flex";
}
else{
error.innerText="Invalid username or password";
}
}

function logout(){location.reload();}

/* NAVIGATION */
function showPage(page){
document.querySelectorAll(".page").forEach(p=>p.style.display="none");
document.getElementById(page).style.display="block";
}

/* ACTIVE SIDEBAR */
function setActive(el){
document.querySelectorAll(".sidebar li").forEach(li=>{
li.classList.remove("active");
});
el.classList.add("active");
}

/* MODAL */
function openModal(){
document.getElementById("modal").classList.add("show");
}

function closeModal(){
document.getElementById("modal").classList.remove("show");
}

/* SUBJECTS */
function getSubjects(cls){
cls=Number(cls);

if(cls>=1 && cls<=6){
return [
"English","Kiswahili","Mathematics",
"Environmental Activities","Religious Education","Creative Arts"
];
}

if(cls>=7 && cls<=9){
return [
"English","Kiswahili","Mathematics",
"Integrated Science","Social Studies",
"Pre-Technical Studies","Business Studies","Agriculture"
];
}

return [];
}

function loadSubjects(){
let cls=document.getElementById("cls").value;
let box=document.getElementById("subjectBox");
box.innerHTML="";

getSubjects(cls).forEach(sub=>{
box.innerHTML+=`
<div>
${sub}: <input type="number" data-sub="${sub}" min="0" max="100">
</div>`;
});
}

/* SAVE */
function saveStudent(){

let id=document.getElementById("id").value;
let name=document.getElementById("name").value;
let cls=document.getElementById("cls").value;
let stream=document.getElementById("stream").value;

let inputs=document.querySelectorAll("#subjectBox input");

let subjects={};

inputs.forEach(i=>{
subjects[i.dataset.sub]=Number(i.value)||0;
});

students.push({
id,name,cls,stream,
att:"Not marked",
subjects
});

saveToStorage();
render();
closeModal();
}

/* ATTENDANCE */
function mark(i,status){
students[i].att=status;
saveToStorage();
render();
}

/* RENDER */
function render(){

let table=document.getElementById("studentTable");
let att=document.getElementById("attendanceTable");

table.innerHTML="";
att.innerHTML="";

students.forEach((s,i)=>{

table.innerHTML+=`
<tr>
<td>${s.id}</td>
<td>${s.name}</td>
<td>${s.cls}</td>
<td>${s.stream}</td>
<td>${s.att}</td>
</tr>`;

att.innerHTML+=`
<tr>
<td>${s.name}</td>
<td>${s.att}</td>
<td>
<button onclick="mark(${i},'Present')" style="background:green;">Present</button>
<button onclick="mark(${i},'Absent')" style="background:red;">Absent</button>
</td>
</tr>`;
});

document.getElementById("totalStudents").innerText=students.length;

document.getElementById("gradesView").innerHTML=
students.map(s=>{
let vals=Object.values(s.subjects||{});
let avg=vals.length?(vals.reduce((a,b)=>a+b,0)/vals.length).toFixed(1):0;
return `<div><b>${s.name}</b> Average: ${avg}</div>`;
}).join("");

document.getElementById("reportsView").innerHTML=
students.map(s=>`<div>${s.name} - ${s.att}</div>`).join("");
}

render();