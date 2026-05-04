let n = 0;
let fact = 1;
for(let i = n; i>0; i--){
    if(n == 0){
        console.log(fact);
        break;
    }
    fact = fact * i;
}
console.log(fact);