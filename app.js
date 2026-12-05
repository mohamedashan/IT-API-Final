
let employeeList = [];

// Sign in
function signIn(){
    let passWord = document.getElementById("passWord").value
    let userName = document.getElementById("userName").value

    if (userName === "admin" && passWord === "admin1234") {
        window.location.href = "adminDash.html";
    }
}

// Load employees
function loadEmp() {
    fetch("https://api.freeprojectapi.com/api/EmployeeLeave/GetEmployees")
        .then(res => res.json())
        .then(data => {
            let tbody = document.querySelector("#employeeTable tbody");
            tbody.innerHTML = "";

            employeeList = data.data ;

            employeeList.forEach(emp => {
                tbody.innerHTML += `
                    <tr>
                        <td>${emp.employeeName}</td>
                        <td>${emp.deptName}</td>
                        <td>${emp.deptId}</td>
                        <td>${emp.role}</td>
                        <td>${emp.contactNo}</td>
                        <td>${emp.emailId}</td>
                        <td>
                            <button class="btn btn-primary btn-sm"
                                onclick="editEmployee(${emp.employeeId})">
                                Edit
                            </button>

                            <button class="btn btn-danger btn-sm"
                                onclick="deleteEmployee(${emp.employeeId})">
                                Delete
                            </button>
                        </td>
                    </tr>
                `;
            });

            document.getElementById("empCount").innerText = employeeList.length;
        })
        .catch(error => console.log(error));
}


// Search employees
document.getElementById("employeeSearch").addEventListener("keyup", function () {
    let search = this.value.toLowerCase();
    let rows = document.querySelectorAll("#employeeTable tbody tr");

    rows.forEach(row => {
        if (row.innerText.toLowerCase().includes(search)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
});

function loadDepartments() {
    fetch("https://api.freeprojectapi.com/api/EmployeeLeave/GetDepartments")
        .then(res => res.json())
        .then(data => {
            let department = document.getElementById("deptId");
            let deptCount = 0;

            department.innerHTML = '<option value="">Select Department</option>';

            data.data.forEach(dept => {
                deptCount+=1;
                department.innerHTML += `
                    <option value="${dept.deptId}">
                        ${dept.deptName}
                    </option>
                `;
            });
            document.getElementById("setDept").innerHTML=`${deptCount}`
        })
        .catch(error => console.log(error));
}



function openAddEmployee() {
    document.getElementById("employeeForm").reset();
    document.getElementById("employeeId").value = 0;

    document.getElementById("modalTitle").innerText = "Add Employee";
    document.getElementById("submitBtn").innerText = "Save Employee";
    document.getElementById("password").required = true;
}


function editEmployee(id) {
    let emp = employeeList.find(employee => employee.employeeId == id);

    if (emp) {
        document.getElementById("employeeId").value = emp.employeeId;
        document.getElementById("employeeName").value = emp.employeeName;
        document.getElementById("contactNo").value = emp.contactNo;
        document.getElementById("emailId").value = emp.emailId;
        document.getElementById("deptId").value = emp.deptId;
        document.getElementById("gender").value = emp.gender;
        document.getElementById("role").value = emp.role;

        document.getElementById("password").value = "";
        document.getElementById("password").required = false;

       
        document.getElementById("submitBtn").innerText = "Update Employee";

        new bootstrap.Modal(document.getElementById("addEmployeeModal")).show();
    }
}


document.getElementById("employeeForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let id = document.getElementById("employeeId").value;

    let employee = {
        employeeId: Number(id),
        employeeName: document.getElementById("employeeName").value,
        contactNo: document.getElementById("contactNo").value,
        emailId: document.getElementById("emailId").value,
        deptId: Number(document.getElementById("deptId").value),
        password: document.getElementById("password").value,
        gender: document.getElementById("gender").value,
        role: document.getElementById("role").value
    };

    let url = "https://api.freeprojectapi.com/api/EmployeeLeave/CreateEmployee";
    let method = "POST";

    if (id != 0) {
        url = "https://api.freeprojectapi.com/api/EmployeeLeave/UpdateEmployee";
        method = "PUT";
    }

    fetch(url, {
        method: method,
        headers: {
            "Accept": "application/json",
            "Content-Type": "application/json"
        },
        body: JSON.stringify(employee)
    })
        .then(res => res.json())
        .then(data => {
            alert(data.message || "Operation completed");

            loadEmp();

            document.getElementById("employeeForm").reset();
            document.getElementById("employeeId").value = 0;

            bootstrap.Modal.getInstance(
                document.getElementById("addEmployeeModal")
            ).hide();
        })
        .catch(error => {
            console.log(error);
            alert("Something went wrong!");
        });
});



function deleteEmployee(id) {
    if (confirm("Are you sure you want to delete this employee?")) {

        fetch("https://api.freeprojectapi.com/api/EmployeeLeave/DeleteEmployee?employeeId=" + id, {
            method: "DELETE",
            headers: {
                "Accept": "application/json"
            }
        })
            .then(res => res.text())
            .then(data => {
                alert("Employee deleted!");
                loadEmp();
            })
            .catch(error => {
                console.log(error);
                alert("Delete failed!");
            });
    }
}



loadEmp();
loadDepartments();
