/*
  NESTA WEBSITE SETTINGS
  1. Replace whatsappNumber with the restaurant's WhatsApp number.
     Use country code + number, digits only. Example India: 919876543210
  2. Update address, hours and menu below.
  3. Do not add +, spaces or dashes to whatsappNumber.
*/
const RESTAURANT = {
  name: "Nesta",
  whatsappNumber: "919891564691", // REPLACE THIS before publishing
  address: "Add your restaurant address in script.js",
  hours: "Add your opening hours in script.js"
};

const menuItems = [
  {id:1,name:"Paneer Tikka",category:"starters",label:"Starter",price:249,description:"Smoky tandoori paneer, marinated with house spices.",image:"https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=80"},
  {id:2,name:"Crispy Veg Bites",category:"starters",label:"Starter",price:179,description:"A crunchy, flavour-packed beginning to your meal.",image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80"},
  {id:3,name:"Butter Paneer Masala",category:"mains",label:"Main course",price:289,description:"Paneer in a creamy tomato gravy with a gentle spice finish.",image:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=80"},
  {id:4,name:"Dal Makhani",category:"mains",label:"Main course",price:249,description:"Slow-cooked black lentils finished with a touch of cream.",image:"https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80"},
  {id:5,name:"Veg Biryani",category:"mains",label:"Main course",price:229,description:"Fragrant basmati rice layered with vegetables and whole spices.",image:"https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=900&q=80"},
  {id:6,name:"Butter Naan",category:"breads",label:"Breads & rice",price:49,description:"Soft tandoor-baked naan brushed with butter.",image:"https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=900&q=80"},
  {id:7,name:"Jeera Rice",category:"breads",label:"Breads & rice",price:139,description:"Fluffy basmati rice tempered with toasted cumin.",image:"https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=900&q=80"},
  {id:8,name:"Masala Chaas",category:"drinks",label:"Drinks",price:69,description:"A cooling yoghurt drink with roasted cumin and herbs.",image:"https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80"},
  {id:9,name:"Fresh Lime Soda",category:"drinks",label:"Drinks",price:79,description:"Fresh lime, fizz and a little sparkle.",image:"https://images.unsplash.com/photo-1513558161293-c87b2e9a8d7a?auto=format&fit=crop&w=900&q=80"}
];

const grid = document.getElementById("menuGrid");
const formatPrice = amount => `₹${amount}`;
function renderMenu(category="all") {
  const visible = category === "all" ? menuItems : menuItems.filter(item => item.category === category);
  grid.innerHTML = visible.map(item => `
    <article class="menu-card">
      <div class="food-image" style="background-image:url('${item.image}')"><span class="food-category">${item.label}</span></div>
      <div class="menu-card-body">
        <div class="menu-card-top"><h3>${item.name}</h3><span class="price">${formatPrice(item.price)}</span></div>
        <p>${item.description}</p>
        <button class="order-item" data-item="${item.id}">Order this item <span>↗</span></button>
      </div>
    </article>`).join("");
}
function whatsappReady() {
  return /^\d{10,15}$/.test(RESTAURANT.whatsappNumber) && !RESTAURANT.whatsappNumber.includes("X");
}
function openWhatsApp(message) {
  if (!whatsappReady()) {
    alert("Please add Nesta's WhatsApp number in script.js first. Use country code and digits only, e.g. 919876543210.");
    return;
  }
  window.open(`https://wa.me/${RESTAURANT.whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}
grid.addEventListener("click", event => {
  const button = event.target.closest("[data-item]");
  if (!button) return;
  const item = menuItems.find(entry => entry.id === Number(button.dataset.item));
  openWhatsApp(`Hi ${RESTAURANT.name}! I'd like to order:\n\n1 × ${item.name} — ${formatPrice(item.price)}\n\nPlease confirm availability and delivery details.`);
});
document.getElementById("categoryTabs").addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  document.querySelectorAll(".category-tabs button").forEach(tab => tab.classList.toggle("active", tab === button));
  renderMenu(button.dataset.category);
});
const generalMessage = `Hi ${RESTAURANT.name}! I'd like to know more about your menu and place an order.`;
["contactButton","floatingWhatsApp"].forEach(id => document.getElementById(id).addEventListener("click", event => {
  event.preventDefault();
  openWhatsApp(generalMessage);
}));
document.getElementById("addressText").textContent = RESTAURANT.address;
document.getElementById("hoursText").textContent = RESTAURANT.hours;
document.getElementById("phoneText").textContent = whatsappReady() ? `+${RESTAURANT.whatsappNumber}` : "Add WhatsApp number in script.js";
document.getElementById("year").textContent = new Date().getFullYear();
const menuToggle = document.getElementById("menuToggle");
menuToggle.addEventListener("click", () => {
  const nav = document.getElementById("mainNav");
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});
document.querySelectorAll("#mainNav a").forEach(link => link.addEventListener("click", () => {
  document.getElementById("mainNav").classList.remove("open");
  menuToggle.setAttribute("aria-expanded","false");
  menuToggle.textContent = "☰";
}));
renderMenu();
