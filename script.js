// ====== العداد ======
const startDate = new Date('2025-10-18T14:30:00');

function updateTimer() {
  const now = new Date();
  const diff = now - startDate;

  const days = Math.floor(diff / (1000*60*60*24));
  const hours = Math.floor((diff / (1000*60*60)) % 24);
  const minutes = Math.floor((diff / (1000*60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById('timer').innerText =
    `${days} Days • ${hours} Hours • ${minutes} Minutes • ${seconds} Seconds`;
}

setInterval(updateTimer, 1000);
updateTimer();

// ====== الشات ======
const messagesDiv = document.getElementById('messages');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');

sendBtn.addEventListener('click', () => {
  const text = messageInput.value.trim();
  if(text === '') return;
  
  const p = document.createElement('p');
  p.textContent = `💌 ${text}`;
  messagesDiv.appendChild(p);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
  
  messageInput.value = '';

  p.style.transition = 'transform 0.2s';
  p.style.transform = 'scale(1.1)';
  setTimeout(()=>{p.style.transform='scale(1)';}, 200);
});

// ====== المنشورات ======
const postBtn = document.getElementById('postBtn');
const postInput = document.getElementById('postInput');
const postArea = document.getElementById('postArea');

postBtn.addEventListener('click', () => {
  const text = postInput.value.trim();
  if(text === '') return;

  const div = document.createElement('div');
  div.textContent = `📌 ${text}`;
  div.style.padding = '5px';
  div.style.marginBottom = '5px';
  div.style.backgroundColor = 'rgba(0,255,0,0.2)';
  div.style.borderRadius = '5px';

  postArea.appendChild(div);
  postInput.value = '';
});

// ====== رسالة الاعتذار ======
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const celebration = document.getElementById('celebration');
const loveSong = document.getElementById('loveSong');

yesBtn.addEventListener('click', () => {
  celebration.classList.remove('hidden');

  // تشغيل الموسيقى
  if (loveSong) {
    loveSong.play().catch(err => console.log(err));
  }

  // قلوب
  for (let i = 0; i < 20; i++) {
    const heart = document.createElement('div');
    heart.textContent = "💖";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = "20px";
    heart.style.animation = "floatUp 3s linear forwards";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
  }

  // confetti
  for(let i=0;i<50;i++){
    const confetti = document.createElement('div');
    confetti.classList.add('confetti');
    confetti.style.left = Math.random()*100 + "vw";
    confetti.style.backgroundColor = `hsl(${Math.random()*360},100%,50%)`;
    document.body.appendChild(confetti);
    setTimeout(()=>confetti.remove(), 3000);
  }
});

// زر No يتحرك بعيد بطريقة مرعبة 😆
noBtn.addEventListener('mouseover', () => {
  noBtn.style.position = "absolute";
  // إحداثيات جديدة بعيدة على الشاشة
  const maxX = window.innerWidth - noBtn.offsetWidth;
  const maxY = window.innerHeight - noBtn.offsetHeight;

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";
});


