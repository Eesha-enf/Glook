
const button = document.getElementById("button");
const result = document.getElementById("result");

button.addEventListener("click", function() {

    const luckyNumber = Math.floor(Math.random() * 100) + 1;

    result.textContent = "Your lucky number is " + luckyNumber + " 💗";

});

const burst = new mojs.Burst({
  radius:   { 9: 100 },
  count:    7,
  rotate:    { 0: 90 },
  opacity:  { 1: 0 },
});
document.addEventListener( 'click', function (e) {
  burst.replay();
});