let volume = document.getElementById("volume");
let images = [
  "../assets/Manga/vol01.jpg",
  "../assets/Manga/vol02.jpg",
  "../assets/Manga/vol03.jpg",
  "../assets/Manga/vol04.jpg",
  "../assets/Manga/vol05.jpg",
  "../assets/Manga/vol06.jpg",
  "../assets/Manga/vol07.jpg",
  "../assets/Manga/vol08.jpg",
  "../assets/Manga/vol09.jpg",
  "../assets/Manga/vol10.jpg"
];
let number = 0;

function next() {
  number = number + 1;
  if (number == images.length) {
    number = 0;                   // after the last one, go to the first
  }
  volume.src = images[number];
}

function prev() {
  number = number - 1;
  if (number < 0) {
    number = images.length - 1;   // before the first one, go to the last
  }
  volume.src = images[number];
}
