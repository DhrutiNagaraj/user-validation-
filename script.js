function validateLogin(){
    var username = document.getElementById("username").value;

    var password = document.getElementById("password").value;
    if (username === "Amrutha" && password === "12345"){
        window.location.href = "land.html";                    //window to switch web
        return false;                                         
    }else{
        alert("Invalid username or password. Please try again.");
        return false;
    }

}