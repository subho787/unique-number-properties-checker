function checkPerfect() {
    const num = Number(document.getElementById("perfectInput").value);
    const result = document.getElementById("result");
    
    const p = new Audio("yes.aac"); 
    const notP= new Audio("not.acc"); 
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
    for (let i = 1; i < num; i++) {
        if (num % i === 0)
             sum = sum+i;
    }

    if (sum == num) {
        result.textContent = `${num} is a Perfect number.`;
        document.getElementById("yes").play();
        result.style.background="linear-gradient(120deg, lightgreen , green, lightgreen)";
       

    } 
    else {
        result.textContent = `${num} is not a Perfect number.`;
        document.getElementById("not").play();
        result.style.background="linear-gradient(120deg, #ffcccc , red,#ffcccc)";
        

    }
}

/*document.getElementById('toggle-btn').addEventListener('click', function() {
    var div1 = document.getElementById('div1');
    var div2 = document.getElementById('div2');
    
    if (div2.classList.contains('hidden')) {
      div2.classList.remove('hidden');
      div2.style.transform = 'rotate(0deg)';
      div1.style.transform = 'rotate(0deg)';
      setTimeout(function() {
        div1.style.display = 'none';
      }, 500);
    } else {
      div1.style.display = 'block';
      div1.style.transform = 'rotate(0deg)';
      div2.style.transform = 'rotate(90deg)';
      setTimeout(function() {
        div2.classList.add('hidden');
      }, 500);
    }
  });*/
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
 /* function showDiv(id) {
    var cppDiv = document.getElementById('c++-div');
    var pyDiv = document.getElementById('py-div');
    
    if (id === 'c++') {
      cppDiv.classList.add('show');
      cppDiv.classList.remove('hidden');
      pyDiv.classList.add('hidden');
      pyDiv.classList.remove('show');
    } else if (id === 'py') {
      pyDiv.classList.add('show');
      pyDiv.classList.remove('hidden');
      cppDiv.classList.add('hidden');
      cppDiv.classList.remove('show');
    }

    document.getElementById('c++-btn').classlist.toggle('active-btn',id==='c++');
    document.getElementById('py-btn').classlist.toggle('active-btn',id==='py');
  }*/