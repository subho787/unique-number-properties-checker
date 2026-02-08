/*function checkautomorphic() {
    const num = document.getElementById("automorphicInput").value;
    let Square=num*num;
    const strSquare=Square.toString();
    let strNum=num.tostring();
    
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
    
   
    

        if (strSquare.endsWith(strNum)) {
            result.textContent = `${num} is a automorphic number.`;
            document.getElementById("yes").play();
            result.style.background="linear-gradient(120deg, lightgreen , green, lightgreen)";
        } 
        else {
            result.textContent = `${num} is not a automorphic number.`;
            document.getElementById("not").play();
            result.style.background="linear-gradient(120deg, #ffcccc , red ,#ffcccc)";
        }
}*/


function checkautomorphic() {
  const num = Number(document.getElementById("automorphicInput").value); // Convert to number
  const square = num * num;

  const strSquare = square.toString();
  const strNum = num.toString(); // ✅ Fix: capital "S"

  const result = document.getElementById("Result");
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

  if (strSquare.endsWith(strNum)) {
      result.textContent = `${num} is an Automorphic number.`;
      document.getElementById("yes").play();
      result.style.background = "linear-gradient(120deg, lightgreen , green, lightgreen)";
  } else {
      result.textContent = `${num} is not an Automorphic number.`;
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