import arr from "./drop-down-minor-svgrepo-com.svg"
import { projectfactory } from "./todo";

export let disp = (function displayController() {
    let show = 0;
    let current;
    let diary = {};
    const area = document.querySelector(".content");
    const addbtn = document.querySelector(".new");
    const form = document.querySelector("form")

    const title = document.querySelector(".title")
    const desc = document.querySelector(".desc")
    const dd = document.querySelector(".dd")

    const submit = document.querySelector(".submit")
    const submittodo = document.querySelector(".submittodo")
    const input = document.querySelector("input[type='text']")

    submittodo.addEventListener("click", (e) => {
        e.preventDefault();
        document.querySelector(".todo").classList.add("invisible")
        createTodo();
        saveData();
    })

    addbtn.addEventListener("click", () => {
        form.classList.remove("invisible")

    })

    submit.addEventListener("click", (e) => {
        e.preventDefault();

        addnewproject();
        saveData();
        form.classList.add("invisible")

    })

    return { area, addbtn, submit, form, input, show, current, title, desc, dd, diary };



})();



export function addnewproject(project = 0) {
    const prt = document.createElement("div");
    const pname = document.createElement("div");
    const arrow = document.createElement("img");
    const btn = document.createElement("button");

    btn.textContent = "+"
    btn.addEventListener("click", (e) => {
        document.querySelector(".todo").classList.remove("invisible")
        disp.current = e;
    })

    if (project == 0) {
        pname.textContent = disp.input.value;
        disp.diary[disp.input.value] = new projectfactory(disp.input.value);
    }
    else {
        pname.textContent = project;
       
    }

    pname.classList.add("pname")
    arrow.setAttribute("src", arr)
    dropdown(arrow);

    prt.classList.add("item");

    prt.dataset.id = `${disp.input.value}`
    if(project){
        prt.dataset.id= project;
        project=0;
    }
    prt.appendChild(pname);
    pname.appendChild(arrow);
    pname.appendChild(btn);

    disp.area.appendChild(prt);
}


function createTodo(todos = 0,project=0) {
    let item,idd;
    const todo = document.createElement("p");
    if (project==0) {
        item = disp.current.target.closest(".item") 
    }
    else item = document.querySelector(`[data-id='${project}']`)
    
    idd = item.dataset.id;
    
    console.log(item)
    
    console.log(idd)
    if (!disp.show) {
        todo.classList.add("todo", "invisible");
    }
    else todo.classList.add("todo");
    if (todos == 0) {
        disp.diary[idd].addTodo(disp.title.value, disp.desc.value, disp.dd.value);
    }
    else {disp.diary[project][todos.title]=todos;}
    let object = todos ? todos : disp.diary[idd][disp.title.value];

    for (let keys in object) {
        todo.innerHTML += `${keys} : ${object[keys]} <br>`;
    }

    console.log(disp.diary)
    item.appendChild(todo);
}

function dropdown(arr) {

    arr.addEventListener("click", (e) => {
        arr.classList.toggle("clicked");
        let node = e.target.closest(".item").querySelectorAll(".todo")
        Array.from(node).forEach((item) => {
            if (!disp.show) {
                item.classList.remove("invisible");
            }
            else item.classList.add("invisible");
        })
        change();
    })
}

export function change() {

    disp.show = disp.show ? 0 : 1;


}


function saveData() {
    window.localStorage.setItem("projectdiary", JSON.stringify(disp.diary))
}

function getData() {
    if (localStorage.getItem("projectdiary")) {
        let dummy = JSON.parse(localStorage.getItem("projectdiary"));
        console.log(dummy)
        for (let project in dummy) {
            console.log(project)
            addnewproject(project);
            disp.diary[project] = projectfactory.fromJSON(project);
            for (let todos in dummy[project]) {
                if (todos != "ProjectName") {
                    console.log(dummy[project][todos])
                    createTodo(dummy[project][todos],project);
                }
            }
        }

    }
}

document.addEventListener("DOMContentLoaded", () => {
    getData();
})