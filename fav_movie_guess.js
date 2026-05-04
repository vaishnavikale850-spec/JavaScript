let fav_movie = "avatar";
let guess = prompt("Guess the movie");

while((guess != fav_movie) && ( guess != "quit")){
    console.log("Wrong Guess !!!");
    guess = prompt("Wrong Guess, guess the movie again !!!");
}

if(guess == fav_movie){
    console.log("Congratlation!!!");
}else{
    console.log("You Quit");
}