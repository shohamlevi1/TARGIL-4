
import { add, subtract, multiply, divide } from './functions.js';

// קבלת הקלטים מהמשתמש בעזרת prompt של הדפדפן
const input1 = prompt("הכנס את המספר הראשון:");
const operator = prompt("הכנס פעולה חשבונית (+, -, *, /):");
const input2 = prompt("הכנס את המספר השני:");

// המרת הקלטים מבערוץ טקסט למספרים ממשיים
const num1 = parseFloat(input1);
const num2 = parseFloat(input2);

let result;

// בדיקה בעזרת switch-case לפי הפעולה שנבחרה
switch (operator) {
    case '+':
        result = add(num1, num2);
        break;
    case '-':
        result = subtract(num1, num2);
        break;
    case '*':
        result = multiply(num1, num2);
        break;
    case '/':
        result = divide(num1, num2);
        break;
    default:
        result = "פעולה חשבונית לא חוקית!";
}

// הדפסת התוצאה לתוך ה-Console של הדפדפן
console.log(`התוצאה של ${num1} ${operator} ${num2} היא: ${result}`);