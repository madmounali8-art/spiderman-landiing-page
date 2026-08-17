let btnDArk = document.getElementById("btnDark");
let btnwhite = document.getElementById("btnWhite");
let openBtn = document.getElementById("open");
let closeBtn = document.getElementById("close");
let nav = document.getElementById("nav");



let content = document.querySelector('.content')
btnDark.onclick = function(){
    content.style.backgroundColor = "black";
    btnDark.classList.add("hide")
    btnWhite.classList.remove("hide")

    content.style.color = "white";

}
btnWhite.onclick = function(){
    content.style.backgroundColor = "white";
    btnDark.classList.remove("hide")
    btnWhite.classList.add("hide")
    content.style.color = "black";
}
if(innerWidth <= 768) {
   closeBtn.classList.remove("hide");
closeBtn.onclick =function(){
    
    nav.classList.add('hide');
    closeBtn.classList.add('hide');
    openBtn.classList.remove('hide');
}
openBtn.onclick = function(){
    nav.classList.remove('hide');
    closeBtn.classList.remove('hide');
    openBtn.classList.add('hide');

} 
}