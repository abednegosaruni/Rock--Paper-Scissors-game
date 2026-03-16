function play(user){
    let choices = ["rock" , "paper" , "scissors"]
    let computer = choices[Math.floor(Math.random() * 3 )]

    let result ="";

    if (user===computer){
        result = "Draw!"
    }
    else if(
        (user === "rock" && computer === "scissors") ||
        (user === "paper" && computer === "rock") ||
        (user === "scissors" && computer === "paper")
    ){
            result = "You Win!"
        }
        else{
            result = "You Lose!"
        }
    
        document.getElementById("result").textContent =
"You chose " + user + " | Computer chose " + computer + " → " + result;

}
