//To change the overlay
var pop = document.querySelector(".pop")
var ovr = document.querySelector(".overlay")

/* 
function show()
{
  ovr.style.display="block"
  pop.style.display="block"
}
*/

//Using EventListener
var add_pop = document.getElementById("add")

add_pop.addEventListener("click", function () {
    ovr.style.display = "block"
    pop.style.display = "block"
})

// Close the pop-up and not reload automatically
var btn = document.getElementById("rm")
rm.addEventListener("click", function (event) {
    event.preventDefault()
    ovr.style.display = "none"
    pop.style.display = "none"

})

// Adding the new book 

var btn = document.getElementById("newb")
var cls = document.querySelector(".container")
var rtit = document.getElementById("rtitle")
var rid = document.getElementById("rauthor")
var rdescp = document.getElementById("rdesc")

btn.addEventListener("click", function (event) {
    event.preventDefault()
    var div = document.createElement("div")
    div.setAttribute("class", "book-c")
    div.innerHTML = `<h2>${rtit.value} </h2>
            <h5> ${rid.value}</h5>
            <hr>
            <h3>${rdescp.value}</h3>
            <br> <button onclick="deletes(event)">Delete</button>`
    cls.append(div)
    ovr.style.display = "none"
    pop.style.display = "none"


})


function deletes(event)
{
    event.target.parentElement.remove()
}