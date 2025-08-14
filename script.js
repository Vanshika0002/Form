//signup form 
function signUp() {
    const username = document.getElementById("signupname").value.trim();
    const email = document.getElementById("signupemail").value.trim();
    const password = document.getElementById("signuppassword").value.trim();

    //Regex email and password
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{6,15}$/;

    if (!username || !email || !password) {
        alert("please fill the all feild");
        return;
    }

    if (!emailRegex.test(email)) {
        alert("please enter a valid email");
        return;
    }

    if (!passwordRegex.test(password)) {
        alert("Invalid password. Must be 6-15 chars, include uppercase, lowercase & special char.");
        return;
    }

    if (localStorage.getItem(username)) {
        alert("username already exixts");
        return;
    }

    // Store new user credentials
    const Data = { username, email, password };
    localStorage.setItem(username, JSON.stringify(Data));
    alert("Signup successful, please login.");

    //clear signup input
    document.getElementById("signupname").value = "";
    document.getElementById("signupemail").value = "";
    document.getElementById("signuppassword").value = "";

    toggleform();
}


function Login() {
    const inputusername = document.getElementById("loginname").value.trim();
    const inputemail = document.getElementById("loginemail").value.trim();
    const inputpassword = document.getElementById("loginpassword").value.trim();
    const storedData = localStorage.getItem(inputusername);

    if (!storedData) {
        alert("User not found");
        return;
    }

    const { username, email, password } = JSON.parse(storedData);


    if (inputusername === username && inputemail === email && inputpassword === password) {

        //store the token in local storage
        const token = "token_" + Math.random().toString(36).substring(2);
        localStorage.setItem("token", token);
    localStorage.setItem("loggedInUser", inputusername);
    
    window.location.assign("welcome.html");

        //clear login input
        document.getElementById("loginname").value = "";
        document.getElementById("loginemail").value = "";
        document.getElementById("loginpassword").value = "";

    
    }
    else {
        alert("invalid username or password");
    }

}

function toggleform() {
    const signupform = document.getElementById("signupform");
    const loginform = document.getElementById("loginform");
    if (signupform.style.display === 'none') {
        signupform.style.display = 'block';
        loginform.style.display = 'none';

    } else {
        signupform.style.display = 'none';
        loginform.style.display = 'block';
    }
}

