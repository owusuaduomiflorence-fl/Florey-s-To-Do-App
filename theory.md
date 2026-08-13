# Todo App - Theory Questions

## 1. What is the purpose of the <!DOCTYPE html> declaration?

The <!DOCTYPE html> declaration tells the browser that the document is an HTML5 document. It helps the browser display the webpage correctly.

## 2. What does the <head> tag contain?

The <head>tag contains information about the webpage that is not directly displayed on the page. It can contain the page title, metadata, and links to external files such as CSS.

## 3. Why do we use <link>?

The <link> element is used to connect an external resource to an HTML document. In our Todo App, we use it to connect the `style.css` file to the HTML file.

## 4. Why do we use <script src="">?

The <script src=> element is used to connect an external JavaScript file to an HTML document. In our Todo App, it connects the script.js file so that JavaScript can make the application interactive.

## 5. What is the purpose of event.preventDefault()?

`event.preventDefault()` prevents the browser from performing its default action for an event. For example, it can prevent a form from refreshing the webpage when it is submitted.

## 6. What does document.getElementById() do?

`document.getElementById()` finds an HTML element using its unique ID. It allows JavaScript to access and work with that element.

For example:

document.getElementById("task-input");

This finds the HTML element that has the ID `task-input`.

## 7. What is the difference between <ol> and <ul>?

`<ol>` means ordered list. It displays list items in a numbered or ordered sequence.

`<ul>` means unordered list. It displays list items as an unordered list, usually with bullet points.

In our Todo App, we use `<ul>` because our tasks do not need to be numbered.
