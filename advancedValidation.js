let debounceTimers = {};
window.addEventListener('DOMContentLoaded', function () {
    let students = JSON.parse(localStorage.getItem("students")) || [];

    if (students.length > 0) {
        let latest = students[students.length - 1];

        //filling the form from extracted latest records:
        document.getElementById("name").value = latest.name;
        document.getElementById("email").value = latest.email;
        document.getElementById("contact").value = latest.contact;
        document.getElementById("dob").value = latest.dob;
        //set gender
        let genderRadios = document.getElementsByName("gender");
        for (let radio of genderRadios) {
            radio.checked = radio.value === latest.gender;
        }
        //set subjects
        let subChecks = document.getElementsByName("subjects");
        for (let sub of subChecks) {
            sub.checked = sub.value === latest.subjects.includes(sub.value)
        }
    }
    // if the form is partially filled, we should refill those entries on reload
    else {
        document.getElementById("name").value = localStorage.getItem("draft_name") || "";
        document.getElementById("email").value = localStorage.getItem("draft_email") || "";
        document.getElementById("contact").value = localStorage.getItem("draft_contact") || "";
    }

});

//debouncing in the active form fields like name, contact, email, etc.
// debounced live saving for drafts (name, email,...)

function debouncedSaving(id, key) {
    document.getElementById(id).addEventListener('input', function () {
        clearTimeout(debounceTimers[key]);
        debounceTimers[key] = setTimeout(() => {
            localStorage.setItem('draft_' + key, this.value);
        }, 500);
    });
}


let stdDetails = []

document.querySelector('#submit_btn').addEventListener('click', function (event) {
    event.preventDefault();

    let std_name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let contact = document.getElementById("contact").value;
    let dob = document.getElementById("dob").value;

    // Validate Email
    let emailRegex = "/^[^\s@]+@[^\s@]+\.[^\s@]+$/";
    if (!emailRegex.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Validate Contact (10 digits only)
    let contactRegex = "/^\d{10}$/";
    if (!contactRegex.test(contact)) {
        alert("Please enter a valid 10-digit contact number.");
        return;
    }

    let gender = "";
    let gen = document.getElementsByName('gender');
    for (let g of gen) {
        if (g.checked) {
            gender = g.value;
        }
    }
    console.log(gender);

    let subjects = []
    let sub = document.getElementsByName("subjects");
    for (let s of sub) {
        if (s.checked) {
            subjects.push(s.value);
        }
    }
    console.log(subjects);

    let std = {
        "name": std_name,
        "email": email,
        "contact": contact,
        "dob": dob,
        "gender": gender,
        "subject": subjects
    };

    let students = JSON.parse(localStorage.getItem("students")) || [];

    // Add the new student to the actual array used for storage
    students.push(std);

    // Save the updated array to localStorage
    localStorage.setItem("students", JSON.stringify(students));

    console.log(students);  // Now this will show the updated list

});


