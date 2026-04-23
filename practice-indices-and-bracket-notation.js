//Task1
let moviesList = [["King Kong", "Gorilla", "Boa Vs Python"], ["Anaconda","Mowgli", "Ice Age"], ["Animal Farm", "Zootopia","Kung Fu Panda"]];


//Task2
console.log("All movies list:");
console.log(moviesList[0][0]);
console.log(moviesList[0][1]);
console.log(moviesList[0][2]);

console.log(moviesList[1][0]);
console.log(moviesList[1][1]);
console.log(moviesList[1][2]);

console.log(moviesList[2][0]);
console.log(moviesList[2][1]);
console.log(moviesList[2][2]);

//Task3
console.log("All elements using loops:");
for (let row = 0; row < moviesList.length; row++) {
  for (let item = 0; item < moviesList[row].length; item++) {
    console.log(moviesList[row][item]);
  }
}


//Task4
console.log("Second shelf items list:");
for(let i = 0; i<moviesList[1].length; i++){
    console.log(moviesList[1][i]);
}