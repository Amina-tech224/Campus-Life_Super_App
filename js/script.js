console.log ("Welcome to Millsaps Campus Life");

let announcement = "Welcome Students!";

console.log(announcement);

let today = new Date();

console.log("oday's Date:");

console.log(today);

function showAnnouncement(){
    console.log("Look out for this week's events!");
}
showAnnouncement()

//Campus Events API to fetch 

document.getElementById("loadEvents").addEventListener("click", funcction (){
    fetch()
    .then(response => response.json())
    .then(data =>{
    document.getElementById("eventDisplay".textContent = data.title;
    });

});


// To fetch different events on the chool website 
const eventsContainer = document. getElementById("events-container");

fetch()
.then(response => response.___())
.then(data =>{
    data.forEach(event =>{
        const card = document.createElement("div");
        card.className = "card mb-3";
        card.innerHTML = `
        <div class="card-body"
        <h3 class="card-title>${event.title}
        <p class="card-text">${event.body}</p>
        </div>`;

        eventsContainer.appendChild(card)

    });
})
.catch(error =>{console.error(error);
    eventsContainer.innerHTML = ` 
    <div class="alert alert-danger">
    Unable to find an event.
    </div>
    `;
});
)

//Java script for the dining page







//Java script for campus map page
