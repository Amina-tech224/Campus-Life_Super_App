console.log ("Welcome to Millsaps Campus Life");

let announcement = "WELCOME STUDENTS!";

console.log(announcement);

let today = new Date();

console.log("Today's Date:");

console.log(today);

function showAnnouncement(){
    const announcementElement = 
    document.getElementById("announcement");
    if (announcementElement){
        announcementElement.textContent = announcement;
    console.log("Look out for this week's events!");
    }
}
showAnnouncement()


//Campus Events API to fetch 
fetch("./data/events.json")
.then(response => response.json())
.then(data =>{
    console.log(data);
    const eventsContainer =
    document.getElementById("events-container");
        data.forEach(event => {
            const card =document.createElement("div");
            card.className = "card mb-3";
            card.innerHTML = `
            <div class="card-body">
            <h3 class="card-title">${event.title}</h3>
            <p class="card-text">
            <strong>Date:</strong> ${event.date}</p>
            <p class="card-text"> ${event.description}</p>
            </div>`;
        if (eventsContainer) {
            eventsContainer.appendChild(card)};
          
    });

})

.catch(error => {
    console.error(error)
});

//EVENT PAGE

const button = document.getElementById("loadEvents");
const container = document.getElementById("events-container");
console.log(button);
console.log(container);
if(button) {button.addEventListener("click", getNews)};

function getNews() {
    const apikey = "8c0c1560ac664da19be5607f3c22f456"
    fetch(`https://newsapi.org/v2/everything?q=college&apiKey=${apikey}`)
    
    .then(function(response){
        return response.json();
    })
    .then(function(data){
        console.log(data);

        container.innerHTML = "";
        for(let i = 0; i < 5; i++){
            container.innerHTML +=`
             <div class="card mb-3">
             <div class="card-body">
             <h3>${data.articles[i].title}</h3>
             <p>${data.articles[i].description}</p>
            </div>
            </div>
            `;
        }
    })
    .catch(function(error){
        console.log(error);
    });
}



// Page 3 Dining Page Script


/* Not needed since I couldn't find a public API to access the school menu 
throughout the weekdays.

async function loadMenu() {
    const menuList = document.getElementById("menuList");
    if (!menuList) {
        return;
    }
    const foods = [
        "Smoked Maple Sausage",
        "Eggs",
        "Hash Brown",
        "Biscuits"
    ];
    menuList.innerHTML = "";
    foods.forEach(food => {
        const li = document.createElement("li");
        li.textContent = food;
        menuList.appendChild(li);
    });
}
   
loadMenu();*/


fetch("https://api.elevate-dxp.com")
.then(response => console.log(response))
.catch(error => console.log(error));

/* I used browser developer to inspect the Millsaps DiningHub API. 
I found the getLocationRecipes endpoint and  menu data. 
But, the API blocks requests from external origins through CORS security restrictions, 
so I used sample menu data based on the API response for my website.*/


/* Page 4 Script */


