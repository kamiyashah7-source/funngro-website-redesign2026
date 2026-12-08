//MOBILE MENU

function toggleMenu() {

    const menu = document.getElementById("navLinks");

    menu.classList.toggle("active");

}


// COMPANY CONTACT FORM

function submitForm(event) {

    event.preventDefault();

    document.getElementById("formMessage").innerText =
    "Thank you! Your enquiry has been received in this demo.";

    event.target.reset();

}  


      