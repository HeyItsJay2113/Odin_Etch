//start at 16 ows
let rowAmount = 16

//defines gridContainer
const gridContainer = document.getElementById("gridContainer")

//create grid function

function createGrid(){

//clear any old grids

gridContainer.innerHTML = ''

//css variable
document.documentElement.style.setProperty('--rowAmount', rowAmount);

//generates cells
for (let i =0 ; i < (rowAmount * rowAmount); i++){
    let cell = document.createElement("div");
    cell.classList.add('cell');

    //add hover class
    cell.addEventListener("mouseover", function(){
    cell.classList.add("hover")});
    //reset canvas
    document.getElementById("resetCanvas").addEventListener("click", function(){
    cell.classList.remove("hover")
});

    gridContainer.appendChild(cell);
}}

//initiate grid
createGrid(rowAmount);



//ask user for new rowAmount
document.getElementById("rowSizeInput").addEventListener("click", function(){
let input = Number(prompt("How many rows?"));
//vlidation for row amount
while (isNaN(input)|| input <1 || input > 100){
    input = Number(prompt("please enter number between1 and 100"));
}
rowAmount = input;
createGrid(rowAmount)
})
