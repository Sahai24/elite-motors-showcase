// ================= DARK MODE =================
const toggleBtn = document.getElementById("darkModeToggle");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
}

if (toggleBtn) {
  toggleBtn.innerText = document.body.classList.contains("dark-mode")
    ? "☀ Light Mode"
    : "🌙 Dark Mode";

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("theme", "dark");
      toggleBtn.innerText = "☀ Light Mode";
    } else {
      localStorage.setItem("theme", "light");
      toggleBtn.innerText = "🌙 Dark Mode";
    }
  });
}


// ================= CAR DATA =================
const cars = [
  { name:"Bugatti Chiron", category:"Hypercar", price:3000000, image:"images/chiron.jpg", engine:"8.0L W16 Quad Turbo", year:2023, mileage:"2,000 km", description:"Extreme luxury hypercar with record-breaking speed." },
  { name:"Porsche 911", category:"Sports", price:120000, image:"images/911.jpg", engine:"3.0L Twin Turbo Flat-6", year:2022, mileage:"8,000 km", description:"Iconic German sports car with precision handling." },
  { name:"Audi A6", category:"Sedan", price:65000, image:"images/a6.jpg", engine:"2.0L TFSI Petrol", year:2021, mileage:"15,000 km", description:"Premium executive sedan with luxury interior." },
  { name:"BMW X5", category:"SUV", price:75000, image:"images/x5.jpg", engine:"3.0L Turbo Diesel", year:2022, mileage:"18,000 km", description:"Luxury performance SUV with advanced tech." },
  { name:"Lamborghini Aventador SVJ", category:"Hypercar", price:600000, image:"images/SVJ.jpg", engine:"6.5L V12", year:2022, mileage:"3,000 km", description:"Aggressive V12 hyper machine built for track dominance." },
  { name:"Nissan GTR", category:"Sports", price:130000, image:"images/R34.jpg", engine:"3.8L Twin Turbo V6", year:2021, mileage:"9,000 km", description:"Japanese performance legend known as Godzilla." },
  { name:"Mercedes C-Class", category:"Sedan", price:55000, image:"images/c-class.jpg", engine:"2.0L Turbo Petrol", year:2021, mileage:"20,000 km", description:"Luxury compact sedan with premium finish." },
  { name:"Toyota Land Cruiser", category:"SUV", price:50000, image:"images/tlc.jpg", engine:"3.3L V6 Diesel", year:2023, mileage:"18,000 km", description:"Rugged SUV with unmatched off-road capability." },
  { name:"McLaren P1", category:"Hypercar", price:1150000, image:"images/p1.jpg", engine:"3.8L Hybrid Twin Turbo", year:2023, mileage:"1,500 km", description:"Hybrid hypercar with cutting-edge performance tech." },
  { name:"Chevrolet Camaro", category:"Sports", price:85000, image:"images/camero.jpg", engine:"6.2L V8", year:2021, mileage:"11,000 km", description:"American muscle icon with raw power." },
  { name:"BMW 3 Series", category:"Sedan", price:55000, image:"images/3series.jpg", engine:"2.0L Turbo Petrol", year:2020, mileage:"25,000 km", description:"Sporty executive sedan with balanced performance." },
  { name:"Hyundai Creta", category:"SUV", price:25000, image:"images/creta.jpg", engine:"1.5L Diesel", year:2022, mileage:"14,000 km", description:"Compact modern SUV with smart features." },
  { name:"Ferrari LaFerrari", category:"Hypercar", price:1400000, image:"images/laferrari.jpg", engine:"6.3L V12 Hybrid", year:2023, mileage:"1,000 km", description:"Ferrari flagship hypercar with hybrid technology." },
  { name:"Ford Mustang GT", category:"Sports", price:90000, image:"images/mustang.jpg", engine:"5.0L V8", year:2022, mileage:"7,000 km", description:"Classic V8 muscle car with aggressive styling." },
  { name:"Skoda Octavia", category:"Sedan", price:35000, image:"images/octavia.jpg", engine:"2.0L TSI", year:2021, mileage:"19,000 km", description:"Comfort-oriented sedan with spacious interior." },
  { name:"Mahindra XUV700", category:"SUV", price:32000, image:"images/xuv700.jpg", engine:"2.0L Turbo Petrol", year:2022, mileage:"12,000 km", description:"Advanced Indian SUV with ADAS features." },
  { name:"Koenigsegg Jesko", category:"Hypercar", price:2800000, image:"images/jesko.jpg", engine:"5.0L Twin Turbo V8", year:2023, mileage:"800 km", description:"Record-breaking hypercar with extreme aerodynamics." },
  { name:"Toyota Supra", category:"Sports", price:70000, image:"images/supra.jpg", engine:"3.0L Turbo Inline-6", year:2022, mileage:"6,000 km", description:"Turbo sports legend with iconic heritage." },
  { name:"Honda Civic", category:"Sedan", price:30000, image:"images/civic.jpg", engine:"1.5L Turbo Petrol", year:2021, mileage:"22,000 km", description:"Reliable and efficient everyday sedan." },
  { name:"Kia Seltos", category:"SUV", price:22000, image:"images/seltos.jpg", engine:"1.5L Diesel", year:2022, mileage:"13,000 km", description:"Stylish compact SUV with modern design." }
];


