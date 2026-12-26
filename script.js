function changeColor(colour1, colour2) {
    document.body.style.color = colour2;
}

// Obtaining the canvas element and its 2D rendering context.
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// Setting the canvas dimensions to match the viewport size.
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Initializing an array to store circle information.
const circles = [];

// Defining constants for control.
const maxCircles = 50; // Limiting the number of circles on the canvas.
const trailLength = 20; // Specifying the length of the trails.

// Generating a random color for the circles.
function getRandomColor() {
  const colours = ["#33e7ff", "#33FF57", "#3357FF", "#0df65b", "#658eb1", "#33FFF3", "#02cf76"];

  const random = Math.floor(Math.random() * colours.length);
  return colours[random];
}

// Creating a new circle and adding it to the array, managing the maximum limit.
function createCircle(x, y, radius, color) {
  circles.push({
    x,
    y,
    radius,
    color
  });

  // Removing the oldest circle if the maximum circle count is reached.
  if (circles.length > maxCircles) {
    circles.shift();
  }
}

// Function to draw the canvas and animate the circles.
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height); // Clearing the canvas.

  // Looping through the circles array, drawing each with a fading effect.
  for (let i = 0; i < circles.length; i++) {
    const circle = circles[i];

    ctx.beginPath();
    ctx.arc(circle.x, circle.y, circle.radius, 0, Math.PI * 2);
    ctx.fillStyle = circle.color;

    // Adjusting the transparency based on the circle's position in the array.
    ctx.globalAlpha = (i / circles.length) * 0.5;
    ctx.fill();

    circle.radius += 0.5; // Increasing the radius for animation.

    // Removing old circles when they exceed a certain size.
    if (circle.radius > 20) {
      circles.splice(i, 1);
      i--;
    }
  }

  requestAnimationFrame(draw); // Continuing the animation loop.
}

// Function for handling mouse movement and creating new circles at the pointer.
function onMouseMove(event) {
  const x = event.clientX;
  const y = event.clientY;
  createCircle(x, y, 0, getRandomColor()); // Creating a new circle at the mouse position.
}

window.addEventListener("mousemove", onMouseMove);

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

draw(); // Starting the animation loop.

