// Assignment 14 - TypeScript OOP
// Simple Notes Management System

class User {
    public Id: number;
    public name: string;
    public email: string;
    private Password: string;
    protected Phone: string;
    public age: number;

    // Aggregation: a User can own multiple independent notebooks.
    public notebooks: NoteBook[] = [];

    constructor(
        Id: number,
        name: string,
        email: string,
        Password: string,
        Phone: string,
        age: number
    ) {
        if (age < 18 || age > 60) {
            throw new Error("Age must be between 18 and 60");
        }

        this.Id = Id;
        this.name = name;
        this.email = email;
        this.Password = Password;
        this.Phone = Phone;
        this.age = age;
    }

    displayInfo(): void {
        console.log(`ID: ${this.Id}`);
        console.log(`Name: ${this.name}`);
        console.log(`Email: ${this.email}`);
        console.log(`Phone: ${this.Phone}`);
        console.log(`Age: ${this.age}`);
        // Password is intentionally not displayed.
    }

    addNotebook(notebook: NoteBook): void {
        this.notebooks.push(notebook);
    }
}

// Inheritance: Admin extends User.
class Admin extends User {
    manageNotes(): void {
        console.log(`${this.name} is managing notes.`);
    }
}

class Note {
    public Id: number;
    public title: string;
    public content: string;
    // Association: every note has a User author.
    public userId: User;

    constructor(
        Id: number,
        title: string,
        content: string,
        userId: User
    ) {
        this.Id = Id;
        this.title = title;
        this.content = content;
        this.userId = userId;
    }

    preview(): string {
        const shortContent = this.content.substring(0, 30);
        return this.content.length > 30 ? `${shortContent}...` : shortContent;
    }
}

// Composition: the notebook creates and manages its own Note objects.
class NoteBook {
    private notes: Note[] = [];

    addNote(note: Note): void {
        this.notes.push(note);
        console.log("Note added successfully.");
    }

    removeNote(noteId: number): void {
        this.notes = this.notes.filter(note => note.Id !== noteId);
        console.log("Note removed if it existed.");
    }

    getAllNotes(): Note[] {
        return this.notes;
    }
}

// Generic class: T can be any data type.
class Storage<T> {
    private items: T[] = [];

    addItem(item: T): void {
        this.items.push(item);
    }

    removeItem(item: T): void {
        this.items = this.items.filter(currentItem => currentItem !== item);
    }

    getAllItems(): T[] {
        return this.items;
    }
}

// -------------------- Testing / Main --------------------

const user1 = new User(
    1,
    "Ziad",
    "ziad@gmail.com",
    "123456",
    "01000000000",
    20
);

const admin1 = new Admin(
    2,
    "Ahmed",
    "ahmed@gmail.com",
    "admin123",
    "01111111111",
    25
);

console.log("----- User Information -----");
user1.displayInfo();

console.log("\n----- Admin -----");
admin1.manageNotes();

// Create a notebook and associate it with the user.
const notebook1 = new NoteBook();
user1.addNotebook(notebook1);

// Create notes with their author reference.
const note1 = new Note(
    1,
    "OOP Assignment",
    "This is my TypeScript OOP assignment.",
    user1
);

const note2 = new Note(
    2,
    "Study Notes",
    "Learning TypeScript and Object Oriented Programming.",
    user1
);

// Add notes to the notebook.
notebook1.addNote(note1);
notebook1.addNote(note2);

console.log("\n----- Note Preview -----");
console.log(note1.preview());

console.log("\n----- All Notes -----");
console.log(notebook1.getAllNotes());

notebook1.removeNote(1);

console.log("\n----- Notes After Removal -----");
console.log(notebook1.getAllNotes());

// Test Generic Storage with Note objects.
const storage = new Storage<Note>();
storage.addItem(note1);
storage.addItem(note2);

console.log("\n----- Generic Storage -----");
console.log(storage.getAllItems());
