let inp = document.querySelector("#input")

function display(alpha){
 inp.innerText = inp.innerText+alpha
}
function space() {
    inp.innerHTML= inp.innerText +'&nbsp'
    
}
function backspace() {
    inp.innerText= inp.innerText.slice(0,-1)
    
}
function clears(){
    inp.innerText = ""
}