const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-content');

tabButtons.forEach((button) => {
  button.addEventListener('click', () => {
    tabButtons.forEach((item) => item.classList.remove('active'));
    tabPanels.forEach((panel) => panel.classList.remove('active'));

    button.classList.add('active');
    document.getElementById(button.dataset.tab).classList.add('active');
  });
});

function showOutput(outputId, message) {
  const output = document.getElementById(outputId);
  output.textContent = message;
  output.style.display = 'block';
}

function runArrayQ1() {
  const students = ['Ram', 'Sita', 'Hari', 'Gita', 'Shyam'];
  const lines = students.map((name, index) => `${index + 1}. ${name}`);
  showOutput('array-q1-output', `Student Names:\n${lines.join('\n')}`);
}

function runArrayQ2() {
  const fruits = ['Apple', 'Banana', 'Mango', 'Orange', 'Grapes'];
  const enteredFruit = window.prompt('Enter a new fruit name');

  if (enteredFruit && enteredFruit.trim()) {
    fruits.push(enteredFruit.trim());
  }

  showOutput(
    'array-q2-output',
    enteredFruit && enteredFruit.trim()
      ? `Updated Fruits Array:\n${fruits.join(', ')}`
      : `No fruit entered. Array remains:\n${fruits.join(', ')}`
  );
}

function runArrayQ3() {
  const numbers = [10, 20, 30, 40, 50, 60];
  const removed = numbers.pop();
  showOutput(
    'array-q3-output',
    `Original had 6 numbers.\nRemoved element: ${removed}\nUpdated Array: [${numbers.join(', ')}]`
  );
}

function runArrayQ4() {
  const cities = ['Kathmandu', 'Pokhara', 'Lalitpur', 'Bhaktapur', 'Biratnagar'];
  const removed = cities.shift();
  showOutput(
    'array-q4-output',
    `Removed first city: ${removed}\nRemaining cities: [${cities.join(', ')}]`
  );
}

function runArrayQ5() {
  const languages = ['JavaScript', 'Python', 'Java', 'C++'];
  languages.unshift('TypeScript');
  showOutput('array-q5-output', `Updated Languages Array:\n[${languages.join(', ')}]`);
}

function runArrayQ6() {
  const students = ['Ram', 'Sita', 'Hari', 'Gita', 'Shyam', 'Krishna', 'Radha', 'Laxman'];
  const enteredName = window.prompt('Enter a student name to search');

  if (!enteredName || !enteredName.trim()) {
    showOutput('array-q6-output', 'No name entered.');
    return;
  }

  const name = enteredName.trim();
  const status = students.includes(name) ? 'Student Found' : 'Student Not Found';
  showOutput('array-q6-output', `"${name}" -> ${status}`);
}

function runArrayQ7() {
  const numbers = [10, 20, 30, 40, 50];
  const sum = numbers.reduce((total, number) => total + number, 0);
  showOutput('array-q7-output', `Numbers: [${numbers.join(', ')}]\nTotal Sum: ${sum}`);
}

function runArrayQ8() {
  const numbers = [12, 45, 7, 89, 23, 56, 10];
  const largest = Math.max(...numbers);
  showOutput('array-q8-output', `Numbers: [${numbers.join(', ')}]\nLargest Number: ${largest}`);
}

function runArrayQ9() {
  const subjects = ['Math', 'Science', 'English', 'Nepali', 'Social'];
  subjects[2] = 'JavaScript';
  showOutput('array-q9-output', `Updated Subjects:\n[${subjects.join(', ')}]`);
}

function runArrayQ10() {
  const numbers = [10, 20, 30, 40, 50];
  const reversed = [...numbers].reverse();
  showOutput(
    'array-q10-output',
    `Original: [${numbers.join(', ')}]\nReversed: [${reversed.join(', ')}]`
  );
}

function runObjectQ1() {
  const student = { name: 'Ram', age: 20, section: 'A', course: 'JavaScript' };
  showOutput(
    'object-q1-output',
    `Student Details:\nName: ${student.name}\nAge: ${student.age}\nSection: ${student.section}\nCourse: ${student.course}`
  );
}

function runObjectQ2() {
  const employee = { name: 'John', age: 25, salary: 30000, department: 'IT' };
  showOutput(
    'object-q2-output',
    `Employee Name: ${employee.name}\nEmployee Salary: ${employee.salary}`
  );
}

function runObjectQ3() {
  const book = { title: 'JavaScript Basics', author: 'David', price: 500 };
  book.publisher = 'ABC Publication';
  book.pages = 250;
  showOutput(
    'object-q3-output',
    `Complete Book Object:\nTitle: ${book.title}\nAuthor: ${book.author}\nPrice: ${book.price}\nPublisher: ${book.publisher}\nPages: ${book.pages}`
  );
}

