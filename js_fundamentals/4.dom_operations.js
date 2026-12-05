// 1. Selecting elements
document.getElementById("title");
document.getElementsByClassName("card");
document.getElementsByTagName("p");
document.querySelector(".card");
document.querySelectorAll(".card");


// 2. Changing content
const element = document.querySelector("#title");
element.innerText = "Hello World";
element.textContent = "Hello World";
element.innerHTML = "<b>Hello World</b>";

// 3. Changing CSS styles
element.style.color = "red";
element.style.backgroundColor = "black";
element.style.fontSize = "20px";
element.style.display = "none";


// 4. Manipulating classes
element.classList.add("active");
element.classList.remove("active");
element.classList.toggle("active");
element.classList.contains("active");
element.classList.replace("light", "dark");


// 5. Creating and removing elements
const li = document.createElement("li");
li.textContent = "New Item";
const list = document.querySelector("ul");
list.appendChild(li);

// Other commonly used methods:
list.append(li);
list.prepend(li);
li.remove();
list.removeChild(li);


// 6. Event handling
const btn = document.querySelector("button");

btn.addEventListener("click", () => {
  console.log("Button clicked");
});

// Event	          Trigger
// click	          Mouse click
// input	          Input value changes
// change	          Value change committed
// submit	          Form submission
// keydown	        Keyboard key pressed
// mouseover	      Mouse enters an element or its descendant

// 7. Handling attributes
element.setAttribute("id", "heading");
element.getAttribute("id");
element.removeAttribute("id");
element.hasAttribute("id");


// 8. DOM traversal
element.parentElement;
element.children;
element.firstElementChild;
element.lastElementChild;
element.nextElementSibling;
element.previousElementSibling;

// 9. Event object
input.addEventListener("input", (e) => {
  console.log(e.target.value);
});
