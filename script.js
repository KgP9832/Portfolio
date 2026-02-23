const roles=["MCA Student","Full Stack Developer","Problem Solver","Tech Enthusiast"];
let i=0,j=0,current="",isDeleting=false;

function type(){
let element=document.getElementById("typing");

if(i>=roles.length) i=0;
current=roles[i];

if(!isDeleting){
element.textContent=current.substring(0,j++);
if(j>current.length){
isDeleting=true;
setTimeout(type,1000);
return;
}
}else{
element.textContent=current.substring(0,j--);
if(j==0){
isDeleting=false;
i++;
}
}

setTimeout(type,100);
}
type();

window.addEventListener("scroll",()=>{
document.querySelectorAll(".progress div").forEach(bar=>{
let rect=bar.getBoundingClientRect();
if(rect.top<window.innerHeight){
bar.style.width=bar.getAttribute("data-width");
}
});
});