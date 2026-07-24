// JSON object containing my favorite artists
const favoriteArtists = {
  "artists": [
    {
      "name": "Alan Walker",
      "bestSong": "Alone, Pt. II",
      "genre": "Electronic Dance Music"
    },
    {
      "name": "Audien",
      "bestSong": "Would You Even Know",
      "genre": "Progressive House"
    },
    {
      "name": "Daddy Yankee",
      "bestSong": "Limbo",
      "genre": "Reggaeton"
    },
    {
      "name": "Don Toliver",
      "bestSong": "Lose My Mind",
      "genre": "Hip-Hop and R&B"
    },
    {
      "name": "Shakira",
      "bestSong": "Inevitable",
      "genre": "Latin Pop"
    }
  ]
};

// Run the function after the page loads
document.addEventListener("DOMContentLoaded", function () {
  displayArtists();
});

// Display the artists inside the Bootstrap table
function displayArtists() {
  const tableBody = document.getElementById("artistTableBody");

  favoriteArtists.artists.forEach(function (artist) {
    const tableRow = document.createElement("tr");

    tableRow.innerHTML = `
      <td>${artist.name}</td>
      <td>${artist.bestSong}</td>
      <td>${artist.genre}</td>
    `;

    tableBody.appendChild(tableRow);
  });
}