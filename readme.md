# Employee Management System

A simple web-based employee management system built with HTML, CSS, and JavaScript. This application allows users to perform CRUD (Create, Read, Update, Delete) operations on employee records, storing all data locally in the browser's localStorage.

## Features

- **Add Employees**: Form to input new employee details (Name, Age, Address, Department).
- **View Employees**: Table displaying all employee records with ID, Name, Age, Address, Department.
- **Edit Employees**: Click the "Edit" button to modify existing employee information.
- **Delete Employees**: Remove employees with a confirmation dialog.
- **Form Validation**: Ensures all fields are filled and age is between 18 and 100.
- **Responsive Design**: Uses Bootstrap 5 for mobile-friendly layout.
- **Local Storage**: Data persists in the browser's localStorage.

## Technologies Used

- HTML5
- CSS3 (with Bootstrap 5)
- JavaScript (ES6+)

## File Structure

- `index.html`: Main HTML file containing the structure and Bootstrap integration.
- `styles.css`: Custom CSS styles for additional styling and responsiveness.
- `script.js`: JavaScript file handling all CRUD operations and DOM manipulation.

## How to Use

1. Open `index.html` in a web browser.
2. To add an employee:
   - Fill in the form fields (Name, Age, Address, Department).
   - Click "Add Employee".
3. To edit an employee:
   - Click the "Edit" button next to the employee in the table.
   - Modify the details in the form.
   - Click "Update Employee".
4. To delete an employee:
   - Click the "Delete" button next to the employee.
   - Confirm the deletion in the popup dialog.

## Browser Compatibility

Works in all modern browsers that support localStorage and ES6 features.

## Notes

- Employee IDs are auto-generated.
- Data is stored locally and will persist between browser sessions.
- No server-side backend is required.
this is another change