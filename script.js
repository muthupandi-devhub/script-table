// Get form and table elements
const form = document.querySelector('.form');
const tbody = document.querySelector('.table2 tbody');

// Handle form submission
form.addEventListener('submit', function (event) {
    event.preventDefault(); // Prevent default form submission

    // Get input values
    const name = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const email = document.getElementById('email').value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const phone = document.getElementById('phone').value;

    // Validate inputs (basic check)
    if (!name || !age || !email || !phone) {
        alert('Please fill in all fields.');
        return;
    }

    // Create new row
    const newRow = document.createElement('tr');

    // Create cells
    const nameCell = document.createElement('td');
    nameCell.textContent = name;
    newRow.appendChild(nameCell);

    const ageCell = document.createElement('td');
    ageCell.textContent = age;
    newRow.appendChild(ageCell);

    const emailCell = document.createElement('td');
    emailCell.textContent = email;
    newRow.appendChild(emailCell);

    const genderCell = document.createElement('td');
    genderCell.textContent = gender;
    newRow.appendChild(genderCell);

    const phoneCell = document.createElement('td');
    phoneCell.textContent = phone;
    newRow.appendChild(phoneCell);

    // Actions cell with delete button
    const actionsCell = document.createElement('td');
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'del';
    deleteBtn.addEventListener('click', function () {
        tbody.removeChild(newRow);
    });
    actionsCell.appendChild(deleteBtn);
    newRow.appendChild(actionsCell);

    // Append new row to tbody
    tbody.appendChild(newRow);

    // Clear form
    form.reset();
});
