// Task 1: Decode the Reversed Messages

// Message 1
let msg1 = " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla can uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
let decoded1 = msg1.split("").reverse().join("");
console.log(decoded1);

// Message 2
let msg2 = "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
let decoded2 = msg2.split("").reverse().join("");
console.log(decoded2);

// Message 3
let msg3 = "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY";
let decoded3 = msg3.split("").reverse().join("");
console.log(decoded3);

// Message 4
let msg4 = ".rettam llits yeht ,smargorp llams etirw ylno can uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ";
let decoded4 = msg4.split("").reverse().join("");
console.log(decoded4);

// Task 2: Encode Your Own Messages
let messageA = "Stay positive and keep learning!";
let messageB = "Consistency is the key to mastery.";

let reversedA = messageA.split("").reverse().join("");
let reversedB = messageB.split("").reverse().join("");

console.log(reversedA);
console.log(reversedB);

