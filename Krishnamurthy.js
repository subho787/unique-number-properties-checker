/*function checkArmstrong() {
    const num = document.getElementById("armstrongInput").value;
    const numstr=num.toString();
    const numlength= numstr.length;
    const result = document.getElementById("Result");
    result.style.alignContent="center";
    result.style.width="100%";
    result.style.borderRadius="9px";
    result.style.height="40px";
    result.style.fontSize="20px";
    result.style.fontFamily="arial";
    result.style.fontWeight="bold";
    result.style.fontStyle="italic";
    result.style.color="white";  
    result.style.display="flex";
    result.style.alignItems="center";
    result.style.justifyContent="center";
    
    let sum = 0;
   for (let i = 0; i < numlength; i++) {
    const element = parseInt(numstr[i]);
    sum=sum+Math.pow(element,numlength);
    
   }
    

        if (sum == num) {
            result.textContent = `${num} is a armstrong number.`;
            document.getElementById("yes").play();
            result.style.background="linear-gradient(120deg, lightgreen , green, lightgreen)";
        } 
        else {
            result.textContent = `${num} is not a armstrong number.`;
            document.getElementById("not").play();
            result.style.background="linear-gradient(120deg, #ffcccc , red ,#ffcccc)";
        }
}*/

function checkKrishnamurthy() {
  const num = Number(document.getElementById("krishnamurthyInput").value);
  const result = document.getElementById("Result");
  
  // Function to calculate factorial
  function factorial(n) {
      let fact = 1;
      for (let i = 1; i <= n; i++) {
          fact *= i;
      }
      return fact;
  }

  // Sum of factorials of digits
  const digits = num.toString().split('');
  let sum = 0;
  for (let digit of digits) {
      sum += factorial(Number(digit));
  }

  // Styling
  result.style.alignContent = "center";
  result.style.width = "100%";
  result.style.borderRadius = "9px";
  result.style.height = "40px";
  result.style.fontSize = "20px";
  result.style.fontFamily = "arial";
  result.style.fontWeight = "bold";
  result.style.fontStyle = "italic";
  result.style.color = "white";  
  result.style.display = "flex";
  result.style.alignItems = "center";
  result.style.justifyContent = "center";

  // Result logic
  if (sum === num) {
      result.textContent = `${num} is a Krishnamurthy number.`;
      document.getElementById("yes").play();
      result.style.background = "linear-gradient(120deg, lightgreen , green, lightgreen)";
  } else {
      result.textContent = `${num} is not a Krishnamurthy number.`;
      document.getElementById("not").play();
      result.style.background = "linear-gradient(120deg, #ffcccc , red ,#ffcccc)";
  }
}

function showDiv(id) {
    var cDiv = document.getElementById('c-div');
    var jsDiv = document.getElementById('js-div');
    var cppDiv = document.getElementById('c++-div');
    var pyDiv = document.getElementById('py-div');
    
    if (id === 'c') {
      cDiv.classList.add('show');
      cDiv.classList.remove('hidden');
      jsDiv.classList.add('hidden');
      jsDiv.classList.remove('show');
    } else if (id === 'js') {
      jsDiv.classList.add('show');
      jsDiv.classList.remove('hidden');
      cDiv.classList.add('hidden');
      cDiv.classList.remove('show');
    }
    else if (id === 'c++') {
        cppDiv.classList.add('show');
        cppDiv.classList.remove('hidden');
        pyDiv.classList.add('hidden');
        pyDiv.classList.remove('show');
    }
    else if (id === 'py') {
        pyDiv.classList.add('show');
        pyDiv.classList.remove('hidden');
        cppDiv.classList.add('hidden');
        cppDiv.classList.remove('show');
      }
    

    document.getElementById('c-btn').classlist.toggle('active-btn',id==='c');
    document.getElementById('js-btn').classlist.toggle('active-btn',id==='js');
    document.getElementById('c++-btn').classlist.toggle('active-btn',id==='c++');
    document.getElementById('py-btn').classlist.toggle('active-btn',id==='py');
  }