function runObjectQ4() {
  const mobile = { brand: 'Samsung', model: 'Galaxy A15', price: 25000, color: 'Black' };
  mobile.price = 30000;
  mobile.color = 'Blue';
  showOutput(
    'object-q4-output',
    `Updated Mobile Object:\nBrand: ${mobile.brand}\nModel: ${mobile.model}\nPrice: ${mobile.price}\nColor: ${mobile.color}`
  );
}

function runObjectQ5() {
  const car = { brand: 'Toyota', model: 'Corolla', year: 2022, color: 'White' };
  delete car.color;
  showOutput(
    'object-q5-output',
    `Updated Car Object (color removed):\nBrand: ${car.brand}\nModel: ${car.model}\nYear: ${car.year}\nColor: ${car.color === undefined ? 'undefined (deleted)' : car.color}`
  );
}

function runObjectQ6() {
  const user = { username: 'admin', email: 'admin@gmail.com', password: '12345' };
  showOutput(
    'object-q6-output',
    'email' in user ? 'Email property exists' : 'Email property does not exist'
  );
}

function runObjectQ7() {
  const product = { name: 'Laptop', brand: 'Dell', price: 80000, quantity: 5 };
  const details = Object.entries(product).map(([key, value]) => `${key}: ${value}`);
  showOutput('object-q7-output', details.join('\n'));
}

function runObjectQ8() {
  const shoppingCart = { laptop: 80000, mouse: 1500, keyboard: 2500, headphones: 3000 };
  const total = Object.values(shoppingCart).reduce((sum, price) => sum + price, 0);
  showOutput('object-q8-output', `Total Price: ${total}`);
}

function runObjectQ9() {
  const student = { name: 'Ram', age: 20, section: 'A', address: 'Kathmandu' };
  const address = window.prompt('Enter new address');
  if (address && address.trim()) {
    student.address = address.trim();
  }
  showOutput(
    'object-q9-output',
    `Updated Student Object:\nName: ${student.name}\nAge: ${student.age}\nSection: ${student.section}\nAddress: ${student.address}`
  );
}

function runObjectQ10() {
  const student = { name: 'Hari', age: 21, section: 'B', marks: 85 };
  const status = student.marks >= 40 ? 'Student Passed' : 'Student Failed';
  showOutput('object-q10-output', `Marks: ${student.marks}\n${status}`);
}

function greet() {
  return 'Welcome to JavaScript Programming!';
}

function runFunctionQ1() {
  showOutput('function-q1-output', greet());
}

function displayName(name) {
  return `Hello, ${name}! Welcome to the class.`;
}

function runFunctionQ2() {
  showOutput('function-q2-output', displayName('Ram'));
}

function addNumbers(first, second) {
  return `Sum: ${first + second}`;
}

function runFunctionQ3() {
  showOutput('function-q3-output', addNumbers(10, 20));
}

function findSquare(number) {
  return `Square: ${number * number}`;
}

function runFunctionQ4() {
  showOutput('function-q4-output', findSquare(5));
}

function calculateArea(length, width) {
  return length * width;
}

function runFunctionQ5() {
  showOutput('function-q5-output', `Area: ${calculateArea(10, 5)}`);
}

function checkEvenOdd(number) {
  return number % 2 === 0 ? 'Even Number' : 'Odd Number';
}

function runFunctionQ6() {
  showOutput(
    'function-q6-output',
    `checkEvenOdd(8) -> ${checkEvenOdd(8)}\ncheckEvenOdd(7) -> ${checkEvenOdd(7)}`
  );
}

function findLargest(first, second) {
  if (first === second) {
    return 'Both numbers are equal.';
  }
  return `Largest Number: ${Math.max(first, second)}`;
}

function runFunctionQ7() {
  showOutput('function-q7-output', findLargest(25, 40));
}

function calculateSum(numbers) {
  return numbers.reduce((sum, number) => sum + number, 0);
}

function runFunctionQ8() {
  showOutput('function-q8-output', `Total Sum: ${calculateSum([10, 20, 30, 40, 50])}`);
}

function calculateGrade(marks) {
  if (marks < 0 || marks > 100) return 'Invalid Marks';
  if (marks >= 90) return 'A+';
  if (marks >= 80) return 'A';
  if (marks >= 70) return 'B';
  if (marks >= 60) return 'C';
  if (marks >= 50) return 'D';
  return 'F';
}

function runFunctionQ9() {
  showOutput(
    'function-q9-output',
    `calculateGrade(85) -> Student Grade: ${calculateGrade(85)}\n` +
    `calculateGrade(92) -> Student Grade: ${calculateGrade(92)}\n` +
    `calculateGrade(45) -> Student Grade: ${calculateGrade(45)}`
  );
}

