// ==========================================
// 1. REACT / NEXT.JS UI & STATE ESSENTIALS
// ==========================================

// Optional Chaining (?.) -> Prevents crashes while waiting for API/DB data
const userName = user?.profile?.name; // Returns undefined instead of throwing TypeError

// Nullish Coalescing (??) -> Safe fallback values (preserves 0 and false)
const cartCount = data?.count ?? 0;   // Uses 0 if count is null/undefined, keeps 0 if count is 0

// Logical AND (&&) -> Conditional rendering in JSX
// Example: {isLoggedIn && <Dashboard />}
const showBadge = isAdmin && "Admin"; // "Admin" (renders right side if left is truthy)

// Logical OR (||) -> Fallback values in Express/Node configs
const PORT = process.env.PORT || 5000; // Uses 5000 if PORT is empty or undefined

// Ternary (? :) -> Inline if/else in JSX & dynamic Tailwind classes
const btnColor = isActive ? "bg-blue-600" : "bg-gray-400";


// ==========================================
// 2. IMMUTABILITY & PROPS (SPREAD / REST)
// ==========================================

// Spread (...) -> Updating React state & merging MongoDB/API payloads immutably
const updatedUser = { ...user, role: "admin" }; // Clones object & overwrites 'role'
const newList = [...items, newItem];            // Adds item to array without mutating state

// Rest (...) -> Separating props in React components or fields in Express req.body
const { password, ...safeUser } = dbUser;       // Excludes 'password', keeps everything else


// ==========================================
// 3. STRICT COMPARISON & NEGATION
// ==========================================

// Strict Equality / Inequality (===, !==) -> Always preferred over == / !=
const isOwner = post.authorId === currentUser.id; // Checks both value AND type
const isNotEmpty = items.length !== 0;

// Logical NOT (!) -> Toggling state & guarding API routes
// Example: setIsOpen(!isOpen)
if (!token) return res.status(401).json({ error: "Unauthorized" });


// ==========================================
// 4. SHORTHAND ASSIGNMENTS & MATH
// ==========================================

// Addition / Subtraction Assignment (+=, -=) -> Pagination & counters
let skip = 0;
skip += 10; // Increments skip by 10 for MongoDB .skip(skip)

// Modulo (%) -> Checking even/odd rows or cycling through items
const isEvenRow = index % 2 === 0;

// Nullish Assignment (??=) -> Setting default options in Node/Next.js utilities
options.timeout ??= 3000; // Only sets 3000 if options.timeout is null or undefined
