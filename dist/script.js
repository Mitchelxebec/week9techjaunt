"use strict";
// ============================================================
// Part 2 — Introduction to TypeScript
// ============================================================
Object.defineProperty(exports, "__esModule", { value: true });
// -----------------------------------------------------------
// 1. Basic Types
// -----------------------------------------------------------
let studentName = "Tunde";
let studentAge = 21;
let isEnrolled = true;
// Fix: the original declaration was wrong because the type annotation said
// `number` but the value assigned was a string. Type and value must match.
// BROKEN:  let courseName: number = "Frontend Development"
// FIXED:
let courseName = "Frontend Development";
console.log(studentName, studentAge, isEnrolled, courseName);
// -----------------------------------------------------------
// 2. Typed Functions
// -----------------------------------------------------------
function addNumbers(a, b) {
    return a + b;
}
function isAdult(age) {
    return age >= 18;
}
function getArea(width, height) {
    return width * height;
}
console.log("addNumbers(3, 7):", addNumbers(3, 7));
console.log("isAdult(20):", isAdult(20));
console.log("getArea(6, 4):", getArea(6, 4));
const student1 = {
    id: 1,
    name: "Amaka Obi",
    age: 22,
    course: "Frontend Development",
    isActive: true,
};
const student2 = {
    id: 2,
    name: "Tunde Bello",
    age: 24,
    course: "Backend Development",
    isActive: false,
};
console.log("student1:", student1);
console.log("student2:", student2);
function introduceInstructor(instructor) {
    return `${instructor.name} teaches Cohort ${instructor.cohort} and covers: ${instructor.subjects.join(", ")}`;
}
const stanley = {
    name: "Stanley",
    cohort: 8,
    subjects: ["HTML", "CSS", "JavaScript"],
};
console.log(introduceInstructor(stanley));
// → "Stanley teaches Cohort 8 and covers: HTML, CSS, JavaScript"
// -----------------------------------------------------------
// 4. Arrays & Union Types
// -----------------------------------------------------------
let names = ["Ada", "Bola", "Chidi"];
let scores = [78, 90, 55, 88];
console.log("names:", names);
console.log("scores:", scores);
// formatId accepts string | number and always returns a string
function formatId(id) {
    return String(id);
}
console.log("formatId(42):", formatId(42)); // → "42"
console.log("formatId('abc'):", formatId("abc")); // → "abc"
