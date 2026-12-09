
"use strict";

// =====================================
// HOTELLUX - MAIN JAVASCRIPT
// =====================================

const $ = (id) => document.getElementById(id);

const rooms = [
  {
    id: 1, name: "Classic Standard", category: "standard",
    price: 650000, capacity: 2, size: 28, beds: "1 King Bed",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900",
    description: "Shinam va zamonaviy dizayndagi qulay xona. Kundalik dam olish uchun ideal."
  },
  {
    id: 2, name: "Superior Standard", category: "standard",
    price: 780000, capacity: 2, size: 32, beds: "1 Queen Bed",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900",
    description: "Keng xona, qulay mebellar va barcha zamonaviy sharoitlar."
  },
  {
    id: 3, name: "Deluxe Garden", category: "deluxe",
    price: 1100000, capacity: 3, size: 42, beds: "1 King Bed",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=900",
    description: "Bog‘ manzarasi va alohida dam olish hududiga ega hashamatli xona."
  },
  {
    id: 4, name: "Deluxe Panorama", category: "deluxe",
    price: 1350000, capacity: 3, size: 48, beds: "1 King Bed",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=900",
    description: "Shahar manzarasi, keng derazalar va yuqori darajadagi qulaylik."
  },
  {
    id: 5, name: "Executive Suite", category: "suite",
    price: 1800000, capacity: 4, size: 65, beds: "King + Sofa",
    image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=900",
    description: "Yotoqxona va mehmonxona qismiga ega keng va nafis apartament."
  },
  {
    id: 6, name: "Royal Suite", category: "suite",
    price: 2200000, capacity: 4, size: 78, beds: "2 King Beds",
    image: "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?w=900",
    description: "Maxsus interyer, katta xona va premium xizmatlar."
  },
  {
    id: 7, name: "Presidential Gold", category: "presidential",
    price: 3500000, capacity: 6, size: 120, beds: "2 King Beds",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=900",
    description: "Eng yuqori darajadagi hashamat, alohida mehmonxona va katta yotoqxona."
  },
  {
    id: 8, name: "Presidential Royal", category: "presidential",
    price: 5000000, capacity: 6, size: 160, beds: "3 King Beds",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
    description: "HOTELLUX ning eng hashamatli xonasi. Betakror dizayn va VIP xizmat."
  }
];

const translations = {
  uz: {
    home: "Bosh sahifa", rooms: "Xonalar", services: "Xizmatlar",
    gallery: "Galereya", about: "Biz haqimizda", contact: "Aloqa",
    bookNow: "Bron qilish", heroTitle: "Hashamat va qulaylik bir manzilda.",
    heroText: "Unutilmas dam olish, ajoyib xizmat va betakror muhit sizni kutmoqda.",
    explore: "Xonalarni ko‘rish", discover: "Biz haqimizda",
    checkin: "KELISH SANASI", checkout: "KETISH SANASI",
    guests: "MEHMONLAR", search: "Qidirish",
    introTitle: "Oddiy dam olish emas, haqiqiy taassurot.",
    introText: "HOTELLUX — zamonaviy qulaylik, nafis dizayn va yuqori darajadagi xizmat uyg‘unlashgan maskan. Har bir mehmonimiz uchun unutilmas tajriba yaratamiz.",
    learnMore: "Batafsil ma'lumot →",
    roomsTitle: "Bizning xonalarimiz", roomsText: "Siz uchun eng yaxshi qulaylik va hashamat.",
    servicesTitle: "Maxsus xizmatlarimiz",
    servicesText: "Har bir lahzangizni yanada yoqimli qilamiz."
  },
  ru: {
    home: "Главная", rooms: "Номера", services: "Услуги",
    gallery: "Галерея", about: "О нас", contact: "Контакты",
    bookNow: "Бронировать", heroTitle: "Роскошь и комфорт в одном месте.",
    heroText: "Незабываемый отдых, отличный сервис и особая атмосфера ждут вас.",
    explore: "Наши номера", discover: "О нас",
    checkin: "ДАТА ЗАЕЗДА", checkout: "ДАТА ВЫЕЗДА",
    guests: "ГОСТИ", search: "Поиск",
    introTitle: "Не просто отдых, а настоящее впечатление.",
    introText: "HOTELLUX — место, где сочетаются современный комфорт, изысканный дизайн и высокий уровень сервиса.",
    learnMore: "Подробнее →",
    roomsTitle: "Наши номера", roomsText: "Лучший комфорт и роскошь для вас.",
    servicesTitle: "Наши услуги",
    servicesText: "Сделаем каждое мгновение приятнее."
  },
  en: {
    home: "Home", rooms: "Rooms", services: "Services",
    gallery: "Gallery", about: "About", contact: "Contact",
    bookNow: "Book Now", heroTitle: "Luxury and comfort in one destination.",
    heroText: "Unforgettable stays, excellent service and a unique atmosphere await you.",
    explore: "Explore Rooms", discover: "About Us",
    checkin: "CHECK-IN", checkout: "CHECK-OUT",
    guests: "GUESTS", search: "Search",
    introTitle: "More than a stay, a real experience.",
    introText: "HOTELLUX combines modern comfort, elegant design and exceptional hospitality to create an unforgettable experience.",
    learnMore: "Learn More →",
    roomsTitle: "Our Rooms", roomsText: "The finest comfort and luxury for you.",
    servicesTitle: "Our Services",
    servicesText: "We make every moment more enjoyable."
  }
};

