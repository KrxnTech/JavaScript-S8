// These 8 values are treated as false when used in an if condition or similar:
// false 0 -0 0n(Bigint) "" null undefined NaN 

// "" : false
// " " : true

// ✅ Truthy values
// Everything else is truthy, like:

// "hello" (non-empty string)

// [] (empty array)

// {} (empty object)

// function(){}

// 42, -5, Infinity, 3.14

// true

// BigInt("123456789012345678901234567890") ← ✅ truthy

// Even [] and {} look empty but are truthy.

console.log(Boolean(null)) 
// We can change the Bool type by this code !