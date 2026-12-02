<input type="number" id="num1"> +
  <input type="number" id="num2">
  <button onclick="calculate()">相加</button>
  <p id="result"></p>

    function calculate() {
      var a = parseInt(document.getElementById("num1").value);
      var b = parseInt(document.getElementById("num2").value);
      var sum = a + b;
      document.getElementById("result").innerHTML = "結果：" + sum;
    }
