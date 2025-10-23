var nan=document.getElementById("example")
var input=document.getElementById("input")
function add(){
    var sai= document.createElement("li")
    sai.innerHTML= "<div class='container text-center'><div class='row'><div class='col'>"+input.value+ " </div><div class='col'><button onclick='deleteItem1(event)'>delete</button></div></div></div></div>"
    nan.appendChild(sai)


}
function deleteItem(event){
    event.target.parentElement.parentElement.parentElement.parentElement.remove()

}
function deleteItem1(event){
    event.target.parentElement.parentElement.parentElement.parentElement.remove()
}