// ============================================================
// Part 1 — JavaScript Prerequisites
// ============================================================

// -----------------------------------------------------------
// 1. Arrow Functions
// -----------------------------------------------------------

const square = n => n * n;
const greet = name => `Hello, ${name}!`;
const multiply = (a, b) => a * b;
const getFullName = (firstName, lastName) => `${firstName} ${lastName}`;

console.log("square(5):", square(5));
console.log("greet('Mitchel'):", greet("Mitchel"));
console.log("multiply(3, 4):", multiply(3, 4));
console.log("getFullName('Mitchel', 'Okoh'):", getFullName("Mitchel", "Okoh"));

// -----------------------------------------------------------
// 2. Destructuring
// -----------------------------------------------------------

const student = { name: "Amaka", age: 22, course: "Frontend Development", city: "Abuja" };
const scores = [88, 72, 95, 60, 45];

// Destructure name and course from student
const { name, course } = student;

// Destructure age but rename it to studentAge
const { age: studentAge } = student;

// Destructure first and second values from scores
const [firstScore, secondScore] = scores;

console.log("name:", name, "| course:", course);
console.log("studentAge:", studentAge);
console.log("firstScore:", firstScore, "| secondScore:", secondScore);

// -----------------------------------------------------------
// 3. Spread Operator
// -----------------------------------------------------------

const frontend = ["HTML", "CSS", "JavaScript"];
const backend = ["Node.js", "Express", "MongoDB"];
const userProfile = { username: "coder_ade", email: "ade@example.com" };

// Combine arrays without modifying the originals
const fullStack = [...frontend, ...backend];

// Create new object with updated email (original is unchanged)
const updatedProfile = { ...userProfile, email: "newemail@example.com" };

console.log("fullStack:", fullStack);
console.log("original userProfile:", userProfile);   // email: ade@example.com
console.log("updatedProfile:", updatedProfile);       // email: newemail@example.com

// -----------------------------------------------------------
// 4. Template Literals
// -----------------------------------------------------------

const fatima = "Fatima";
const fatimAge = 24;
const intro = `My name is ${fatima} and I am ${fatimAge} years old.`;

const width = 8;
const height = 5;
const areaMessage = `The area of the rectangle is ${width * height}`;

console.log(intro);
console.log(areaMessage);

// -----------------------------------------------------------
// 5. Array Methods
// -----------------------------------------------------------

const products = [
  { name: "Laptop",   price: 450000, inStock: true  },
  { name: "Mouse",    price: 8000,   inStock: true  },
  { name: "Monitor",  price: 120000, inStock: false },
  { name: "Keyboard", price: 15000,  inStock: true  },
];

// .map() — array of just product names
const productNames = products.map(p => p.name);
console.log("productNames:", productNames);

// .filter() — only in-stock products
const inStockProducts = products.filter(p => p.inStock);
console.log("inStockProducts:", inStockProducts);

// Combined — uppercase names of in-stock products only
const inStockNames = products
  .filter(p => p.inStock)
  .map(p => p.name.toUpperCase());
console.log("inStockNames (uppercase):", inStockNames);

// -----------------------------------------------------------
// 6. Ternary & Logical &&
// -----------------------------------------------------------

const role = "editor";
const cartItems = 0;

// Nested ternary for access level
const accessLevel =
  role === "admin"  ? "Full Access"  :
  role === "editor" ? "Edit Access"  :
  role === "viewer" ? "Read Only"    :
                      "No Access";

console.log("accessLevel:", accessLevel);

// cartItems && "View Cart"
// When cartItems is 0, JavaScript short-circuits and returns 0 (falsy),
// so "View Cart" is never reached — the logged value is 0, not the string.
console.log(cartItems && "View Cart");
// ^ Logs: 0
// Because 0 is falsy, the && operator returns the left-hand value (0) immediately.

// Fixed: only show "View Cart" when there are actual items
const cartLabel = cartItems > 0 && "View Cart";
console.log("cartLabel:", cartLabel); // false when 0, "View Cart" when > 0

// -----------------------------------------------------------
// 7. ES Modules — see util.js for exports, imports are below
// -----------------------------------------------------------

// NOTE: ES module imports require type="module" on the <script> tag or a bundler.
// For browser compatibility with this plain HTML setup the imports are shown
// as comments below. Run in Node with --experimental-vm-modules, or add
// type="module" to the script tag to execute them directly.

// import formatCurrency, { add, capitalize, APP_VERSION } from "./util.js";

// console.log("add(10, 25):", add(10, 25));
// console.log("capitalize('hello'):", capitalize("hello"));
// console.log("APP_VERSION:", APP_VERSION);
// console.log("formatCurrency(45000):", formatCurrency(45000));
