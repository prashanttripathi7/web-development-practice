let count = 0;

function changeLight() {

  let red = document.getElementById("red");
  let yellow = document.getElementById("yellow");
  let green = document.getElementById("green");

  red.style.backgroundColor = "grey";
  yellow.style.backgroundColor = "grey";
  green.style.backgroundColor = "grey";

  switch(count){
    case 0:
      red.style.backgroundColor = "red";
      count = 1;
      break;

      case 1:
        yellow.style.backgroundColor = "yellow"
        count = 2;
        break;

      case 2:
        green.style.backgroundColor = "green";
        count = 0;
        break;

  }
}