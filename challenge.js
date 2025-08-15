// task: You have a R200.00 note which you can spend at the shop, use a variable to capture the total and calculate the change by using functions for the calculations.
// requirements: Choose at least 4 items that you would like to purchase. Remember, you only have a R200 note and need to calculate the change that you will receive after you have purchased the items.
// items: burger R50, fries R15, coke R13 and ice cream for R20.
// inputs: my note R200, burger R50, fries R15, coke R13, and ice cream R20.
// aciton: my note minus chosen items to calculate change.
// output: change.

function calculateTheChange (myNote, burger) {
    const change = myNote - burger;
    return change;
}
const change = calculateTheChange(200, 50);
console.log(`R200 - R50 for the burger leaves me with R${change} change.`);

function calculateTheChange (myNote, fries) {
    const change2 = myNote - fries;
    return change2;
}
const change2 = calculateTheChange(150, 15);
console.log(`R150 - R15 for the fries leaves me with R${change2} change.`);

function calculateTheChange (myNote, coke) {
    const change3 = myNote - coke;
    return change3;
}
const change3 = calculateTheChange(135, 13);
console.log(`R135 - R13 for the coke leaves me with R${change3} change.`);

function calculateTheChange (myNote, iceCream) {
    const change4 = myNote - iceCream;
    return change4;
}
const change4 = calculateTheChange(122, 20);
console.log(`R122 - R20 for the ice cream leaves me with R${change4} change.`);

console.log("DONE")












