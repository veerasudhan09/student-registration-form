const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

form.addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let course = document.getElementById("course").value;
    let phone = document.getElementById("phone").value;

    if(name === "" || email === "" || course === "" || phone === ""){
        alert("Please fill all fields");
        return;
    }

    let row = document.createElement("tr");

    row.innerHTML = `
        <td>${name}</td>
        <td>${email}</td>
        <td>${course}</td>
        <td>${phone}</td>
        <td>
            <button class="delete-btn">Delete</button>
        </td>
    `;

    studentList.appendChild(row);

    row.querySelector(".delete-btn").addEventListener("click", function(){
        row.remove();
    });

    form.reset();

    alert("Student Registered Successfully!");
});