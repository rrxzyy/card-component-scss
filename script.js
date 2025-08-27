const card = document.getElementById("card-move");


window.addEventListener("mousemove", (e) => {
  X = e.clientX;
  Y = e.clientY;

  if (X <= 600 && Y <= 300) {
    card.style.boxShadow = `10px 10px black`;
  } else if (X >= 600 && Y <= 300) {
    card.style.boxShadow = `-10px 10px black`;
  } else if (X <= 600 && Y >= 300) {
    card.style.boxShadow = `10px -10px black`;
  } else if (X >= 600 && Y >= 300) {
    card.style.boxShadow = `-10px -10px black`;
  } else {
    card.style.boxShadow = `0px 0px black`;
  }
})