const multiplyNumbers = (first, second) => first * second;

function runFunctionQ10() {
  showOutput('function-q10-output', `Multiplication: ${multiplyNumbers(5, 4)}`);
}

function changeText() {
  document.getElementById('dom-q1-heading').textContent = 'Welcome to JavaScript DOM!';
}

function changeBgColor(color) {
  const paragraph = document.getElementById('dom-q2-para');
  paragraph.style.backgroundColor = color;
  paragraph.style.color = 'white';
  paragraph.style.padding = '1rem';
  paragraph.style.borderRadius = '6px';
}

function togglePassword() {
  const password = document.getElementById('dom-q3-password');
  password.type = password.type === 'password' ? 'text' : 'password';
}

function setMessage(element, text, state) {
  element.textContent = text;
  element.className = `result-text ${state}`;
}

function displayUserInput() {
  const name = document.getElementById('dom-q4-name').value.trim();
  const result = document.getElementById('dom-q4-result');
  setMessage(
    result,
    name ? `Hello, ${name}! Welcome to the class.` : 'Please enter a name.',
    name ? 'success' : 'error'
  );
}

let count = 0;

function updateCounter() {
  document.getElementById('dom-q5-count').textContent = count;
}

function increment() {
  count += 1;
  updateCounter();
}

function decrement() {
  count -= 1;
  updateCounter();
}

function resetCounter() {
  count = 0;
  updateCounter();
}

let showingCat = true;

function changeImage() {
  const image = document.getElementById('dom-q6-image');
  if (showingCat) {
    image.src = 'https://placedog.net/300/200';
    image.alt = 'Dog';
  } else {
    image.src = 'https://placekitten.com/300/200';
    image.alt = 'Cat';
  }
  showingCat = !showingCat;
}

function addListItem() {
  const input = document.getElementById('dom-q7-input');
  const value = input.value.trim();
  if (!value) return;

  const item = document.createElement('li');
  item.textContent = value;
  document.getElementById('dom-q7-list').appendChild(item);
  input.value = '';
}

function removeLastStudent() {
  const list = document.getElementById('dom-q8-list');
  if (list.lastElementChild) {
    list.lastElementChild.remove();
  } else {
    window.alert('The list is already empty!');
  }
}

function validateForm() {
  const name = document.getElementById('dom-q9-name').value.trim();
  const email = document.getElementById('dom-q9-email').value.trim();
  const password = document.getElementById('dom-q9-password').value.trim();
  const message = document.getElementById('dom-q9-message');

  if (!name || !email || !password) {
    setMessage(message, 'All fields must be filled.', 'error');
  } else if (name.length < 3) {
    setMessage(message, 'Name must contain at least 3 characters.', 'error');
  } else if (!email.includes('@')) {
    setMessage(message, 'Email must contain @.', 'error');
  } else if (password.length < 6) {
    setMessage(message, 'Password must contain at least 6 characters.', 'error');
  } else {
    setMessage(message, 'Registration Successful!', 'success');
  }
}

function applyStyling() {
  document.getElementById('dom-q10-heading').style.color = 'blue';

  const paragraph = document.getElementById('dom-q10-para');
  paragraph.style.backgroundColor = 'lightgray';
  paragraph.style.fontSize = '20px';
  paragraph.style.fontWeight = 'bold';
  paragraph.style.padding = '1rem';
  paragraph.style.borderRadius = '6px';
}

function runArrayBonus() {
  let marks = [75, 45, 90, 32, 60];
  const allMarks = marks.map((mark, index) => `   Student ${index + 1}: ${mark}`);
  marks.push(88);

  const removed = marks.pop();
  const total = marks.reduce((sum, mark) => sum + mark, 0);
  const average = total / marks.length;
  const highest = Math.max(...marks);
  const lowest = Math.min(...marks);
  const passed = marks.filter((mark) => mark >= 40);

  const report = [
    '1. All Student Marks:',
    ...allMarks,
    `\n2. After adding new mark (88):\n   [${marks.join(', ')}, 88]`,
    `\n3. Removed last mark: ${removed}\n   Updated: [${marks.join(', ')}]`,
    `\n4. Total Marks: ${total}`,
    `5. Average Marks: ${average.toFixed(2)}`,
    `6. Highest Mark: ${highest}`,
    `7. Lowest Mark: ${lowest}`,
    `8. Students Passed: ${passed.length}`,
    `9. Passed Students Marks: [${passed.join(', ')}]`,
    `10. Updated Array: [${marks.join(', ')}]`
  ];

  showOutput('array-bonus-output', report.join('\n'));
}

