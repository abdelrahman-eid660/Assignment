// Answer 1. Base Class – User
interface IUser {
  Id: number;
  name: string;
  email: string;
  password: string;
  phone: string;
  age: number;
}

class User {
  users: IUser[] = [];
  // Answer 5. Aggregation – User and Notebook
  noteBooks: NoteBook[] = [];

  constructor(
    public Id: number,
    public name: string,
    private _email: string,
    private _password: string,
    protected phone: string,
    public age: number,
  ) {}

  get password(): string {
    return this._password;
  }

  set password(value: string) {
    this._password = value;
  }

  get email(): string {
    return this._email;
  }

  set email(value: string) {
    this._email = value;
  }

  addNotebook(notebook: NoteBook) {
    this.noteBooks.push(notebook);
  }

  removeNotebook(index: number) {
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
    } else {
      console.log("Must your age be between 18 and 60");
    }
  }
}
const user1 = new User(
  1,
  "Abdelrahman",
  "abdelrahman@gmail.com",
  "1234",
  "01144665225",
  22,
);

// Answer 3. Class Note
class Note {
  constructor(
    public Id: number,
    public title: string,
    public content: string,
    // Answer 6.Association – Note and User
    public userId: User,
  ) {}
  preview(): string {
    return this.content;
  }
}
//================================================

// Answer 2. Inheritance – Admin User

class Admin extends User {
  notes: Note[] = [];
  constructor(
    Id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number,
  ) {
    super(Id, name, email, password, phone, age);
  }
  createNote(note: Note) {
    this.notes.push(note);
  }

  updateNote(id: number, content: string) {
    const note = this.notes.find((n) => n.Id === id);
    if (note) {
      note.content = content;
    }
  }

  deleteNote(id: number) {
    const index = this.notes.findIndex((n) => n.Id === id);
    if (index !== -1) {
      this.notes.splice(index, 1);
    }
  }
  displayInfo(): void {
    console.log(this.notes);
  }
}

const admin1 = new Admin(
  1,
  "Abdelrahman",
  "abdelrahman@gmail.com",
  "123",
  "01144665225",
  22,
);
const Note1 = new Note(1, "Backend", "NodeJs", admin1);
admin1.createNote(Note1);
// admin1.displayInfo();
//===============================================

// Answer 4. Composition– NoteBook and Notes

class NoteBook {
  notes: Note[] = [];
  addNote(note: Note) {
    this.notes.push(note);
  }
  remove(id: number) {
    const index = this.notes.findIndex((n) => n.Id === id);
    if (index !== -1) {
      this.notes.splice(index, 1);
    }
  }
}
// const note1 = new Note( 1,  "BackEnd", "NodeJs", 1 )
// const note2 = new Note( 2,  "FrontEnd", "Anguler", 1 )
// const note3 = new Note( 3,  "Figma", "UI/UX", 1 )

// const noteBook = new NoteBook()
// noteBook.addNote(note1)
// noteBook.addNote(note2)
// noteBook.addNote(note3)
// console.log({notes : noteBook.notes});
// noteBook.remove(note3.Id)
// console.log({notes : noteBook.notes});
//===============================================

// Answer 5. Aggregation – User and Notebook
const note1 = new Note(1, "BackEnd", "NodeJs", user1);
const noteBook = new NoteBook();
noteBook.addNote(note1);
user1.addNotebook(noteBook);
// user1.displayInfo();

// Answer 7. Generics– Data Storage(

class Storage<T> {
  items: T[] = [];
  constructor() {}
  addItem(files: T): void {
    this.items.push(files);
  }
  removeItem(files: T): void {
    const index = this.items.indexOf(files);
    if (index !== -1) {
      this.items.splice(index, 1);
    }
  }
  getAllItems(): T[] {
    return this.items;
  }
}
const file = new Storage();
file.addItem("games");
file.addItem(20);
file.addItem(true);
// console.log(file.getAllItems());
file.removeItem("games");
// console.log(file.getAllItems());

