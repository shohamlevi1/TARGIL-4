// פונקציית חיבור
export function add(num1, num2) {
    return num1 + num2;
}

// פונקציית חיסור
export function subtract(num1, num2) {
    return num1 - num2;
}

// פונקציית כפל
export function multiply(num1, num2) {
    return num1 * num2;
}

// פונקציית חילוק
export function divide(num1, num2) {
    if (num2 === 0) {
return "שגיאה: אין לחלק באפס";    }
    return num1 / num2;
}