let input = document.getElementById("input");

function toast(msg) {
  Toastify({
    text: msg,
    duration: 2000,
    gravity: "top",
    position: "center",
    backgroundColor: "#ff4c4c",
    stopOnFocus: false
  }).showToast();
}

function fixFloat(num) {
  return Math.round((num + Number.EPSILON) * 1000000000) / 1000000000;
}

function setNum(val) {
  let last = input.value.slice(-1);

  if (["+", "-", "*", "/"].includes(val)) {
    if (input.value === "" || ["+", "-", "*", "/"].includes(last)) {
      toast("Invalid Operator");
      return;
    }
  }

  if (val === ".") {
    let parts = input.value.split(/[\+\-\*\/]/);
    if (parts[parts.length - 1].includes(".")) {
      toast("Invalid Decimal");
      return;
    }
  }

  input.value += val;
}

function clearAllData() {
  input.value = "";
}

function backSpace() {
  input.value = input.value.slice(0, -1);
}

function Equal() {
  try {
    if (input.value === "") return;
    let result = eval(input.value);
    input.value = fixFloat(result);
  } catch {
    toast("Invalid Expression");
    input.value = "";
  }
}

function Square() {
  if (input.value) input.value = fixFloat(Math.pow(Number(input.value), 2));
}

function Cube() {
  if (input.value) input.value = fixFloat(Math.pow(Number(input.value), 3));
}

function CubeRoot() {
  if (input.value) input.value = fixFloat(Math.cbrt(Number(input.value)));
}

function Sqrt() {
  if (input.value) input.value = fixFloat(Math.sqrt(Number(input.value)));
}

function Percent() {
  if (!input.value) return;

  let exp = input.value;
  let lastOpIndex = Math.max(
    exp.lastIndexOf("+"),
    exp.lastIndexOf("-"),
    exp.lastIndexOf("*"),
    exp.lastIndexOf("/")
  );

  if (lastOpIndex === -1) {
    input.value = fixFloat(Number(exp) / 100);
    return;
  }

  let operator = exp[lastOpIndex];
  let before = Number(exp.substring(0, lastOpIndex));
  let after = Number(exp.substring(lastOpIndex + 1));

  if (isNaN(before) || isNaN(after)) {
    toast("Invalid % usage");
    return;
  }

  let percentValue = fixFloat((before * after) / 100);
  input.value = before + operator + percentValue;
}

document.addEventListener("keydown", (e) => {
  let key = e.key;

  if (!isNaN(key)) setNum(key);
  if (["+", "-", "*", "/"].includes(key)) setNum(key);

  if (key === "Enter") Equal();
  if (key === "Backspace") backSpace();
  if (key === "Escape") clearAllData();
  if (key === ".") setNum(".");
});
