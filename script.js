const choices= document.querySelectorAll('.choice');
const result= document.getElementById('result');

choices.forEach(button=>{
    button.addEventListener('click',()=>{
        const userChoice=button.getAttribute('data-choice');
        const computerChoice= getComputerChoice();
        const winner=determineWinner(userChoice,computerChoice);

        result.textContent=`your chose ${userChoice}, computer chose ${computerChoice}. ${winner}`;
    })
})

function getComputerChoice(){
    const choices=['rock','paper','scissors'];
    const randomIndex= Math.floor(Math.random()*3);
    return choices[randomIndex];

}

function determineWinner(user, computer){
    if(user===computer) return "it's a tie!"

    if((user==='rock' && computer=='scissors') ||
    (user==='paper' && computer=='rock') ||
    (user==='scissor' && computer=='paper'))
    return "you win!"
return 'computers wins!'


    
}