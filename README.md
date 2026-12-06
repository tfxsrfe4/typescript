# Assignment 14 - TypeScript OOP
## Simple Notes Management System

### Project files
- `index.ts`: Complete TypeScript solution and test code.
- `UML_Class_Diagram.mmd`: UML class diagram in Mermaid format.
- `package.json`: Project scripts and TypeScript dependencies.
- `tsconfig.json`: TypeScript compiler configuration.

### Requirements
Install Node.js, then open a terminal in this folder and run:

```bash
npm install
npm run build
npm start
```

### OOP concepts covered
1. **Inheritance:** `Admin extends User`.
2. **Composition:** `NoteBook` contains and manages a collection of `Note` objects.
3. **Aggregation:** `User` can own multiple `NoteBook` objects; notebooks are independently created.
4. **Association:** each `Note` has a reference to its author (`User`).
5. **Encapsulation:** `Password` is private and `Phone` is protected.
6. **Generics:** `Storage<T>` stores values of any chosen type.
7. **Validation:** `User` age must be between 18 and 60.

### UML notation
- `+` Public
- `-` Private
- `#` Protected
- `<|--` Inheritance
- `o--` Aggregation
- `*--` Composition
- `-->` Association

### Important design note
TypeScript does not automatically enforce object lifetime for composition. In this solution, `NoteBook` owns and manages its internal notes collection. The application should treat those notes as parts of that notebook.
