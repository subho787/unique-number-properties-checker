let loggedIn = false;

function goto(feature) {
  if (!loggedIn) {
    document.getElementById('homepage').classList.add('hidden');
    document.getElementById('login-page').classList.remove('hidden');
  }
}

document.querySelector('.login-form').addEventListener('submit', function(e) {
  e.preventDefault();
  document.getElementById('login-page').classList.add('hidden');
  document.getElementById('loading').classList.remove('hidden');
  startNeonAnimation();

  setTimeout(() => {
    document.getElementById('loading').classList.add('hidden');
    document.getElementById('welcome').classList.remove('hidden');
    loggedIn = true;
  }, 5000);
});

function enterMain() {
  document.getElementById('welcome').classList.add('hidden');
  document.getElementById('main-functions').classList.remove('hidden');
}

function goToFeature(name) {
  document.getElementById('main-functions').classList.add('hidden');
  document.getElementById('feature-page').classList.remove('hidden');
  document.getElementById('feature-title').textContent = name.charAt(0).toUpperCase() + name.slice(1) + " Checker";
  document.getElementById('feature-input').setAttribute("data-feature", name);
  document.getElementById('feature-result').textContent = '';
}

function checkFeature() {
  const input = document.getElementById('feature-input').value;
  const feature = document.getElementById('feature-input').getAttribute("data-feature");
  let result = '';
  const num = parseInt(input);

  if (feature === 'prime') {
    result = isPrime(num) ? "It's a Prime Number" : "Not a Prime Number";
  } else if (feature === 'palindrome') {
    result = input === input.split('').reverse().join('') ? "It's a Palindrome" : "Not a Palindrome";
  } else if (feature === 'perfect') {
    let sum = 0;
    for (let i = 1; i < num; i++) {
      if (num % i === 0) sum += i;
    }
    result = sum === num ? "It's a Perfect Number" : "Not a Perfect Number";
  }

  document.getElementById('feature-result').textContent = result;
}

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function backToHome() {
  document.getElementById('feature-page').classList.add('hidden');
  document.getElementById('main-functions').classList.remove('hidden');
}

function startNeonAnimation() {
  const canvas = document.getElementById("neonCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let t = 0;
  function animate() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "lime";
    ctx.beginPath();
    for (let i = 0; i < 20; i++) {
      let angle = t + i * 0.3;
      let x = canvas.width/2 + Math.cos(angle) * angle * 5;
      let y = canvas.height/2 + Math.sin(angle) * angle * 5;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    t += 0.05;
    if (!document.getElementById('loading').classList.contains('hidden')) {
      requestAnimationFrame(animate);
    }
  }
  animate();
}

function showDiv(id) {
  var cDiv = document.getElementById('1st-div');
  var jsDiv = document.getElementById('2nd-div');
 
  
  if (id === '1st') {
    cDiv.classList.add('show');
    cDiv.classList.remove('hidden');
    jsDiv.classList.add('hidden');
    jsDiv.classList.remove('show');
    
  } else if (id === '2nd') {
    jsDiv.classList.add('show');
    jsDiv.classList.remove('hidden');
    cDiv.classList.add('hidden');
    cDiv.classList.remove('show');  
  }



  document.getElementById('1st-btn').classlist.toggle('active-btn',id==='1st');
  document.getElementById('2nd-btn').classlist.toggle('active-btn',id==='2nd');
  
}