const STORAGE = {
  bookings: "hotellux_bookings",
  theme: "hotellux_theme",
  language: "hotellux_language"
};

let activeFilter = "all";
let selectedRoom = null;
let currentLanguage = localStorage.getItem(STORAGE.language) || "uz";
let toastTimer;

// -------------------------------------
// HELPERS
// -------------------------------------

function money(amount) {
  return new Intl.NumberFormat("uz-UZ").format(amount) + " so‘m";
}

function getBookings() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE.bookings)) || [];
  } catch {
    return [];
  }
}

function saveBookings(bookings) {
  localStorage.setItem(STORAGE.bookings, JSON.stringify(bookings));
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

function todayString() {
  const date = new Date();
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().split("T")[0];
}

function dateDifference(start, end) {
  const a = new Date(start + "T00:00:00");
  const b = new Date(end + "T00:00:00");
  return Math.round((b - a) / 86400000);
}

// -------------------------------------
// ROOM CARDS
// -------------------------------------

function renderRooms() {
  let list = [...rooms];

  if (activeFilter !== "all") {
    list = list.filter(room => room.category === activeFilter);
  }

  const sort = $("sortRooms").value;
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);

  $("emptyRooms").classList.toggle("hidden", list.length > 0);

  $("roomsGrid").innerHTML = list.map(room => `
    <article class="room-card">
      <div class="room-image">
        <img src="${room.image}" alt="${room.name}" loading="lazy">
        <span class="room-tag">${room.category}</span>
      </div>
      <div class="room-body">
        <h3>${room.name}</h3>
        <p class="room-description">${room.description}</p>
        <div class="room-meta">
          <span>♙ ${room.capacity} mehmon</span>
          <span>▢ ${room.size} m²</span>
          <span>🛏 ${room.beds}</span>
        </div>
        <div class="room-bottom">
          <div class="room-price">
            <strong>${money(room.price)}</strong>
            <small>/ bir kecha</small>
          </div>
          <div class="room-actions">
            <button class="details-btn" data-details="${room.id}">Batafsil</button>
            <button class="book-room-btn" data-room-book="${room.id}">Bron</button>
          </div>
        </div>
      </div>
    </article>
  `).join("");
}

// -------------------------------------
// ROOM FILTERS
// -------------------------------------

$("roomFilters").addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  activeFilter = button.dataset.filter;

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.toggle("active", btn === button);
  });

  renderRooms();
});

$("sortRooms").addEventListener("change", renderRooms);

// -------------------------------------
// MODAL
// -------------------------------------

