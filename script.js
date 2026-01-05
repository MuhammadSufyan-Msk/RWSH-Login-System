function login(){
    let emails = [
        "msufiyan2003@gmail.com",
        "muhammad.58778@iqra.edu.pk",
        "techmansufyan@gmail.com",
        "msktechs@gmail.com",
        "admin@msktech.com.pk"
    ]

    let passwords = [
        "msufiyan2003",
        "iqra12345",
        "techman786",
        "msktech2024",
        "admin@123"
    ]

    let userEmail = document.getElementById("email").value;
    let userPassword = document.getElementById('password').value;
    let message = document.getElementById("loginMessage");

    if (userEmail === "" || userPassword ==="")
    {
        message.style.color = "red";
        message.innerHTML = "Please Fill all Fields";
        return;
    }

    let emailIndex = emails.indexOf(userEmail);

    if (emailIndex === -1) {
        message.style.color = "red";
        message.innerHTML = "Email not found";
    } 
    else if (passwords[emailIndex] === userPassword) {
        message.style.color = "green";
        message.innerHTML = "Login successful";
    } 
    else {
        message.style.color = "red";
        message.innerHTML = "Incorrect password";
    }

}