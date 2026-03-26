class User {
    Id;
    name;
    _email;
    _password;
    phone;
    age;
    users = [];
    noteBooks = [];
    constructor(Id, name, _email, _password, phone, age) {
        this.Id = Id;
        this.name = name;
        this._email = _email;
        this._password = _password;
        this.phone = phone;
        this.age = age;
    }
    get password() {
        return this._password;
    }
    set password(value) {
        this._password = value;
    }
    get email() {
        return this._email;
    }
    set email(value) {
        this._email = value;
    }
    addNotebook(notebook) {
        this.noteBooks.push(notebook);
    }
    removeNotebook(index) {
        this.noteBooks.splice(index, 1);
    }
    displayInfo() {
        if (this.age > 18 && this.age <= 60) {
            this.users.push({
                Id: this.Id,
                name: this.name,
                email: this.email,
                password: this.password,
                phone: this.phone,
                age: this.age,
            });
            console.log(this.users);
            if (this.noteBooks.length) {
                console.log(...this.noteBooks);
            }
        }
        else {
            console.log("Must your age be between 18 and 60");
        }
    }
}
const user1 = new User(1, "Abdelrahman", "abdelrahman@gmail.com", "1234", "01144665225", 22);
class Note {
    Id;
    title;
    content;
    userId;
    constructor(Id, title, content, userId) {
        this.Id = Id;
        this.title = title;
        this.content = content;
        this.userId = userId;
    }
    preview() {
        return this.content;
    }
}
class Admin extends User {
    notes = [];
    constructor(Id, name, email, password, phone, age) {
        super(Id, name, email, password, phone, age);
    }
    createNote(note) {
        this.notes.push(note);
    }
    updateNote(id, content) {
        const note = this.notes.find((n) => n.Id === id);
        if (note) {
            note.content = content;
        }
    }
    deleteNote(id) {
        const index = this.notes.findIndex((n) => n.Id === id);
        if (index !== -1) {
            this.notes.splice(index, 1);
        }
    }
    displayInfo() {
        console.log(this.notes);
    }
}
const admin1 = new Admin(1, "Abdelrahman", "abdelrahman@gmail.com", "123", "01144665225", 22);
const Note1 = new Note(1, "Backend", "NodeJs", admin1);
admin1.createNote(Note1);
class NoteBook {
    notes = [];
    addNote(note) {
        this.notes.push(note);
    }
    remove(id) {
        const index = this.notes.findIndex((n) => n.Id === id);
        if (index !== -1) {
            this.notes.splice(index, 1);
        }
    }
}
const note1 = new Note(1, "BackEnd", "NodeJs", user1);
const noteBook = new NoteBook();
noteBook.addNote(note1);
user1.addNotebook(noteBook);
class Storage {
    items = [];
    constructor() { }
    addItem(files) {
        this.items.push(files);
    }
    removeItem(files) {
        const index = this.items.indexOf(files);
        if (index !== -1) {
            this.items.splice(index, 1);
        }
    }
    getAllItems() {
        return this.items;
    }
}
const file = new Storage();
file.addItem("games");
file.addItem(20);
file.addItem(true);
file.removeItem("games");
export {};
