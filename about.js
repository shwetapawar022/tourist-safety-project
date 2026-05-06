// Feature cards data
const features = [
  {
    title: "Live Location Tracking",
    description: "Track tourists’ real-time location.",
    image: "Images/location.png",
    type: "default"
  },
  {
    title: "SOS Emergency Alert",
    description: "Send instant SOS alerts in emergencies.",
    image: "Images/sos.png",
    type: "alert"
  },
  {
    title: "Admin Monitoring System",
    description: "Monitor and manage tourist safety.",
    image: "Images/security.png",
    type: "admin"
  }
];

// Get container
const container = document.getElementById("featuresContainer");

// Render cards
features.forEach(feature => {
  const card = document.createElement("div");
  card.className = `feature-card ${feature.type}`;

  card.innerHTML = `
    <img src="${feature.image}" alt="${feature.title}">
    <h3>${feature.title}</h3>
    <p>${feature.description}</p>
  `;

  container.appendChild(card);
});