function runObjectBonus() {
  const student = {
    name: 'Ram',
    rollNumber: 101,
    section: 'A',
    age: 20,
    marks: 75,
    address: 'Kathmandu'
  };

  const lines = ['1. Student Details:', ...Object.entries(student).map(([key, value]) => `   ${key}: ${value}`)];
  const phone = window.prompt('Enter phone number');
  student.phone = phone && phone.trim() ? phone.trim() : '9800000000';
  lines.push(`\n2. Added phone: ${student.phone}`);

  const newAddress = window.prompt('Enter new address');
  if (newAddress && newAddress.trim()) {
    student.address = newAddress.trim();
  }
  lines.push(`3. Updated address: ${student.address}`);

  student.marks = 82;
  lines.push(`4. Updated marks: ${student.marks}`);
  lines.push(`5. Result: Student ${student.marks >= 40 ? 'Passed' : 'Failed'}`);

  student.college = 'ABC College';
  lines.push(`6. Added college: ${student.college}`);
  delete student.age;
  lines.push('7. Age property deleted.');
  lines.push(`8. rollNumber property ${'rollNumber' in student ? 'exists' : 'does not exist'}.`);
  lines.push('\n9. All Properties:', ...Object.entries(student).map(([key, value]) => `   ${key}: ${value}`));
  lines.push(`\n10. Final Student Object:\n${JSON.stringify(student, null, 2)}`);

  showOutput('object-bonus-output', lines.join('\n'));
}

function getStudentName() {
  const name = window.prompt('Enter student name');
  return name && name.trim() ? name.trim() : 'Ram';
}

function getMarks() {
  const subjectOne = Number(window.prompt('Enter marks for Subject 1 (out of 100):')) || 80;
  const subjectTwo = Number(window.prompt('Enter marks for Subject 2 (out of 100):')) || 75;
  const subjectThree = Number(window.prompt('Enter marks for Subject 3 (out of 100):')) || 90;
  return [subjectOne, subjectTwo, subjectThree];
}

function calculatePercentage(total) {
  return (total / 300) * 100;
}

function calculateGradeFromPercentage(percentage) {
  if (percentage >= 90) return 'A+';
  if (percentage >= 80) return 'A';
  if (percentage >= 70) return 'B';
  if (percentage >= 60) return 'C';
  if (percentage >= 50) return 'D';
  return 'F';
}

function checkResult(marks) {
  return marks.every((mark) => mark >= 40) ? 'PASS' : 'FAIL';
}

function runFunctionBonus() {
  const name = getStudentName();
  const marks = getMarks();
  const total = marks.reduce((sum, mark) => sum + mark, 0);
  const percentage = calculatePercentage(total);
  const grade = calculateGradeFromPercentage(percentage);
  const result = checkResult(marks);

  showOutput(
    'function-bonus-output',
    `Student Name: ${name}\nSubject 1: ${marks[0]}\nSubject 2: ${marks[1]}\nSubject 3: ${marks[2]}\n\n` +
    `Total Marks: ${total}\nPercentage: ${percentage.toFixed(2)}%\nGrade: ${grade}\nResult: ${result}`
  );
}

function addStudent() {
  const fields = {
    name: document.getElementById('sms-name').value.trim(),
    roll: document.getElementById('sms-roll').value.trim(),
    section: document.getElementById('sms-section').value.trim(),
    age: document.getElementById('sms-age').value.trim(),
    address: document.getElementById('sms-address').value.trim(),
    phone: document.getElementById('sms-phone').value.trim()
  };
  const message = document.getElementById('sms-message');

  if (Object.values(fields).some((value) => value === '')) {
    setMessage(message, 'All fields must be filled.', 'error');
    return;
  }

  if (Number(fields.age) <= 0) {
    setMessage(message, 'Age must be greater than 0.', 'error');
    return;
  }

  const row = document.createElement('tr');
  ['roll', 'name', 'section', 'age', 'address', 'phone'].forEach((key) => {
    const cell = document.createElement('td');
    cell.textContent = fields[key];
    row.appendChild(cell);
  });

  const actionCell = document.createElement('td');
  const deleteButton = document.createElement('button');
  deleteButton.className = 'delete-btn';
  deleteButton.textContent = 'Delete';
  deleteButton.addEventListener('click', () => row.remove());
  actionCell.appendChild(deleteButton);
  row.appendChild(actionCell);

  document.getElementById('sms-tbody').appendChild(row);
  setMessage(message, 'Student added successfully!', 'success');
  clearForm();
}

function deleteStudent(button) {
  button.closest('tr').remove();
}

function clearForm() {
  ['sms-name', 'sms-roll', 'sms-section', 'sms-age', 'sms-address', 'sms-phone'].forEach((id) => {
    document.getElementById(id).value = '';
  });
}
