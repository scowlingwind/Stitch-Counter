const counter = document.querySelector(".count");
const counterState = {
  nstitches: 0,
  counter: counter
}


document.querySelectorAll('.animated_btn').forEach(button => {
  button.addEventListener('click', (event) => {
    button.classList.add('is-playing');
    if (button.id == "plus_button") {
      counterState.nstitches += 1;
      counterState.counter.innerText = counterState.nstitches;
    } else if (button.id == "minus_button") { 
    if (counterState.nstitches > 0) {
      counterState.nstitches -= 1;
    }
      counterState.counter.innerText = counterState.nstitches;
    }
  });

  button.addEventListener('animationend', () => {
    button.classList.remove('is-playing');
  });
});

const plusbtn = document.getElementById("plus_button")
function increment() {
  console.log(`incremented`);
}