function openModal(room = null) {
  selectedRoom = room;
  $("bookingRoomId").value = room ? room.id : "";
  $("modalTitle").textContent = room ? room.name + " — bron qilish" : "Xonani bron qilish";
  $("modalRoomInfo").textContent = room
    ? `${money(room.price)} / kecha · ${room.capacity} mehmon`
    : "O‘zingizga mos xonani tanlang.";

  const checkin = $("searchCheckin").value || todayString();
  const checkout = $("searchCheckout").value || "";
  $("bookingCheckin").min = todayString();
  $("bookingCheckout").min = checkin;
  $("bookingCheckin").value = checkin;
  $("bookingCheckout").value = checkout;
  $("bookingGuests").value = $("searchGuests").value || "2";

  updateBookingTotal();

  $("bookingModal").classList.add("open");
  $("bookingModal").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  $("bookingModal").classList.remove("open");
  $("bookingModal").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.addEventListener("click", (event) => {
  const bookButton = event.target.closest("[data-room-book]");
  const detailsButton = event.target.closest("[data-details]");

  if (bookButton) {
    const room = rooms.find(r => r.id === Number(bookButton.dataset.roomBook));
    openModal(room);
  }

  if (detailsButton) {
    const room = rooms.find(r => r.id === Number(detailsButton.dataset.details));
    if (room) openModal(room);
  }

  if (event.target.closest("[data-booking]")) {
    openModal();
  }

  if (event.target.closest("[data-close]")) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

// -------------------------------------
// BOOKING CALCULATOR
// -------------------------------------

function updateBookingTotal() {
  const start = $("bookingCheckin").value;
  const end = $("bookingCheckout").value;

  const nights = dateDifference(start, end);
  const price = selectedRoom ? selectedRoom.price : 650000;

  $("bookingTotal").textContent =
    nights > 0 ? money(price * nights) : money(0);
}

$("bookingCheckin").addEventListener("change", () => {
  $("bookingCheckout").min = $("bookingCheckin").value;

  if ($("bookingCheckout").value <= $("bookingCheckin").value) {
    $("bookingCheckout").value = "";
  }

  updateBookingTotal();
});

$("bookingCheckout").addEventListener("change", updateBookingTotal);
$("bookingGuests").addEventListener("change", updateBookingTotal);

// -------------------------------------
// CONFIRM BOOKING
// -------------------------------------

$("bookingForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = $("guestName").value.trim();
  const phone = $("guestPhone").value.trim();
  const start = $("bookingCheckin").value;
  const end = $("bookingCheckout").value;
  const guests = Number($("bookingGuests").value);

  if (name.length < 3) {
    showToast("Ism familiyangizni to‘liq kiriting.");
    return;
  }

  if (phone.length < 9) {
    showToast("Telefon raqamini to‘g‘ri kiriting.");
    return;
  }

  if (!start || !end || dateDifference(start, end) <= 0) {
    showToast("Ketish sanasi kelish sanasidan keyin bo‘lishi kerak.");
    return;
  }

  if (start < todayString()) {
    showToast("O‘tgan sanaga bron qilish mumkin emas.");
    return;
  }

  const room = selectedRoom || rooms[0];

  if (guests > room.capacity) {
    showToast(`Bu xona ko‘pi bilan ${room.capacity} kishiga mo‘ljallangan.`);
    return;
  }

  const nights = dateDifference(start, end);
  const total = nights * room.price;

  const booking = {
    id: Date.now(),
    name,
    phone,
    roomName: room.name,
    roomId: room.id,
    checkin: start,
    checkout: end,
    guests,
    nights,
    total,
    status: "Kutilmoqda",
    createdAt: new Date().toLocaleString("uz-UZ")
  };

  const bookings = getBookings();
  bookings.unshift(booking);
  saveBookings(bookings);

  renderHistory();
  closeModal();
  $("bookingForm").reset();
  selectedRoom = null;

  showToast("Bron so‘rovingiz saqlandi! Rahmat.");
});

// -------------------------------------
// SEARCH ROOMS
// -------------------------------------

$("searchCheckin").min = todayString();
$("searchCheckin").value = todayString();

$("searchCheckout").min = todayString();

$("searchCheckin").addEventListener("change", () => {
  $("searchCheckout").min = $("searchCheckin").value;
  if ($("searchCheckout").value <= $("searchCheckin").value) {
    $("searchCheckout").value = "";
  }
});

$("searchRooms").addEventListener("click", () => {
  const start = $("searchCheckin").value;
  const end = $("searchCheckout").value;
  const guests = Number($("searchGuests").value);

  if (!start || !end || dateDifference(start, end) <= 0) {
    showToast("Kelish va ketish sanalarini to‘g‘ri tanlang.");
    return;
  }

  if (start < todayString()) {
    showToast("Kelish sanasi bugundan oldin bo‘lmasligi kerak.");
    return;
  }

  const available = rooms.filter(room => room.capacity >= guests);

  $("roomsGrid").innerHTML = available.map(room => `
    <article class="room-card">
      <div class="room-image">
        <img src="${room.image}" alt="${room.name}" loading="lazy">
        <span class="room-tag">${room.category}</span>
      </div>
      <div class="room-body">
        <h3>${room.name}</h3>
        <p class="room-description">${room.description}</p>
        <div class="room-meta">
          <span>♙ ${room.capacity} mehmon</span>
          <span>▢ ${room.size} m²</span>
        </div>
        <div class="room-bottom">
          <div class="room-price"><strong>${money(room.price)}</strong><small>/ bir kecha</small></div>
          <button class="book-room-btn" data-room-book="${room.id}">Bron</button>
        </div>
      </div>
    </article>
  `).join("");

  $("emptyRooms").classList.toggle("hidden", available.length > 0);

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filter === "all");
  });
  activeFilter = "all";

  document.querySelector("#rooms").scrollIntoView({ behavior: "smooth" });
  showToast(`${available.length} ta mos xona topildi. Sana bo‘yicha yakuniy mavjudlik tasdiqlanmagan.`);
});

