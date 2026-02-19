const api = "https://6993274e8f29113acd4028d6.mockapi.io/api/add"
const box1 = document.querySelector(".box1")
const addForm = document.querySelector(".addForm")
const submit = document.querySelector(".submit")
const idx = null


async function getUser() {
    try {
        let resonse = await fetch(api)
        let data = await resonse.json()
        Showuser(data)
    }
    catch (error) {
        console.log(error);

    }
}



async function postUser(obj) {
    try {
        let resonse = await fetch(api, {
            method: "Post",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(obj)
        })
    } catch (error) {
   
    }
    getUser()
}

addForm.onsubmit = (event) => {
    event.preventDefault()
    let obj = {
        name: addForm["name"].value,
        avatar: addForm["avatar"].value,
        createdAt: addForm["createdAt"].value,
    }
    postUser(obj)
    addForm.reset()
    // if (submit.innerHTML == "Edit") {
    //     event.preventDefault()
    //     event.map((el) => {
    //         if (el.id == idx) {
    //             return obj
    //         }
    //         return el
    //     })
    //     submit.innerHTML = "Add"
    //     idx = null
    // }
    // else {
    //     event.push(obj)
    // }
    // addForm.reset()
    // Showuser()
}


async function deleteUser(id) {
    try {
        let deletus = await fetch(`${api}/${id}`, {
            method: "DELETE",

        })
        getUser()
    } catch (error) {
        console.log(error)
    }
}





function Showuser(data) {
    box1.innerHTML = ""
    data.forEach((el, i) => {

        let h2 = document.createElement("h2")
        let img = document.createElement("img")
        let h2cr = document.createElement("h2")
        let box = document.createElement("div")
        let btndelet = document.createElement("button")
        let btnedit = document.createElement("button")

        h2.innerHTML = el.name
        img.src = el.avatar
        h2cr.innerHTML = el.createdAt
        btndelet.innerHTML = "Delete"
        btnedit.innerHTML = "Edit"

        btndelet.onclick = () => {
            deleteUser(el.id)
        }
        btnedit.onclick = () => {
            editUser(el)
        }

        img.className = "img"
        box.classList = "box"

        box.append(img, h2, h2cr, btndelet, btnedit)
        box1.append(box)
    });
}
async function editUser(el) {
    // idx = el.id
    submit.innerHTML = "Edit"
    addForm["name"].value = el.name
    addForm["avatar"].value = el.avatar
    addForm["createdAt"].value = el.createdAt
    try {
        let res = await fetch(`${api}/${el.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(el)

        })
    } catch (error) {
        console.log(error);

    }

}
getUser()

