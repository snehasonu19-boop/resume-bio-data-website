
$(document).ready(function() {

    $("#contactForm").submit(function(event) {

        event.preventDefault();

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let phone = $("#phone").val().trim();
        let message = $("#message").val().trim();

        if (name === "" || email === "" ||
            phone === "" || message === "") {

            alert("Please fill all the fields!");
            return;
        }

        $("#result").html(
            "<h2>Submitted Details</h2>" +
            "<p><b>Name:</b> " + $("<div>").text(name).html() + "</p>" +
            "<p><b>Email:</b> " + $("<div>").text(email).html() + "</p>" +
            "<p><b>Phone:</b> " + $("<div>").text(phone).html() + "</p>" +
            "<p><b>Message:</b> " + $("<div>").text(message).html() + "</p>"
        );

        alert("Form submitted successfully!");

        $("#contactForm")[0].reset();

    });

});
