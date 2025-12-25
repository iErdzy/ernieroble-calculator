# CALCULATOR

A modern, clean, and minimal calculator built using **HTML**, **CSS**, and **JavaScript**.  
This project features a responsive calculator UI with basic arithmetic operations and a **calculation history panel** for better usability.


## ✨ FEATURES

- ➕➖✖️➗ Basic arithmetic operations  
- 🧹 **AC (All Clear)** and **C (Clear Last)** functions  
- 📜 **Calculation History Panel** (click history to reuse results)
- ⚠️ Error handling for invalid expressions and division by zero
- 🎨 Clean, minimal, and modern UI design
- 📱 Responsive layout using CSS Grid


## 🛠️ TECHNOLOGIES USED

- **HTML5** – Structure
- **CSS3** – Styling & layout (CSS Grid, custom variables)
- **JavaScript (Vanilla)** – Logic & interactivity


## 📂 PROJECT STRUCTURES

│
├── index.html # Main HTML file
├── style.css # Styles and layout
├── script.js # Calculator logic
└── README.md # Project documentation

## 🚀 HOW TO RUN

1. Clone or download this repository
2. Open `index.html` in any modern web browser
3. Start calculating 📐
_No additional setup or dependencies required._


## 🧠 HOW IT WORKS

- User inputs numbers and operators via buttons
- Input is displayed in a read-only display field
- JavaScript handles:
  - Input validation
  - Expression evaluation
  - Error handling
  - History tracking
- Clicking a history item restores the result to the display


## ⚠️ ERROR HANDLING

- Prevents multiple decimal points in a number
- Replaces consecutive operators automatically
- Displays error messages for:
  - Invalid expressions
  - Division by zero