# JavaScript — November Exam

![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![DOM](https://img.shields.io/badge/DOM-Manipulation-007ACC?style=for-the-badge)
![Education](https://img.shields.io/badge/DAW-Web_Development-2563EB?style=for-the-badge)

## Overview

This project contains my JavaScript practical examination from November 2026, completed during the second year of the Web Application Development programme (DAW).

The examination focuses on applying JavaScript fundamentals to practical web development exercises, including dynamic HTML generation, structured data management, event handling, regular expressions and DOM manipulation.

The project is divided into five exercises, each addressing a different programming challenge using Vanilla JavaScript, without external frameworks or libraries.

---

## Project Objectives

- Understand and manipulate the Document Object Model (DOM).
- Work with structured JavaScript objects and arrays.
- Generate HTML elements dynamically.
- Handle user interactions through events.
- Create reusable functions with parameters.
- Validate text using regular expressions.
- Work with nested data structures.
- Separate HTML structure from JavaScript logic.

---

## Technologies Used

| Technology | Purpose |
| --- | --- |
| JavaScript ES6+ | Application logic and functionality |
| HTML5 | Web page structure |
| DOM API | Dynamic creation and modification of HTML elements |
| Regular Expressions | Text validation |
| Git & GitHub | Version control and project documentation |
| Visual Studio Code | Development environment |

---

## Project Structure

```text
ExamNovember/
├── index.html
├── src/
│   └── script/
│       └── main.js
└── README.md
```

### index.html

Contains the main structure of the web page, including:

- A container for restaurant tables.
- A button to execute Exercise 1.
- A text input for Exercise 4.
- A validation button.
- A paragraph intended to display validation errors.
- A container for the content generated in Exercise 5.

The JavaScript file is loaded using the `defer` attribute, allowing the HTML document to be parsed before the script is executed.

### src/script/main.js

Contains the restaurant data structure and the JavaScript logic corresponding to all five examination exercises.

---

## Examination Exercises

### Exercise 1 — Dynamic Restaurant Tables

The first exercise works with a collection of restaurants stored inside a JavaScript object using a JSON-like structure.

Each restaurant contains the following information:

| Property | Description |
| --- | --- |
| `nombre` | Restaurant name |
| `direccion` | Restaurant address |
| `web` | Website URL |
| `imagenes` | Object containing three image URLs |

The `ejercicio1()` function iterates through the restaurant collection using a `for...of` loop.

For each restaurant, the function creates HTML elements dynamically and inserts the corresponding information into the document.

#### Execution Process

1. Access the restaurant collection.
2. Iterate through the restaurants.
3. Create HTML table elements.
4. Insert the restaurant information.
5. Generate hyperlinks and buttons.
6. Append the generated elements to the main container.

#### Concepts Applied

- Object and array traversal.
- Dynamic table generation.
- Access to nested object properties.
- HTML element creation.
- Event listeners.
- DOM element insertion.
- Hyperlink and button creation.

The exercise is triggered by clicking the **Probar Ejercicio1** button.

The current implementation creates the restaurant tables and their associated controls. The image display functionality and hyperlink destinations require further adjustments.

---

### Exercise 2 — Adding Restaurants Dynamically

The second exercise introduces a reusable function that receives restaurant information through parameters.

#### Function

```javascript
ejercicio2(nombre, direccion, web, idtabla);
```

#### Parameters

| Parameter | Description |
| --- | --- |
| `nombre` | Name of the new restaurant |
| `direccion` | Restaurant address |
| `web` | Restaurant website |
| `idtabla` | Identifier of the destination container |

The function locates the destination element, creates a new table, inserts the supplied information and appends the result to the document.

Restaurants generated through this function display the message `Sin imagenes`, since no image URLs are provided.

#### Execution Process

1. Receive the restaurant information through parameters.
2. Locate the destination container using its ID.
3. Create the necessary HTML elements.
4. Insert the restaurant information.
5. Append the new restaurant to the document.

#### Concepts Applied

- Parameterised functions.
- Function reusability.
- Dynamic content generation.
- DOM manipulation.
- Data insertion.

This exercise can be called directly from the browser developer console.

---

### Exercise 3 — Removing Restaurant Information

The third exercise explores the removal of dynamically generated content using a position and a container identifier.

#### Function

```javascript
ejercicio3(posicion, idTabla);
```

#### Parameters

| Parameter | Description |
| --- | --- |
| `posicion` | Position of the element to be removed |
| `idTabla` | Identifier of the destination container |

The intended functionality is to locate a restaurant element according to its position and remove its content.

#### Concepts Applied

- DOM element selection.
- Position-based access.
- Conditional statements.
- Index validation.
- Dynamic content removal.

The current implementation represents an initial approach. The position validation and element selection require further refinement to achieve the intended removal functionality.

---

### Exercise 4 — Regular Expression Validation

The fourth exercise focuses on validating text using JavaScript regular expressions.

#### Function

```javascript
ejercicio4(texto);
```

The function receives a value and evaluates whether it matches the defined pattern.

#### Regular Expression

```javascript
/^[a-zA-Z]{12,}[A-Z]+[\-\@\#\_]+$/
```

#### Expression Explanation

| Expression | Description |
| --- | --- |
| `^` | Beginning of the string |
| `[a-zA-Z]{12,}` | At least twelve alphabetical characters |
| `[A-Z]+` | One or more uppercase characters |
| `[\-\@\#\_]+` | One or more permitted special characters |
| `$` | End of the string |

#### Allowed Special Characters

| Character | Name |
| --- | --- |
| `-` | Hyphen |
| `@` | At sign |
| `#` | Hash |
| `_` | Underscore |

#### Validation Examples

| Input | Expected Result |
| --- | --- |
| `abcdefghijklA@` | Valid |
| `abcdefghijklB#` | Valid |
| `abcdefghijklC_` | Valid |
| `abcdefghijklD-` | Valid |
| `abcA@` | Invalid |
| `abcdefghijkla@` | Invalid |
| `abcdefghijklA!` | Invalid |

The function returns a Boolean value using the `test()` method.

#### Concepts Applied

- Regular expressions.
- Character sets.
- Quantifiers.
- Boolean variables.
- Conditional statements.
- Input validation.
- Function return values.

The validation function is implemented independently. Connecting the input value and displaying the validation result in the interface are pending improvements.

---

### Exercise 5 — Dynamic Nested Lists

The fifth exercise explores the generation of HTML lists from structured and potentially nested data.

#### Function

```javascript
ejercicio5(datos, idContenedor);
```

#### Parameters

| Parameter | Description |
| --- | --- |
| `datos` | Data structure containing the list information |
| `idContenedor` | Identifier of the destination container |

The exercise attempts to process the received data using a `for...of` loop and generate HTML list elements according to its structure.

The implementation uses ordered lists (`ol`) and list items (`li`), together with the `appendChild()` method.

#### Concepts Applied

- Array traversal.
- Nested data structures.
- Dynamic list creation.
- Conditional rendering.
- Access to array positions.
- DOM element relationships.
- Dynamic CSS class assignment.

The nested-list generation requires further refinement, particularly in the creation of independent list elements and the management of parent-child relationships.

---

## JavaScript Methods and Properties

The following methods and properties are used throughout the examination:

| Method / Property | Purpose |
| --- | --- |
| `getElementById()` | Selects an HTML element by its identifier |
| `createElement()` | Creates a new HTML element |
| `appendChild()` | Inserts an element into another element |
| `addEventListener()` | Registers an event handler |
| `textContent` | Reads or modifies textual content |
| `className` | Assigns a CSS class to an element |
| `test()` | Evaluates whether a value matches a regular expression |
| `for...of` | Iterates over the values of an iterable |
| `href` | Defines a hyperlink destination |
| `target` | Defines where a hyperlink opens |

---

## Application Workflow

The application follows a client-side execution model.

```mermaid
flowchart TD
    A[Load HTML Document] --> B[Execute JavaScript]
    B --> C[Initialise Data Structures]
    C --> D[Select DOM Elements]
    D --> E[Register Event Listeners]
    E --> F[User Interaction or Function Call]
    F --> G[Execute Exercise]
    G --> H[Generate or Modify HTML Content]
```

All operations are performed directly in the browser, without requiring a backend server or database.

---

## Getting Started

### Requirements

- A modern web browser.
- A code editor, such as Visual Studio Code.
- An internet connection for external image and website resources.

No external JavaScript libraries, package managers or backend servers are required.

### Installation

Clone the repository:

```bash
git clone https://github.com/ProfitCoder/JScript.git
```

Navigate to the examination directory:

```bash
cd JScript/ExamNovember
```

Open `index.html` in your browser.

Alternatively, open the project in Visual Studio Code and execute it using the Live Server extension.

---

## Testing the Exercises

Exercise 1 can be executed using the button available on the web page.

Individual JavaScript functions can also be tested through the browser developer console.

### Adding a Restaurant

```javascript
ejercicio2(
    "New Restaurant",
    "Granada, Spain",
    "https://example.com",
    "tablaRestaurantes"
);
```

### Validating Correct Text

```javascript
ejercicio4("abcdefghijklA@");
```

Expected output:

```javascript
true
```

### Validating Incorrect Text

```javascript
ejercicio4("abc");
```

Expected output:

```javascript
false
```

These examples illustrate how the implemented functions can be invoked independently.

---

## Implementation Status

| Exercise | Functionality | Status |
| --- | --- | --- |
| Exercise 1 | Dynamic restaurant tables | Partially implemented |
| Exercise 2 | Dynamic restaurant insertion | Implemented |
| Exercise 3 | Restaurant removal | Requires refinement |
| Exercise 4 | Regular expression validation | Core logic implemented |
| Exercise 5 | Nested list generation | Requires refinement |

---

## Future Improvements

- Improve the semantic structure of generated HTML tables.
- Implement restaurant image previews.
- Correct dynamic hyperlink destinations.
- Prevent duplicate restaurant tables.
- Complete restaurant removal functionality.
- Display validation results directly in the interface.
- Improve nested-list generation.
- Introduce CSS styling and responsive layouts.
- Add automated tests for individual functions.
- Improve accessibility and user experience.
- Optimise code organisation and reusability.

---

## Learning Outcomes

This examination represents a practical step in my development as a web developer.

Throughout this project, I applied and strengthened my knowledge of:

- JavaScript programming fundamentals.
- DOM manipulation.
- Dynamic web content.
- Event-driven programming.
- Structured data management.
- Regular expressions.
- Reusable functions.
- Problem-solving and algorithmic thinking.

The project also provides a foundation for developing more advanced web applications and identifying areas for further improvement.

---

## Resources

- [MDN — JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [MDN — Document Object Model](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model)
- [MDN — Regular Expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions)
- [MDN — HTML](https://developer.mozilla.org/en-US/docs/Web/HTML)
- [JavaScript Main Repository](https://github.com/ProfitCoder/JScript)

---

## Author

**Pablo Manuel Fernández Velázquez — ProfitCoder**

Second-year Web Application Development student (DAW).

Granada, Spain.

[![GitHub](https://img.shields.io/badge/GitHub-ProfitCoder-181717?style=for-the-badge&logo=github)](https://github.com/ProfitCoder)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Profile-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/pablo-manuel-fern%C3%A1ndez-velazquez-715169385/)

---

<p align="center">
    <i>Learning by building — November 2026.</i>
</p>
