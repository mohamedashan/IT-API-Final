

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

function signIn(){
    let username = document.getElementById("userName").value
    let password = document.getElementById("passWord").value

    if(username ==="admin" && password ==="admin1234"){
        window.location.href = "adminDash.html";
    }else{
        
    }
}

function sendBack(){
    window.location.href = "index.html";
}