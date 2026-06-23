
// JavaScript code for form validation

// Prevent form from submitting
let form = document.getElementById("myForm")
form.addEventListener('submit', function(event){
    // Retrieve the input field value
    let textInput = document.getElementById("inputField");

    // Regular expression pattern for alphanumeric input
    let textRegex = /^[a-zA-Z0-9]+$/;
    // Check if the input value matches the pattern
    if (textRegex.test(textInput.value)) {
        // Valid input: display confirmation and submit the form
        window.alert("Input Passes");

        // Invalid input: display error message
    }
    else{
        event.preventDefault();
        window.alert("ERROR, TRY AGAIN ");
        }
})
