const districts = [
  { name: "Baksa", places: "Manas National Park", festivals: "Bihu", description: "Located in Bodoland region." },
  { name: "Barpeta", places: "Barpeta Satra", festivals: "Raas Festival", description: "Famous for Vaishnavite culture." },
  { name: "Biswanath", places: "Biswanath Ghat", festivals: "Bihu", description: "Known as Gupta Kashi." },
  { name: "Bongaigaon", places: "Bagheswari Temple", festivals: "Durga Puja", description: "Industrial town of Assam." },
  { name: "Cachar", places: "Khaspur Ruins", festivals: "Bihu", description: "Southern Assam district." },
  { name: "Charaideo", places: "Maidams", festivals: "Bihu", description: "Historic Ahom burial mounds." },
  { name: "Chirang", places: "Manas Park", festivals: "Bwisagu", description: "Part of Bodoland region." },
  { name: "Darrang", places: "Orang National Park", festivals: "Bihu", description: "Rich in wildlife." },
  { name: "Dhemaji", places: "Malini Than", festivals: "Ali-Aye-Ligang", description: "Flood-prone but cultural hub." },
  { name: "Dhubri", places: "Gurdwara Sri Guru Tegh Bahadur Sahib", festivals: "Bihu", description: "Border district." },
  { name: "Dibrugarh", places: "Tea Gardens", festivals: "Magh Bihu", description: "Tea City of India." },
  { name: "Dima Hasao", places: "Haflong", festivals: "Bushu", description: "Hill district of Assam." },
  { name: "Goalpara", places: "Surya Pahar", festivals: "Bihu", description: "Historic archaeological site." },
  { name: "Golaghat", places: "Kaziranga National Park", festivals: "Bihu", description: "Famous for one-horned rhino." },
  { name: "Hailakandi", places: "Katlicherra", festivals: "Bihu", description: "Barak Valley district." },
  { name: "Hojai", places: "Hojai Town", festivals: "Bihu", description: "Commercial center." },
  { name: "Jorhat", places: "Majuli Island", festivals: "Raas Mahotsav", description: "Cultural capital of Assam." },
  { name: "Kamrup", places: "Deepor Beel", festivals: "Bihu", description: "Historic district." },
  { name: "Kamrup Metro", places: "Kamakhya Temple", festivals: "Bihu", description: "Contains Guwahati city." },
  { name: "Karbi Anglong", places: "Diphu", festivals: "Rongker", description: "Largest district of Assam." },
  { name: "Karimganj", places: "Badarpur Fort", festivals: "Eid, Bihu", description: "Southern border district." },
  { name: "Kokrajhar", places: "Chakrashila Wildlife Sanctuary", festivals: "Bwisagu", description: "Bodoland Territorial Region." },
  { name: "Lakhimpur", places: "Poba Reserve Forest", festivals: "Ali-Aye-Ligang", description: "Northern Assam district." },
  { name: "Majuli", places: "Vaishnavite Satras", festivals: "Raas", description: "World’s largest river island." },
  { name: "Morigaon", places: "Pobitora Wildlife Sanctuary", festivals: "Bihu", description: "Known for rhinos." },
  { name: "Nagaon", places: "Bordowa", festivals: "Bihu", description: "Birthplace of Srimanta Sankardev." },
  { name: "Nalbari", places: "Hari Mandir", festivals: "Durga Puja", description: "Agricultural district." },
  { name: "Sivasagar", places: "Rang Ghar", festivals: "Bihu", description: "Historic Ahom monuments." },
  { name: "Sonitpur", places: "Agnigarh", festivals: "Bihu", description: "Mythological significance." },
  { name: "South Salmara-Mankachar", places: "Brahmaputra River", festivals: "Bihu", description: "Riverine district." },
  { name: "Tamulpur", places: "Tamulpur Town", festivals: "Bwisagu", description: "Newly formed district." },
  { name: "Tinsukia", places: "Dibru-Saikhowa National Park", festivals: "Magh Bihu", description: "Easternmost district." },
  { name: "Udalguri", places: "Bhutan Border", festivals: "Bwisagu", description: "Border district." },
  { name: "West Karbi Anglong", places: "Hamren", festivals: "Rongker", description: "Hill district." }
];

const container = document.getElementById("districtContainer");
const searchInput = document.getElementById("searchInput");

function displayDistricts(data) {
  container.innerHTML = "";
  data.forEach(district => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<h3>${district.name}</h3>`;
    card.onclick = () => openModal(district);
    container.appendChild(card);
  });
}

function openModal(district) {
  document.getElementById("modalTitle").innerText = district.name;
  document.getElementById("modalPlaces").innerText = district.places;
  document.getElementById("modalFestivals").innerText = district.festivals;
  document.getElementById("modalDescription").innerText = district.description;
  document.getElementById("districtModal").style.display = "block";
}

document.getElementById("closeModal").onclick = function() {
  document.getElementById("districtModal").style.display = "none";
};

searchInput.addEventListener("keyup", function() {
  const filtered = districts.filter(d =>
    d.name.toLowerCase().includes(this.value.toLowerCase())
  );
  displayDistricts(filtered);
});

displayDistricts(districts);
const toggleBtn = document.getElementById("modeToggle");

// Default mode
if (localStorage.getItem("mode") === "dark") {
  document.body.classList.add("dark-mode");
  toggleBtn.innerText = "☀ Light Mode";
} else {
  document.body.classList.add("light-mode");
}

toggleBtn.addEventListener("click", () => {
  if (document.body.classList.contains("dark-mode")) {
    document.body.classList.remove("dark-mode");
    document.body.classList.add("light-mode");
    toggleBtn.innerText = "🌙 Dark Mode";
    localStorage.setItem("mode", "light");
  } else {
    document.body.classList.remove("light-mode");
    document.body.classList.add("dark-mode");
    toggleBtn.innerText = "☀ Light Mode";
    localStorage.setItem("mode", "dark");
  }
});
