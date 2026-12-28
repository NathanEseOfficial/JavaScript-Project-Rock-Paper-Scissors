function getComputerChoice() {
    let random = Math.floor(Math.random() * 100) + 1
    if (random <= (100/3) ) {
        console.log("rock")
    } else if (random > (100/3) && random <= (100/3) * 2) {
        console.log("scissors")
    } else {
        console.log("paper")
    }
}

// function getHumanChoice() {
//     let value = prompt()
// }