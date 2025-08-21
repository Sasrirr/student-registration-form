
stdDetails=[]

document.querySelector('#submit_btn').addEventListener('click', function(event){
    event.preventDefault();

    let std_name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let contact=document.getElementById("contact").value;
    let dob=document.getElementById("dob").value;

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
    
    let gender="";
    let gen=document.getElementsByName('gender');
    for (let g of gen){
        if (g.checked){
            gender=g.value;
        }
    }
    console.log(gender);

    let subjects=[]
    let sub=document.getElementsByName("subjects");
    for (let s of sub){
        if (s.checked){
            subjects.push(s.value);
        }
    }
    console.log(subjects);

    let std={
        "name":std_name,
        "email":email,
        "contact": contact,
        "dob": dob,
        "gender": gender,
        "subject" : subjects
    };

    let students=JSON.parse(localStorage.getItem("students")) || []

    stdDetails.push(std)
    console.log(stdDetails);

    localStorage.setItem("students", JSON.stringify(students));
    console.log(students)
});


