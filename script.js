// Employee Management System JavaScript

document.addEventListener('DOMContentLoaded', function() {
    loadEmployees();
    document.getElementById('employeeForm').addEventListener('submit', handleFormSubmit);
});

let employees = JSON.parse(localStorage.getItem('employees')) || [];
let editingId = null;

function loadEmployees() {
    const tableBody = document.getElementById('employeeTableBody');
    tableBody.innerHTML = '';

    employees.forEach(employee => {
        const row = createEmployeeRow(employee);
        tableBody.appendChild(row);
    });
}

function createEmployeeRow(employee) {
    const row = document.createElement('tr');

    row.innerHTML = `
        <td>${employee.id}</td>
        <td>${employee.name}</td>
        <td>${employee.age}</td>
        <td>${employee.address}</td>
        <td>${employee.department}</td>
        <td>
            <button class="btn btn-warning btn-sm me-2" onclick="editEmployee(${employee.id})">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deleteEmployee(${employee.id})">Delete</button>
        </td>
    `;

    return row;
}

function handleFormSubmit(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const age = parseInt(document.getElementById('age').value);
    const address = document.getElementById('address').value.trim();
    const department = document.getElementById('department').value.trim();

    if (!name || !address || !department || isNaN(age) || age < 18 || age > 100) {
        alert('Please fill all fields correctly. Age must be between 18 and 100.');
        return;
    }

    if (editingId) {
        updateEmployee(editingId, { name, age, address, department });
    } else {
        addEmployee({ name, age, address, department });
    }

    resetForm();
    loadEmployees();
    saveToLocalStorage();
}

function addEmployee(employeeData) {
    const newEmployee = {
        id: Date.now(), // Simple ID generation
        ...employeeData
    };
    employees.push(newEmployee);
}

function updateEmployee(id, updatedData) {
    const index = employees.findIndex(emp => emp.id === id);
    if (index !== -1) {
        employees[index] = { ...employees[index], ...updatedData };
    }
    editingId = null;
}

function editEmployee(id) {
    const employee = employees.find(emp => emp.id === id);
    if (employee) {
        document.getElementById('name').value = employee.name;
        document.getElementById('age').value = employee.age;
        document.getElementById('address').value = employee.address;
        document.getElementById('department').value = employee.department;
        document.getElementById('submitBtn').textContent = 'Update Employee';
        editingId = id;
    }
}

function deleteEmployee(id) {
    if (confirm('Are you sure you want to delete this employee?')) {
        employees = employees.filter(emp => emp.id !== id);
        loadEmployees();
        saveToLocalStorage();
    }
}

function resetForm() {
    document.getElementById('employeeForm').reset();
    document.getElementById('submitBtn').textContent = 'Add Employee';
    editingId = null;
}

function saveToLocalStorage() {
    localStorage.setItem('employees', JSON.stringify(employees));
}