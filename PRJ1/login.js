let email = "Huria@gmail.com"
let passwored = "123456"
let attempt = 0

function askLogin() {
    while (attempt < 3) {
        let emailLog = prompt("Enter Your Email")
        let passworedLog = prompt("Enter Your Passwored")
        if (emailLog == email && passworedLog == passwored) {
            console.log("Congratulation");
            break;
        }
        else {
            attempt++
            console.log("Please Enter Again");
        }
        if (attempt >= 3) {
            console.log("Wait 30 Second");
            let counter = 30
            let timer = setInterval(() => {
                console.log("Wait " + counter + "sec");
                counter--
                if (counter == 0) {
                    clearInterval(timer)
                    attempt = 0
                    console.log("you can try again");
                    askLogin();
                }
            }, 1000)
        }
    }
}
askLogin();