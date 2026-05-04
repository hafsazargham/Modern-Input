const inp = document.querySelector(".main-input");
const count = document.querySelector(".char-count");
const hint = document.querySelector(".hint");

const MAX = 30;
const WARNING = 25;

hint.textContent = `Max ${MAX} characters`;

inp.setAttribute("maxlength", MAX);

function updateUI() {
  const len = inp.value.length;

  count.textContent = `${len} / ${MAX}`;

  count.classList.remove("near", "over");

  if (len >= MAX) {
    count.classList.add("over");
  } else if (len >= WARNING) {
    count.classList.add("near");
  }
}

inp.addEventListener("input", () => {
  if (inp.value.length > MAX) {
    inp.value = inp.value.slice(0, MAX);
  }
  updateUI();
});

updateUI();
