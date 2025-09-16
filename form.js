const input = document.getElementById("comment");

const remainingCharsSpan = document.getElementById("remaining-characters");
const totalChars = document.getElementById("total-chars");

function inputTextChange(event) {
  const textInputLength = event.target.value.length;

  const remainingCharsQty = totalChars.textContent - textInputLength;

  if (remainingCharsQty > 0 && remainingCharsQty <= 20) {
    remainingCharsSpan.classList.add("warning");
    input.classList.add("warning");
    remainingCharsSpan.classList.remove("error");
    input.classList.remove("error");
  } else if (remainingCharsQty === 0) {
    remainingCharsSpan.classList.remove("warning");
    input.classList.remove("warning");
    remainingCharsSpan.classList.add("error");
    input.classList.add("error");
  } else {
    remainingCharsSpan.classList.remove("error");
    input.classList.remove("error");
    remainingCharsSpan.classList.remove("warning");
    input.classList.remove("warning");
  }

  remainingCharsSpan.textContent = remainingCharsQty;
}
input.addEventListener("input", inputTextChange);
