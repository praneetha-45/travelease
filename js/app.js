/* Destinations Data */

const destinations = [

  {
    name:"Bali",
    image:
    "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200",

    description:
    "Experience beaches, temples and tropical beauty.",

    price:"₹45,000"
  },

  {
    name:"Paris",
    image:
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200",

    description:
    "Discover the city of lights and romance.",

    price:"₹80,000"
  },

  {
    name:"Dubai",
    image:
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200",

    description:
    "Luxury shopping and desert adventures.",

    price:"₹60,000"
  },

  {
    name:"Goa",
    image:
    "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1200",

    description:
    "Enjoy beaches, nightlife and seafood.",

    price:"₹25,000"
  },

  {
    name:"Tokyo",
    image:
    "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1200",

    description:
    "Modern technology meets rich culture.",

    price:"₹90,000"
  },

  {
    name:"Maldives",
    image:
    "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1200",

    description:
    "Luxury resorts and crystal clear waters.",

    price:"₹1,20,000"
  }

];

/* DOM Elements */

const destinationContainer =
document.getElementById(
"destinationContainer"
);

const searchInput =
document.getElementById(
"searchInput"
);

const bookingModal =
document.getElementById(
"bookingModal"
);

const closeModal =
document.getElementById(
"closeModal"
);

const bookingForm =
document.getElementById(
"bookingForm"
);

const historyContainer =
document.getElementById(
"historyContainer"
);

/* Display Destinations */

function displayDestinations(data){

  destinationContainer.innerHTML = "";

  data.forEach(destination => {

    const card =
    document.createElement("div");

    card.classList.add("card");

    card.innerHTML = `

      <img src="${destination.image}">

      <div class="card-content">

        <h3>${destination.name}</h3>

        <p>${destination.description}</p>

        <div class="price">
          ${destination.price}
        </div>

        <button class="book-btn">
          Book Now
        </button>

      </div>
    `;

    destinationContainer.appendChild(card);

    const bookBtn =
    card.querySelector(".book-btn");

    bookBtn.addEventListener("click",()=>{

      openBookingModal(destination);
    });
  });
}

/* Initial Display */

displayDestinations(destinations);

/* Search Functionality */

searchInput.addEventListener("keyup",(e)=>{

  const value =
  e.target.value.toLowerCase();

  const filtered =
  destinations.filter(destination =>

    destination.name
    .toLowerCase()
    .includes(value)
  );

  displayDestinations(filtered);
});

/* Modal Functions */

function openBookingModal(destination){

  bookingModal.style.display = "flex";

  bookingForm.dataset.destination =
  destination.name;
}

closeModal.addEventListener("click",()=>{

  bookingModal.style.display = "none";
});

/* Booking Form */

bookingForm.addEventListener("submit",(e)=>{

  e.preventDefault();

  const inputs =
  bookingForm.querySelectorAll("input");

  const booking = {

    destination:
    bookingForm.dataset.destination,

    name:inputs[0].value,

    email:inputs[1].value,

    date:inputs[2].value,

    travelers:inputs[3].value
  };

  saveBooking(booking);

  alert(
    "Booking Confirmed Successfully!"
  );

  bookingForm.reset();

  bookingModal.style.display = "none";
});

/* Save Booking */

function saveBooking(booking){

  let bookings =
  JSON.parse(
  localStorage.getItem("bookings")
  ) || [];

  bookings.push(booking);

  localStorage.setItem(
    "bookings",
    JSON.stringify(bookings)
  );

  displayBookings();
}

/* Display Booking History */

function displayBookings(){

  const bookings =
  JSON.parse(
  localStorage.getItem("bookings")
  ) || [];

  historyContainer.innerHTML = "";

  bookings.forEach(booking => {

    const card =
    document.createElement("div");

    card.classList.add("card");

    card.innerHTML = `

      <div class="card-content">

        <h3>${booking.destination}</h3>

        <p>
          Traveler:
          ${booking.name}
        </p>

        <p>
          Date:
          ${booking.date}
        </p>

        <p>
          Travelers:
          ${booking.travelers}
        </p>

      </div>
    `;

    historyContainer.appendChild(card);
  });
}

/* Initial Booking History */

displayBookings();

/* Explore Button Scroll */

const exploreBtn =
document.getElementById(
"exploreBtn"
);

exploreBtn.addEventListener("click",()=>{

  document
  .getElementById("destinations")
  .scrollIntoView({

    behavior:"smooth"
  });
});

/* Close Modal Outside */

window.addEventListener("click",(e)=>{

  if(e.target === bookingModal){

    bookingModal.style.display = "none";
  }
});