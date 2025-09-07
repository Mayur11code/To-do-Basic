import { addnewproject } from "./dom";

export class projectfactory {
    constructor(name) {
        this.ProjectName = name;
    }

    addTodo(title, desc, dd) {
        this[title] = { title, desc, dd };
        console.log(this)
    }

    delTodo(name) {
        delete this[name];
        console.log(this);
    }

    static fromJSON(plainObject) {
        return new projectfactory(plainObject.ProjectName);
    }

}




// let b = new projectfactory("Myproject1");
// b.addTodo("rorle", 33, 4, 5);
// b.addTodo(4, 5, 6, 7);
// b.delTodo('4');