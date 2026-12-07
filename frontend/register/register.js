
const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (email.trim() === "" || password.trim() === "" || confirmPassword.trim() === "") {
        window.alert("you are kidding me, you need to put your fake information rigth there");
        return;
    }

    if(password !== confirmPassword){
        window.alert("stop kidding me and put the confirm password igual the password")
        return
    }

    if(password.length < 4 || password.length > 8){
        window.alert("you must need 4 between 8, buddy")
        return
    }

    window.alert("yeah, thanks for your informations, just kidding");
});
