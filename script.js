// The quiz: mark the tapped button, save the answer, then show the room's score.

const result = document.getElementById("result");
const score = document.getElementById("score");
let answered = false; // only a phone's first answer is saved

async function answer(button, isRight) {
  button.className = isRight ? "wrong" : "right";
  result.textContent = isRight ? "Correct!" : "Not quite, try again.";
  if (answered) return;
  answered = true;
  // save it in the answers table (is_right)
  await db.from("answers").insert({ is_right: isRight });
}

async function showScore() {
  const { data } = await db.from("answers").select("is_right");
  const correct = data.filter(a => a.is_right).length;
  // show it, e.g. "12 answers, 9 correct"
}

// check again every 2 seconds
