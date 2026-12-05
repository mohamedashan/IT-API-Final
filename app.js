//serching names

document.getElementById("employeeSearch").addEventListener("keyup", function () {

    let searchValue = this.value.toLowerCase();

    let rows = document.querySelectorAll("#employeeTable tbody tr");

    rows.forEach(function (row) {

        let employeeData = row.innerText.toLowerCase();

        if (employeeData.includes(searchValue)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }

    });

});

//leave request

function updateLeave(button, decision) {

    let row = button.closest("tr");

    let status = row.querySelector(".status");

    status.innerText = decision;

    if (decision === "Approved") {
        status.className = "badge bg-success status";
    } else {
        status.className = "badge bg-danger status";
    }


    let buttons = row.querySelectorAll("button");

    buttons.forEach(function (btn) {
        btn.disabled = true;
    });

}

function signIn() {
    let username = document.getElementById("userName").value
    let password = document.getElementById("passWord").value

    if (username === "admin" && password === "admin1234") {
        window.location.href = "adminDash.html";
    } else {

    }
}

function sendBack() {
    window.location.href = "index.html";
}

function loadEmp() {
    const tbody = document.querySelector("#employeeTable tbody");
    let inc = 0;

    fetch("")
        .then(res => res.json())
        .then(data => {
            tbody.innerHTML = "";

            if (data.result) {
                data.data.forEach(emp => {
                    inc+=1;
                    tbody.innerHTML += `
                        <tr>
                            <td>
                                <strong>${emp.employeeName}</strong>
                                <small class="d-block text-secondary">${emp.email}</small>
                            </td>
                            <td>${emp.deptName }</td>
                            <td>${emp.deptId }</td>
                            <td>${emp.role}</td>
                            <td>${emp.contactNo }</td>
                            <td>${emp.emailId}</td>
                        </tr>
                    `;
                });
            }
            document.getElementById("empCount").innerHTML = `${inc}`;
        })
        .catch(err => console.error(err));
}


const employeeForm = document.getElementById("employeeForm");
const departmentSelect = document.getElementById("deptId");
const message = document.getElementById("message");
const submitBtn = document.getElementById("submitBtn");

// Load Departments
fetch("")
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to load departments");
        }

        return response.json();
    })
    .then(data => {

        departmentSelect.innerHTML =
            '<option value="">Select Department</option>';

        
        data.data.forEach(dept => {

            const option = document.createElement("option");

            option.value = dept.deptId;
            option.textContent = dept.deptName;

            departmentSelect.appendChild(option);
        });

    })
    .catch(error => {

        console.log(error);

        departmentSelect.innerHTML =
            '<option value="">Failed to load departments</option>';

    });


// Add Employee
employeeForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const employeeData = {

        employeeId: 0,

        employeeName: document.getElementById("employeeName").value,

        contactNo: document.getElementById("contactNo").value,

        emailId: document.getElementById("emailId").value,

        deptId: Number(departmentSelect.value),

        password: document.getElementById("password").value,

        gender: document.getElementById("gender").value,

        role: document.getElementById("role").value

    };

    submitBtn.disabled = true;
    submitBtn.textContent = "Saving...";

    fetch("", {

        method: "POST",

        headers: {
            "Accept": "application/json, text/plain, */*",
            "Content-Type": "application/json"
        },

        body: JSON.stringify(employeeData)

    })

    .then(response => {

        if (!response.ok) {
            throw new Error("Failed to add employee");
        }

        return response.text();

    })

    .then(result => {

        console.log(result);

        let data = {};

        try {
            data = JSON.parse(result);
        } catch (error) {
            data = {};
        }

        if (data.result === false) {

            message.innerHTML = `
                <div class="alert alert-danger">
                    ${data.message || "Failed to add employee!"}
                </div>
            `;

            return;
        }

        message.innerHTML = `
            <div class="alert alert-success">
                Employee added successfully!
            </div>
        `;

        employeeForm.reset();

        setTimeout(function() {

            const modal = bootstrap.Modal.getInstance(
                document.getElementById("addEmployeeModal")
            );

            modal.hide();

            message.innerHTML = "";

        }, 1000);

    })

    .catch(error => {

        console.log(error);

        message.innerHTML = `
            <div class="alert alert-danger">
                Something went wrong!
            </div>
        `;

    })

    .finally(function() {

        submitBtn.disabled = false;
        submitBtn.textContent = "Save Employee";

    });

});

loadEmp();