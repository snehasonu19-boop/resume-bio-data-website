
document.getElementById("regForm").onsubmit = function(event) {
    event.preventDefault();

    document.getElementById("message").innerHTML =
        "Registration Successful!";
};
