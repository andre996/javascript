const listItems = document.querySelectorAll("li");

function toggleDone(e) {
  if (!e.target.className) {
    e.target.className = "done";
  } else {
    e.target.className = "";
  }
}

listItems.forEach((item) => {
  item.addEventListener("click", toggleDone);
});

const myHeading = document.querySelector("h1");
myHeading.textContent = "Hello world!";

const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
    const mySrc = myImage.getAttribute("src");
    if(mySrc === "./images/firefox-icon.jpg") {
        myImage.setAttribute("src", "./images/firefox2.jpg");
    } else {
        myImage.setAttribute("src", "./images/firefox-icon.jpg");
    }
});

let myButton = document.querySelector("button");
let myHeading2 = document.querySelector("h2");

function setUserName() {
    const myName = prompt("Please enter your name.");
    if(!myName || myName === null) {
        setUserName();
    }
    localStorage.setItem("name", myName);
    myHeading2.textContent = `Mozilla is cool, ${myName}`;
}

if (!localStorage.getItem("name")) {
    setUserName();
} else {
    const storedName = localStorage.getItem("name");
    myHeading2.textContent = `Mozilla is cool, ${storedName}`;
}

myButton.addEventListener("click", () => {
    setUserName();
});