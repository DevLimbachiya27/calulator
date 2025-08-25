var screen = document.getElementById("screen");
var buttons = document.getElementsByTagName("button");

var num1 = "";
var num2 = "";
var op = "";
var ans = "";

function update(val) {
  screen.textContent = val;
}

for (var i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    var key = this.textContent;
    var action = this.getAttribute("data-action");

    if (action === "clear") {
      num1 = "";
      num2 = "";
      op = "";
      ans = "";
      update("0");
    }

    else if (action === "operator") {
      if (key === "+" || key === "-" || key === "*" || key === "/") {
        if (num1 !== "") {
          op = key;
          update(num1 + " " + op);
        }
      }

      else if (key === "√") {
        if (num1 !== "") {
          var n = parseFloat(num1);
          if (n < 0) {
            ans = "Error";
          } else {
            ans = Math.sqrt(n);
          }
          update(ans);
          num1 = ans.toString();
          num2 = "";
          op = "";
        }
      }

      else if (key === "³") {
        if (num1 !== "") {
          var n = parseFloat(num1);
          ans = n * n * n;
          update(ans);
          num1 = ans.toString();
          num2 = "";
          op = "";
        }
      }
    }

    else if (action === "equal") {
      if (num1 !== "" && op !== "" && num2 !== "") {
        var a = parseFloat(num1);
        var b = parseFloat(num2);

        if (op === "+") {
          ans = a + b;
        } else if (op === "-") {
          ans = a - b;
        } else if (op === "*") {
          ans = a * b;
        } else if (op === "/") {
          if (b === 0) {
            ans = "Error";
          } else {
            ans = a / b;
          }
        }

        update(ans);
        num1 = ans.toString();
        num2 = "";
        op = "";
      }
    }

    else if (action === "dot") {
      if (op === "") {
        if (num1.indexOf(".") === -1) {
          num1 += ".";
        }
        update(num1);
      } else {
        if (num2.indexOf(".") === -1) {
          num2 += ".";
        }
        update(num1 + " " + op + " " + num2);
      }
    }

    else if (action === "num") {
      if (op === "") {
        num1 += key;
        update(num1);
      } else {
        num2 += key;
        update(num1 + " " + op + " " + num2);
      }
    }
  });
}
