function findPlace() {
    const start = document.getElementById("location").value;
    const destination = document.getElementById("destination").value;

    const result = document.getElementById("result");
    const line = document.getElementById("route-line");
    const markers = document.getElementById("markers");

    const locations = {
        "Main Entrance": { x: 910, y: 572 },
        "Reception": { x: 910, y: 460 },
        "Dining Area": { x: 170, y: 420 },
        "Vishalakshi Mantap": { x: 460, y: 278 },
        "Clinic": { x: 590, y: 430 },
        "Accommodation": { x: 700, y: 85 }
    };

    if (!destination) {
        result.innerHTML = "Please select your destination.";
        return;
    }

    if (start === destination) {
        result.innerHTML = "You are already at " + destination;
        line.removeAttribute("x1");
        markers.innerHTML = "";
        return;
    }

    const source = locations[start];
    const target = locations[destination];

    line.setAttribute("x1", source.x);
line.setAttribute("y1", source.y);
line.setAttribute("x2", target.x);
line.setAttribute("y2", target.y);

line.style.stroke = "#16a34a";
line.style.strokeWidth = "10";
line.style.opacity = "1";

    markers.innerHTML = `
        <circle cx="${source.x}" cy="${source.y}"
            r="13" fill="green" stroke="white" stroke-width="3"/>

        <circle cx="${target.x}" cy="${target.y}"
            r="13" fill="red" stroke="white" stroke-width="3"/>
    `;

    result.innerHTML =
        "Source: " + start +
        "<br>Destination: " + destination;

    document.querySelector(".campus_map").scrollIntoView({
        behavior: "smooth"
    });
}
