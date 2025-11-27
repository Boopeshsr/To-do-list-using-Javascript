var ul = document.getElementById("list_container")
    var inp = document.getElementById("input")

    function add(){
        var listitem = document.createElement("li")
        listitem.innerHTML = inp.value + "<button onclick='deleteItem(event)'>Delete</button>"
        ul.append(listitem)
    }

    function deleteItem(){
        event.target.parentElement.remove() 
    }