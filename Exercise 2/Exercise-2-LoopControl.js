/*
Camargo Muñoz Jeovani Didier    ID:4911
Exercise 2 - Loop Control and Conditions
*/

let array = []
let i = 0

while(i<20){
  array.push(i+1)
  i++
}
console.log(array)
for(let j = 0; j < array.length ; j++){
    if(array[j] % 2 != 0){
        console.log(array[j])
    } 
    if(array[j] == 10){
        break
    }
}
