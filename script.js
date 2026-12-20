const locations = {
    "Main Entrance": { x: 910, y: 572 },
    "Reception": { x: 910, y: 460 },
    "Dining Area": { x: 170, y: 420 },
    "Vishalakshi Mantap": { x: 460, y: 278 },
    "Clinic": { x: 590, y: 430 },
    "Accommodation": { x: 700, y: 85 }
};

function findPlace() {

    const start = document.getElementById("location").value;
    const destination = document.getElementById("destination").value;

    const result = document.getElementById("result");
    const line = document.getElementById("route-line");
    const markers = document.getElementById("markers");

    if (!destination) {
        result.innerHTML = "Please select your destination.";
        return;
    }

    if (start === destination) {
        result.innerHTML = "You are already at " + destination + ".";
        line.removeAttribute("x1");
        markers.innerHTML = "";
        return;
    }

    const source = locations[start];
    const target = locations[destination];

    // Draw connection between source and destination
    line.setAttribute("x1", source.x);
    line.setAttribute("y1", source.y);
    line.setAttribute("x2", target.x);
    line.setAttribute("y2", target.y);

    // Display two location markers
    markers.innerHTML = `
        <circle cx="${source.x}" cy="${source.y}"
                r="13" fill="#16a34a" class="marker"/>
        <text x="${source.x + 17}" y="${source.y - 15}"
              class="marker-label">SOURCE</text>

        <circle cx="${target.x}" cy="${target.y}"
                r="13" fill="#dc2626" class="marker"/>
        <text x="${target.x + 17}" y="${target.y - 15}"
              class="marker-label">DESTINATION</text>
    `;

    result.innerHTML = `
        <h3>Route Selected!</h3>
        <p>🟢 Starting Point: ${start}</p>
        <p>🔴 Destination: ${destination}</p>
        <p>Check the map for both location markers and their connection.</p>
        <p><strong>Note:</strong> The connecting line is illustrative,
        not a verified walking route.</p>
    `;

    document.querySelector(".campus_map").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function showHelp() {
    const help = document.getElementById("help");

    help.innerHTML = `
        <h3>Visitor Assistance</h3>
        <p>Please visit the Information Centre or contact
        an authorised campus volunteer.</p>
    `;
}