const buildings = {
    1: {
    name: "Millsaps Bell Tower",
    description: "Historic campus landmark.",
    hours:"Open Daily",
    directions: "Located near the center of campus"
  },

  2: {
    name: "Whitworth Hall",
    description: "Student residence hall.",
    hours:"24 hours",
    directions: "Located in the residential area of campus"
  },

  3: {
    name: "Sanders Hall",
    description: "Students residence hall.",
    hours:"24 hours",
    directions: "Located near the center of campus"
  },

  4: {
    name: "Franklin residence Hall",
    description: "Student residence hall.",
    hours:"24 hours",
    directions: "Located near the center of campus"
    
  },
  5: {
    name: "Becky Bacot Residence Hall",
    description: "Student residence hall.",
    hours:"24 hours",
    directions: "Located near the center of campus"
  },

  6: {
    name: "Sanderson Residence hall",
    description: "Student residence hall.",
    hours:"24 hours",
    directions: "Located near the center of campus"
  },

  7: {
    name: "Franklin W. Olin Hall of Science",
    description: "Science classrooms, laboratories, and faculty offices.",
    hours:"7:00 AM - 10:00 PM",
    directions: "Located near the center of campus adjacent to academic buildings"
  },

  8: {
    name: "Maurice C. Hall Activities Hall",
    description: "Athletics, recreation, and campus events.",
    hours:"8:00 AM - 9:00 PM",
    directions: "Located on the athletic side of campus"
  },
  9: {
    name: "Twenty field (Baseball)",
    description: "Millsaps baseball facility.",
    hours:"Sunrise - Sunset",
    directions: "Located at the athletic side of campus"
  },

  10: {
    name: "Tennis Court",
    description: "Outdoor tennis court.",
    hours:"Sunrise - Sunset",
    directions: "Located near the athletic facilities"
  },

  11: {
    name: "Softball Field",
    description: "Home field for softball events.",
    hours:"Sunrise - Sunset",
    directions: "Located in the athletic complex"
  },

  12: {
    name: "Intramural Field",
    description: "Recreation and intramural activities.",
    hours:"Sunrise - Sunset",
    directions: "Located near the recreational facilities"
  },
  13: {
    name: "Track & Field/Soccer Facility",
    description: "Athletic complex for track, field, and soccer.",
    hours:"Sunrise - Sunset",
    directions: "Located in the main athletics area"
  },

  14: {
    name: "James Observatory",
    description: "Observatory used for astronomy programs.",
    hours:"By Appointment",
    directions: "Located near the science facilities"
  },

  15: {
    name: "Ranger Field House",
    description: "Athletic training and support facility.",
    hours:"8:00 AM - 8:00 PM",
    directions: "Located near the athletic fields"
  },

  16: {
    name: "Maintenance and Grounds",
    description: "Campus maintenance and operations.",
    hours:"7:00 AM - 5:00 PM",
    directions: "Located in the campus operations area"
  },
  17: {
    name: "Windgate Visual Arts Center",
    description: "Home of visual arts programs and studios.",
    hours:"8:00 AM - 8:00 PM",
    directions: "Located near the west side of campus"
  },

  18: {
    name: "Harper Davis Field",
    description: "Football field and athletic venue.",
    hours:"Sunrise - Sunset",
    directions: "Located in the athletic complex"
  },

  19: {
    name: "English House",
    description: "Academic and faculty office space.",
    hours:"8:00 Am - 5:00 PM",
    directions: "Located near the academic offices"
  },

  20: {
    name: "Sullivan-Harrell Hall",
    description: "Academic classrooms and offices.",
    hours:"8:00 Am - 5:00 PM",
    directions: "Located in the academic quad"
  },
  21: {
    name: "A. Boyd Campbell College Center",
    description: "Student lounge and gathering space.",
    hours:"8:00 Am - 10:00 PM",
    directions: "Located near the center of campus beside the Bowl"
  },

  22: {
    name: "Sorority Lodges",
    description: "Housing and activity space for sororities.",
    hours:"24 Hours",
    directions: "Located within the residential community"
  },

  23: {
    name: "Millsaps-Wilson Library",
    description: "Library and study space.",
    hours:"7:00 Am - Midnight",
    directions: "Located across from the Bowl near academic buildings"
  },

  24: {
    name: "Gertrude C. Ford Academic Complex",
    description: "Academic classrooms and instructional facilities.",
    hours:"7:00 Am - 10:00 PM",
    directions: "Located in the main academic area of campus"
  },
  25: {
    name: "Murrah Hall",
    description: "Administrative and academic offices.",
    hours:"8:00 Am - 5:00 PM",
    directions: "Located near the academic complex"
  },

  26: {
    name: "Selby & Richard McRae Christian Center",
    description: "Campus ministry and spiritual life center.",
    hours:"8:00 Am - 8:00 PM",
    directions: "Located near the center of campus adjacent to student activity areas"
  },

  27: {
    name: "John Stone Hall",
    description: "Student residence hall.",
    hours:"24 Hours",
    directions: "Located in the residential area of campus"
  },

  28: {
    name: "Reuben's",
    description: "Residential housing for students.",
    hours:"24 Hours",
    directions: "Located near student residents"
  },
  29: {
    name: "John Hall",
    description: "Residential housing for students.",
    hours:"24 Hours",
    directions: "Located within the residential community"
  },

  30: {
    name: "Susanna Hall",
    description: "Student residence hall.",
    hours:"24 Hours",
    directions: "Located near John Hall and other residence halls"
  },

  31: {
    name: "Charles Hall",
    description: "Campus residence.",
    hours:"24 Hours",
    directions: "Located in the student housing section of campus"
  },

  32: {
    name: "New South Residence Hall",
    description: "Students residence hall.",
    hours:"24 Hours",
    directions: "Located within the residential complex"
  },
  33: {
    name: "Ezelle Residence Hall ",
    description: "Student residence hall.",
    hours:"24 Hours",
    directions: "Located near other residence halls on campus"
  },

  34: {
    name: "Fraternity Houses",
    description: "Housing and meeting space for fraternities.",
    hours:"24 Hours",
    directions: "Located in the fraternity housing area of campus"
  },

  35: {
    name: "Goodman Residence Hall",
    description: "Students residence hall.",
    hours:"24 Hours",
    directions: "Located in the residential community"
  },

  36: {
    name: "President's Residence",
    description: "Official residence of the college president.",
    hours:"By Appointment",
    directions: "Located near the perimeter of campus"
  },
  37: {
    name: "Buie House",
    description: "Campus administrative or residential facility.",
    hours:"8:00 Am - 5:00 PM",
    directions: "Located near administrative and residential facilities"
  },

  38: {
    name: "Weems' House",
    description: "Campus administrative or residential facility.",
    hours:"8:00 Am - 5:00 PM",
    directions: "Located near Buie House and other campus facilities"
  },
  
};




function showBuildingInfo(buildingID) {

    const building = buildings[buildingID];

     document.getElementById("buildingName")

        .textContent = building.name;

    document.getElementById("buildingHours")

        .textContent = building.hours;

    document.getElementById("buildingDirections")

        .textContent = building.description;
    
    document.getElementById("buildingDescription")

        .textContent = building.description;
    
    
}