// ================= STORAGE =================
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let compareList = [];

const wishlistCount = document.getElementById("wishlistCount");
const wishlistItems = document.getElementById("wishlistItems");
const compareContent = document.getElementById("compareContent");
const compareBtn = document.getElementById("compareBtn");

function updateWishlistCount() {
  wishlistCount.innerText = wishlist.length;
}
updateWishlistCount();


// ================= UTIL =================
function convertToINR(usd) {
  return Math.round(usd * 83 * 1.10);
}

function formatINR(amount) {
  return amount.toLocaleString("en-IN");
}


// ================= ELEMENTS =================
const container = document.getElementById("carContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortPrice = document.getElementById("sortPrice");


// ================= DISPLAY CARS =================
function displayCars() {
  let list = [...cars];

  if (searchInput?.value) {
    list = list.filter(c =>
      c.name.toLowerCase().includes(searchInput.value.toLowerCase())
    );
  }

  if (categoryFilter?.value !== "all") {
    list = list.filter(c => c.category === categoryFilter.value);
  }

  if (sortPrice?.value === "low") list.sort((a,b)=>a.price-b.price);
  if (sortPrice?.value === "high") list.sort((a,b)=>b.price-a.price);

  container.innerHTML = "";

  list.forEach(car => {
    container.innerHTML += `
    <div class="col-md-3 mb-4">
      <div class="card h-100 shadow-sm">
        <img src="${car.image}" class="card-img-top">
        <div class="card-body d-flex flex-column">
          <h5>${car.name}</h5>
          <p class="text-warning fw-bold">
            ₹${formatINR(convertToINR(car.price))}
          </p>

          <div class="d-grid gap-2 mt-auto">
            <button class="btn btn-dark view-btn" data-name="${car.name}">
              View Details
            </button>

            <button class="btn btn-outline-danger wishlist-btn" data-name="${car.name}">
              ❤️ ${wishlist.includes(car.name) ? "Remove" : "Wishlist"}
            </button>

            <!-- ✅ FIXED COMPARE BUTTON -->
            <button class="btn ${compareList.includes(car.name) ? "btn-primary" : "btn-outline-primary"} compare-select"
              data-name="${car.name}">
              ⚖ ${compareList.includes(car.name) ? "Selected" : "Compare"}
            </button>
          </div>
        </div>
      </div>
    </div>`;
  });
}
displayCars();


// ================= CARD EVENTS =================
container.addEventListener("click", e => {
  const name = e.target.dataset.name;

  // Wishlist (UNCHANGED)
  if (e.target.classList.contains("wishlist-btn")) {
    wishlist = wishlist.includes(name)
      ? wishlist.filter(i => i !== name)
      : [...wishlist, name];

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    updateWishlistCount();
    displayCars();
  }

  // ✅ FIXED COMPARE LOGIC
  if (e.target.classList.contains("compare-select")) {

    if (compareList.includes(name)) {
      compareList = compareList.filter(item => item !== name);
    }
    else if (compareList.length < 2) {
      compareList.push(name);
    }
    else {
      alert("Remove one car from compare to add another");
      return;
    }

    displayCars();
  }

  // View Details (UNCHANGED)
  if (e.target.classList.contains("view-btn")) {
    const car = cars.find(c => c.name === name);
    alert(`${car.name}\n\n${car.description}`);
  }
});


// ================= WISHLIST MODAL (UNCHANGED) =================
document.getElementById("viewWishlist")?.addEventListener("click", renderWishlist);

function renderWishlist() {
  wishlistItems.innerHTML = "";

  if (wishlist.length === 0) {
    wishlistItems.innerHTML = `<p class="text-center">No cars in wishlist ❤️</p>`;
    return;
  }

  wishlist.forEach(name => {
    const car = cars.find(c => c.name === name);

    wishlistItems.innerHTML += `
      <div class="wishlist-item d-flex justify-content-between align-items-center mb-3">
        <div>
          <strong>${car.name}</strong><br>
          <span class="text-warning">
            ₹${formatINR(convertToINR(car.price))}
          </span>
        </div>
        <button class="btn btn-sm btn-outline-danger remove-wishlist" data-name="${car.name}">
          ❌
        </button>
      </div>
    `;
  });
}

wishlistItems.addEventListener("click", e => {
  if (e.target.classList.contains("remove-wishlist")) {
    const name = e.target.dataset.name;

    wishlist = wishlist.filter(item => item !== name);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    updateWishlistCount();
    displayCars();
    renderWishlist();
  }
});


// ================= COMPARE MODAL =================
compareBtn?.addEventListener("click", () => {

  if (compareList.length < 2) {
    compareContent.innerHTML =
      "<p class='text-center'>Select at least 2 cars to compare</p>";
    return;
  }

  const list = cars.filter(c => compareList.includes(c.name));

  compareContent.innerHTML = `
    <table class="table table-bordered text-center">
      <tr>
        <th>Feature</th>
        ${list.map(c => `<th>${c.name}</th>`).join("")}
      </tr>
      <tr>
        <td>Engine</td>
        ${list.map(c => `<td>${c.engine}</td>`).join("")}
      </tr>
      <tr>
        <td>Year</td>
        ${list.map(c => `<td>${c.year}</td>`).join("")}
      </tr>
      <tr>
        <td>Price</td>
        ${list.map(c => `<td>₹${formatINR(convertToINR(c.price))}</td>`).join("")}
      </tr>
    </table>
  `;
});


// ================= RESET COMPARE AFTER MODAL CLOSE =================
const compareModal = document.getElementById("compareModal");

compareModal.addEventListener("hidden.bs.modal", () => {
  compareList = [];
  displayCars();
});

// ================= CONTACT FORM VALIDATION =================
document.addEventListener("DOMContentLoaded", function () {

  const contactForm = document.querySelector("#contact form");

  if (!contactForm) return;

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const inputs = contactForm.querySelectorAll("input");
    const name = inputs[0].value.trim();
    const email = inputs[1].value.trim();
    const message = contactForm.querySelector("textarea").value.trim();

    const nameRegex = /^[A-Za-z ]{3,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nameRegex.test(name)) {
      alert("Please enter a valid Full Name (only letters, min 3 characters).");
      return;
    }

    if (!emailRegex.test(email)) {
      alert("Please enter a valid Email address.");
      return;
    }

    if (message.length < 10) {
      alert("Message must be at least 10 characters long.");
      return;
    }

    alert("✅ Thank you " + name + "! Your message has been sent successfully.");
    contactForm.reset();
  });

});