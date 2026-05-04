let arr = [12,44,76,9,5,23,6,33,9];
let max = 0;
for(let i = 0; i <arr.length; i++){
    if(max<arr[i]){
        max = arr[i];
    }
}
console.log(max);