// -------------------------------------
// BOOKING HISTORY
// -------------------------------------

function renderHistory() {
  const bookings = getBookings();

  if (!bookings.length) {
    $("historyList").innerHTML = "<p style='color:var(--muted);font-size:13px'>Hozircha bronlar mavjud emas.</p>";
    return;
  }

  $("historyList").innerHTML = bookings.map(booking => `
    <div class="history-item">
      <strong>${booking.roomName}</strong><br>
      Ism: ${escapeHTML(booking.name)}<br>
      Telefon: ${escapeHTML(booking.phone)}<br>
      Kelish: ${booking.checkin}<br>
      Ketish: ${booking.checkout}<br>
      Mehmonlar: ${booking.guests}<br>
      Tunlar: ${booking.nights}<br>
      Jami: <strong>${money(booking.total)}</strong><br>
      Holati: ${booking.status}<br>
      <small>${booking.createdAt}</small>
    </div>
  `).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  })[char]);
}

$("historyToggle").addEventListener("click", () => {
  $("historyPanel").classList.add("open");
});

$("closeHistory").addEventListener("click", () => {
  $("historyPanel").classList.remove("open");
});

$("clearHistory").addEventListener("click", () => {
  if (!getBookings().length) {
    showToast("Tarix allaqachon bo‘sh.");
    return;
  }

  if (confirm("Barcha bronlar tarixini o‘chirmoqchimisiz?")) {
    saveBookings([]);
    renderHistory();
    showToast("Bronlar tarixi tozalandi.");
  }
});

// -------------------------------------
// DARK / LIGHT THEME
// -------------------------------------

function applyTheme(theme) {
  document.body.classList.toggle("light", theme === "light");
  $("themeToggle").textContent = theme === "light" ? "☀" : "☾";
  localStorage.setItem(STORAGE.theme, theme);
}

applyTheme(localStorage.getItem(STORAGE.theme) || "dark");

$("themeToggle").addEventListener("click", () => {
  const next = document.body.classList.contains("light") ? "dark" : "light";
  applyTheme(next);
});

// -------------------------------------
// MOBILE MENU
// -------------------------------------

$("menuToggle").addEventListener("click", () => {
  $("navLinks").classList.toggle("open");
});

$("navLinks").addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    $("navLinks").classList.remove("open");
  }
});

// -------------------------------------
// LANGUAGE SYSTEM
// -------------------------------------

function applyLanguage(language) {
  const dictionary = translations[language] || translations.uz;
  currentLanguage = language;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (dictionary[key]) {
      if (key === "heroTitle" || key === "introTitle") {
        const parts = dictionary[key].split(/(?<=\.)\s+|(?<=,)\s+/);
        element.textContent = dictionary[key];
      } else {
        element.textContent = dictionary[key];
      }
    }
  });

  document.documentElement.lang = language;
  $("languageSelect").value = language;
  localStorage.setItem(STORAGE.language, language);
}

$("languageSelect").value = currentLanguage;
$("languageSelect").addEventListener("change", (event) => {
  applyLanguage(event.target.value);
  showToast("Til o‘zgartirildi.");
});

// -------------------------------------
// CONTACT FORM
// -------------------------------------

$("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = $("contactName").value.trim();
  const email = $("contactEmail").value.trim();
  const message = $("contactMessage").value.trim();

  if (!name || !email || !message) {
    showToast("Barcha maydonlarni to‘ldiring.");
    return;
  }

  // Demo: xabar serverga yuborilmaydi.
  showToast("Xabaringiz qabul qilindi (demo rejim).");
  $("contactForm").reset();
});

// -------------------------------------
// HEADER SCROLL EFFECT
// -------------------------------------

window.addEventListener("scroll", () => {
  $("header").style.boxShadow =
    window.scrollY > 30 ? "0 8px 30px #0005" : "none";
});

// -------------------------------------
// INITIALIZE
// -------------------------------------

renderRooms();
renderHistory();
applyLanguage(currentLanguage);
