let students = [];

/* Modal */
function openModal() {
    document.getElementById("modal").style.display = "block";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

/* Calculate */
function calculate(s) {
    s.total = s.m1 + s.m2 + s.m3;
    s.avg = s.total / 3;

    if (s.avg >= 75) s.grade = "A";
    else if (s.avg >= 60) s.grade = "B";
    else if (s.avg >= 50) s.grade = "C";
    else s.grade = "F";
}

/* Add Student */
function addStudent() {
    let s = {
        regNo: document.getElementById("regNo").value,
        name: document.getElementById("name").value,
        m1: +document.getElementById("m1").value,
        m2: +document.getElementById("m2").value,
        m3: +document.getElementById("m3").value
    };

    calculate(s);
    students.push(s);

    // ✅ CLEAR INPUTS
    document.getElementById("regNo").value = "";
    document.getElementById("name").value = "";
    document.getElementById("m1").value = "";
    document.getElementById("m2").value = "";
    document.getElementById("m3").value = "";

    closeModal();

    document.getElementById("output").innerHTML =
    `<div class="card success">✅ Student Added Successfully</div>`;
}

/* Display */
function displayAll() {
    if (students.length === 0) {
        document.getElementById("output").innerHTML = "No records";
        return;
    }

    let table = `
    <table>
    <tr>
        <th>Reg</th><th>Name</th><th>M1</th><th>M2</th><th>M3</th>
        <th>Total</th><th>Avg</th><th>Grade</th>
    </tr>`;

    students.forEach(s => {
        table += `
        <tr>
            <td>${s.regNo}</td>
            <td>${s.name}</td>
            <td>${s.m1}</td>
            <td>${s.m2}</td>
            <td>${s.m3}</td>
            <td>${s.total}</td>
            <td>${s.avg.toFixed(2)}</td>
            <td>${s.grade}</td>
        </tr>`;
    });

    table += `</table>`;

    document.getElementById("output").innerHTML = table;
}

/* Search */
function searchStudent() {
    let reg = prompt("Enter Reg No");
    let s = students.find(x => x.regNo === reg);

    if (!s) {
        alert("Not found");
        return;
    }

    document.getElementById("output").innerHTML =
    `<div class="card">
    <b>${s.name}</b><br>
    Reg: ${s.regNo}<br>
    Total: ${s.total}<br>
    Avg: ${s.avg.toFixed(2)}<br>
    Grade: ${s.grade}
    </div>`;
}

/* Topper */
function showTopper() {
    let max = Math.max(...students.map(s => s.total));
    let toppers = students.filter(s => s.total === max);

    let out = "<h3>🏆 Topper</h3>";
    toppers.forEach(s => {
        out += `<div class="card">${s.name} (${s.total})</div>`;
    });

    document.getElementById("output").innerHTML = out;
}

/* Stats */
function classStats() {
    let totals = students.map(s => s.total);
    let avg = totals.reduce((a,b)=>a+b,0)/totals.length;

    document.getElementById("output").innerHTML =
    `<div class="card">
    Avg: ${avg.toFixed(2)}<br>
    Highest: ${Math.max(...totals)}<br>
    Lowest: ${Math.min(...totals)}
    </div>`;
}

/* Grades */
function gradeDistribution() {
    let A=0,B=0,C=0,F=0;

    students.forEach(s=>{
        if(s.grade==="A") A++;
        else if(s.grade==="B") B++;
        else if(s.grade==="C") C++;
        else F++;
    });

    document.getElementById("output").innerHTML =
    `<div class="card">
    A:${A} | B:${B} | C:${C} | F:${F}
    </div>`;
}