const events = [
    "Web Programming Workshop",
    "Career Day",
    "Programming Club meeting"
]

console.log(events[0]);
console.log(events[1]);
console.log(events[2]);

console.log("Length: " + events.length)

events[1] = "Tech Conference";
console.log("Events", events)

events.push("Hackathon")
console.log("Shtimi: ", events)

events.pop();
console.log("Fshirja ", events)

console.log("Includes: ", events.includes("Tech Conference"));

const events2 = [
    "Workshop",
    "Career Day",
    "Hackathon",
    "Club Meeting"
]

const selected = events2.slice(1, 3);

console.log("Selected: ", selected, events2)

events2.splice(1, 1)
console.log("Splice fshirja: ", events2);
// 
events2.splice(1, 0, "Club Meeting");
console.log("Splice shtimi: ", events2);

for (let i = 0; i < 5; i++) {
    console.log(i);
}

for (let j = 0; j < events.length; j++) {
    console.log("Eventi: ", events[j]);
}

for (let event of events) {
    console.log("event:", event);
}

let y = 0;
while (y < 3) {
    console.log(y);

    y++;
}

const programmingEvent = {
    name: "Web Development Workshop",
    location: "Room 202",
    participants: 35,
    registrationOpen: true
}

console.log("Emri", programmingEvent.name); // Dot notation
console.log("Location ", programmingEvent["location"]); // bracket notation

programmingEvent.location = "Room 100";
console.log(programmingEvent)

programmingEvent.date = "15 October";
console.log(programmingEvent);

const selectedEvents = [
    {
        name: "Web Development Workshop",
        location: "Room 202",
        participants: 35,
        registrationOpen: true
    },
    {
        name: "Career Day",
        location: "Room 300",
        participants: 40,
        registrationOpen: true
    },
    {
        name: "Tech Conference",
        location: "Room 10",
        participants: 50,
        registrationOpen: false
    }
]

console.log("Elementi 2:", selectedEvents[1]["location"]);
console.log("Elementi 2:", selectedEvents[selectedEvents.length - 1].participants);

for (const event of selectedEvents) {
    console.log(event.name);
    console.log(event.registrationOpen);
}

const eventNames = selectedEvents.map(function(event) {
    return event.name;
});

// ose arrow function

const eNames = selectedEvents.map((event) => event.name)

console.log("Map: ", eventNames, eNames, selectedEvents)

const selectedParticipants = selectedEvents.filter(function(event) {
    return event.participants > 35;
})
// ose arrow function

const sParticipants = selectedEvents.filter((event) => event.participants > 36)

console.log("Filter: ", selectedParticipants)

const foundEvent = selectedEvents.find(function(event) {
    return event.name === "Career Day";
})

// ose arrow function

const found = selectedEvents.find((event) => event.name === "Career Day");

console.log("Find", foundEvent, found)
// console.log(5 === "5")



function showText() {
    alert("Welcome to CampusHub")
}

const button = document.querySelector("#myButton");

console.log("button", button)

button.addEventListener("click", () => {
    alert("Welcome to CampusHub");
})


const heading = document.querySelector('h1');

console.log("Heading", heading)

const myButton = document.querySelector("#myButton")
console.log(document.getElementById("myButton"));
console.log("Id:", myButton)

const paragraphs = document.querySelectorAll(".text");
console.log("Selector All:", paragraphs)

const firstText = document.querySelector(".first");
firstText.textContent = "Hello World";
console.log("First:", firstText);

firstText.innerHTML = "<span>This is a span.</span>"

const container = document.querySelector("#events");
console.log("container", container)

const newElement = document.createElement("p");
newElement.textContent = "Web Development Workshop";
newElement.style.color = "red";
console.log("element", newElement)

container.appendChild(newElement);

const btn = document.querySelector(".toggle-css");

btn.addEventListener("click", () => {
    const card = document.querySelector(".event-card");

    card.classList.add("highlight");
})

btnRemove = document.querySelector(".remove-css");

btnRemove.addEventListener("click", () => {
    const card = document.querySelector(".event-card");

    card.classList.remove("highlight");
})

btnToggle = document.querySelector(".css");

btnToggle.addEventListener("click", () => {
    const card = document.querySelector(".event-card");

    card.classList.toggle("highlight");
})

const form = document.querySelector("#contactForm");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameInput = document.querySelector("#name").value;
    const emailInput = document.querySelector("#email").value;
    const messageText = document.querySelector("#message-text").value;


    if (nameInput === "" || emailInput === "" || messageText === "") {
        alert("Please fill in all fields!");
    } else {
    alert("Message submitted successfully!");

    form.reset();
    localStorage.setItem("username", "studenti");

    const username = localStorage.getItem("username");
    console.log("username", username)

    localStorage.removeItem("username");

    localStorage.clear();

    }

})

const localEvents = [
    "Workshop",
    "Career Day",
    "Hackathon"
]

localStorage.setItem("events", JSON.stringify(localEvents));

// const savedEvents = JSON.parse(localStorage.getItem("events"));
// console.log("saved", savedEvents)

// fetch("https://jsonplaceholder.typicode.com/posts")
// .then((response) => response.json())
// .then((data) => console.log("data:", data))
// .catch((error) => console.log("Error:" , error));


const postsContainer = document.querySelector("#posts");

fetch("https://jsonplaceholder.typicode.com/posts")
.then((response) => response.json())
.then((data) => {
    console.log("data", data);
    data.slice(0, 5).forEach((post) => {
        const title = document.createElement("h3");

        title.textContent = post.title;
        postsContainer.appendChild(title);
    })
})
.catch((error) => {
    console.log("Error:", error);
})