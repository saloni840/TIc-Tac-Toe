let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let newgame = document.querySelector("#new");
let msgg = document.querySelector(".msgg");

let msg = document.querySelector("#msg");

let turn0 = true;

const winpatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("clicked");
    if (turn0) {
      box.innerText = "O";
      turn0 = false;
    } else {
      box.innerText = "X";
      turn0 = true;
    }
    box.disabled = true;

    check();
  });
});

const resetGame = () => {
  turn0 = true;
  enable();
  msgg.classList.add("hide");
}

const disable = () => {
  for (let box of boxes) {
    box.disabled = true;

  }
};

const enable = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";

  }
};

const ShowWinner = (winner) => {
    msg.innerText = 'congrat, winner ',{winner}
    msgg.classList.remove("hide")
    disable();
};

const check = () => {
  for (pattern of winpatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        console.log("winner", pos1Val);
        ShowWinner(pos1Val);
      }
    }
  }
};

newgame.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);