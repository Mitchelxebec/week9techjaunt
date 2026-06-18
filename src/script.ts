// ============================================================
// Part 2 — Introduction to TypeScript
// ============================================================

// This export turns the file into a module, giving it its own scope
// and preventing variable name collisions with other script files.
export {};

// -----------------------------------------------------------
// 1. Basic Types
// -----------------------------------------------------------

let studentName: string = "Tunde";
let studentAge: number = 21;
let isEnrolled: boolean = true;

// Fix: the original declaration was wrong because the type annotation said
// `number` but the value assigned was a string. Type and value must match.
// BROKEN:  let courseName: number = "Frontend Development"
// FIXED:
let courseName: string = "Frontend Development";

console.log(studentName, studentAge, isEnrolled, courseName);

// -----------------------------------------------------------
// 2. Typed Functions
// -----------------------------------------------------------

function addNumbers(a: number, b: number): number {
  return a + b;
}

function isAdult(age: number): boolean {
  return age >= 18;
}

function getArea(width: number, height: number): number {
  return width * height;
}

console.log("addNumbers(3, 7):", addNumbers(3, 7));
console.log("isAdult(20):", isAdult(20));
console.log("getArea(6, 4):", getArea(6, 4));

// -----------------------------------------------------------
// 3. Objects & Interfaces
// -----------------------------------------------------------

interface Student {
  id: number;
  name: string;
  age: number;
  course: string;
  isActive: boolean;
}

const student1: Student = {
  id: 1,
  name: "Amaka Obi",
  age: 22,
  course: "Frontend Development",
  isActive: true,
};

const student2: Student = {
  id: 2,
  name: "Tunde Bello",
  age: 24,
  course: "Backend Development",
  isActive: false,
};

console.log("student1:", student1);
console.log("student2:", student2);

interface Instructor {
  name: string;
  cohort: number;
  subjects: string[];
}

function introduceInstructor(instructor: Instructor): string {
  return `${instructor.name} teaches Cohort ${instructor.cohort} and covers: ${instructor.subjects.join(", ")}`;
}

const stanley: Instructor = {
  name: "Stanley",
  cohort: 8,
  subjects: ["HTML", "CSS", "JavaScript"],
};

console.log(introduceInstructor(stanley));
// → "Stanley teaches Cohort 8 and covers: HTML, CSS, JavaScript"

// -----------------------------------------------------------
// 4. Arrays & Union Types
// -----------------------------------------------------------

let names: string[] = ["Ada", "Bola", "Chidi"];
let scores: number[] = [78, 90, 55, 88];

console.log("names:", names);
console.log("scores:", scores);

// formatId accepts string | number and always returns a string
function formatId(id: string | number): string {
  return String(id);
}

console.log("formatId(42):", formatId(42));       // → "42"
console.log("formatId('abc'):", formatId("abc")); // → "abc"
