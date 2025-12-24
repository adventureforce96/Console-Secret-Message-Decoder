// ===== Starter: Console Secret Message Decoder =====
// Open DevTools (Console) to run your code.
// Try these sample test entries later: h3110, 7h3 qu1ck br0wn f0x, 1337
// Reference: Leet Speak Wikipedia (https://en.wikipedia.org/wiki/Leet)

console.log("Decoder scaffold loaded. Follow the steps in the instructions.");


let codedMessage = "";
// STEP 1: assign a value (e.g., from prompt) to this variable
codedMessage = prompt("Type a coded phrase in leet speak (e.g., 7h3 quick br0wn f0x): ");
// console.log("Raw input:", codedMessage);

// --- STEP 2  ---
// In Step 2 you'll create your output accumulator and loop over codedMessage.
let decodedMessage = "";
for (let i=0; i < codedMessage.length; i++) {
    let currentChar = codedMessage.charAt(i);
    // console.log(i, currentChar);
    if (currentChar === "0") {
        currentChar = "O";
    } else if (currentChar === "1") {
        currentChar = "L";
    } else if (currentChar === "3") {
        currentChar = "E";
    } else if (currentChar === "4") {
        currentChar = "A";
    } else if (currentChar === "5") {
        currentChar = "S";
    } else if (currentChar === "7") {
        currentChar = "T";
    } else if (currentChar === "!") {
        currentChar = "I";
    } else {
        currentChar = currentChar.toUpperCase();
    }
    decodedMessage = decodedMessage + currentChar;
}
console.log("Decoded message:", decodedMessage);

// TODO (Step 3): inside the for loop, add your conditionals and apply your transformation rules here

// --- STEP 4  ---
// After your loop (Step 4), log the final result:
// console.log("Decoded message:", decodedMessage);