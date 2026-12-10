
const registerForm = document.getElementById("registerForm");

// type of the button is submit
registerForm.addEventListener("submit", async function(event) {

    // dont let the default behavior of form, dont reload the page of the form when i create an user
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // verify if the inputs it isn't wrote 
    if (email.trim() === "" || password.trim() === "" || confirmPassword.trim() === "") {
        window.alert("you are kidding me, you need to put your fake information rigth there");
        return;
    }

    // verify if the confirmpassword its the same password
    if(password !== confirmPassword){
        window.alert("stop kidding me and put the confirm password igual the password")
        return
    }

    // just allow passwords between 4 and 8
    if(password.length < 4 || password.length > 8){
        window.alert("you must need 4 between 8, buddy")
        return
    }

    // Post the users
    async function postUsers() {
        
        // try post
        try{
            //fetch "/users"
            const response = await fetch('http://localhost:3000/users', {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email: email.trim(),
                    password: password.trim()
                })
            });

            // convert response http to javascript value
            const result = await response.json()

            // whether the fetch() "response" its not ok
            if (!response.ok) {
                window.alert(result.message);
                return;
            }
            // else, its ok
            window.alert(result.message)
        }

        // catch the errors
        catch(error) {
            console.log(error);
            window.alert("couldn't connect to the server")

        }

    }

    // call the function
    await postUsers()
    
});
