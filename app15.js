let num = 287152;
let cnt = 0;
while(num>0){
    cnt++;
    num = Math.floor(num/10);
}
console.log(cnt);
