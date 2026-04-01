document.addEventListener('DOMContentLoaded', () => {
    fetch('students.json')
        .then(response => response.json())
        .then(data => {
            const table = document.querySelector('#studentsTable');

            // Ensure thead exists
            if (!table.tHead) {
                table.createTHead();
            }

            // Ensure tr exists inside thead
            let headerRow = table.tHead.rows[0];
            if (!headerRow) {
                headerRow = table.tHead.insertRow(0);
            }

            // Ensure first header exists
            if (!headerRow.cells[0]) {
                headerRow.insertCell(0).textContent = "Noms";
            }

            // Ensure second header exists
            if (!headerRow.cells[1]) {
                headerRow.insertCell(1);
            }

            // Set second header text to Excel file name
            headerRow.cells[1].textContent = data.excelFileName;

            // Populate tbody
            const tbody = table.tBodies[0] || table.createTBody();
            tbody.innerHTML = '';

            data.students.forEach(student => {
                const row = tbody.insertRow();

                const tdName = row.insertCell();
                tdName.textContent = student.Noms;

                const tdDecision = row.insertCell();
                tdDecision.textContent = student.Decision;
            });
        })
        .catch(err => console.error(err));
});