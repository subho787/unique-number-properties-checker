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

function checkHarshad() {
  const input = document.getElementById("harshadInput").value;
  const num = parseInt(input);
  const result = document.getElementById("Result");

  if (isNaN(num) || num <= 0) {
    result.textContent = "Please enter a valid positive number.";
    result.style.background = "orange";
    applyResultStyling(result);
    return;
  }

  // ➤ Calculate sum of digits
  const sumOfDigits = input.split('').reduce((sum, digit) => sum + Number(digit), 0);

  // ➤ Check Harshad condition
  if (num % sumOfDigits === 0) {
    result.textContent = `${num} is a Harshad number.`;
    result.style.background = "linear-gradient(120deg, lightgreen , green, lightgreen)";
    try { document.getElementById("yes").play(); } catch (e) {}
  } else {
    result.textContent = `${num} is not a Harshad number.`;
    result.style.background = "linear-gradient(120deg, #ffcccc , red ,#ffcccc)";
    try { document.getElementById("not").play(); } catch (e) {}
  }

  applyResultStyling(result);
}

// Helper styling function (same as before)
function applyResultStyling(result) {
  result.style.display = "flex";
  result.style.alignItems = "center";
  result.style.justifyContent = "center";
  result.style.alignContent = "center";
  result.style.width = "100%";
  result.style.borderRadius = "9px";
  result.style.height = "40px";
  result.style.fontSize = "20px";
  result.style.fontFamily = "Arial, sans-serif";
  result.style.fontWeight = "bold";
  result.style.fontStyle = "italic";
  result.style.color = "white";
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