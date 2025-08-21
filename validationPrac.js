window.addEventListener("DOMContentLoaded", function(){
    let students=JSON.parse(document.getElementsByName('students'))

    if(students.length > 0){
        let latest = students[students.length-1]

        document.getElementById('name').value=latest.name
        document.getElementById('email').value=latest.email
        document.getElementById('contact').value=latest.contact
        document.getElementById('dob').value=latest.dob

        let genderRadios=document.getElementsByName('gender')
        for (let radio of genderRadios){
            radio.checked = radio.value===latest.gender;
        }

        let subOptions = document.getElementsByName('subjects')
        for (let box of subOptions){
            box.checked = box.value === latest.subjects.includes(box.value)
        }
    }

    // if partially filled, upon reload fill them up in the form:
    document.getElementById('name').value = this.localStorage.getItem('name') || ""
    document.getElementById('email').value = this.localStorage.getItem('email') || ""
    document.getElementById("contact").value = this.localStorage.getItem("contact") || ""
})

let debounceTimers={};

function setupDebounce(id, key){
    document.getElementById(id).addEventListener('input', function(){
        clearTimeout(debounceTimers[key]);
        debounceTimers[key] = setTimeout(() => {
            localStorage.setItem('draft_'+key, this.value)
        }, 500)
    })
}

