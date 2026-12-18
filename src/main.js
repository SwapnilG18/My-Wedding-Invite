const audio = document.querySelector('#weddingMusic');
const musicButton = document.querySelector('#musicToggle');
const openButton = document.querySelector('#openInvitation');
const invitation = document.querySelector('#invitation');
let isPlaying = false, fadeFrame = null;

function fadeTo(target, duration = 2600) {
  if (fadeFrame) cancelAnimationFrame(fadeFrame);
  const startVolume = audio.volume, started = performance.now();
  const tick = now => {
    const progress = Math.min((now - started) / duration, 1);
    audio.volume = startVolume + (target - startVolume) * progress;
    if (progress < 1) fadeFrame = requestAnimationFrame(tick);
    else fadeFrame = null;
  };
  fadeFrame = requestAnimationFrame(tick);
}
async function playMusic() {
  try {
    audio.volume = 0;
    await audio.play();
    isPlaying = true; musicButton.classList.add('playing');
    musicButton.innerHTML = '♫ <span>Now Playing</span>';
    fadeTo(.58, 3200);
  } catch (e) {
    console.warn('Could not start music. Add public/music/wedding-song.mp3', e);
    musicButton.title = 'Add your MP3 at public/music/wedding-song.mp3';
    musicButton.classList.add('missing-song');
  }
}
openButton.addEventListener('click', async () => {
  if (!invitation.classList.contains('visible')) {
    invitation.classList.add('visible');
    openButton.textContent = 'Invitation Opened ♡';
    document.querySelector('#welcomeNote').textContent = 'With love, we welcome you.';
    await playMusic(); // playback begins directly from the guest's tap
    setTimeout(() => invitation.scrollIntoView({behavior:'smooth'}), 450);
  }
});
musicButton.addEventListener('click', async () => {
  if (audio.paused) { await playMusic(); return; }
  if (fadeFrame) cancelAnimationFrame(fadeFrame);
  fadeTo(0, 800);
  setTimeout(() => { audio.pause(); audio.volume = .58; isPlaying = false; musicButton.classList.remove('playing'); musicButton.innerHTML = '♫ <span>Music</span>'; }, 820);
});

const target = new Date('2026-12-28T11:10:00+05:30').getTime();
function countdown() {
  let ms = Math.max(0, target - Date.now());
  const d = Math.floor(ms / 86400000); ms %= 86400000;
  const h = Math.floor(ms / 3600000); ms %= 3600000;
  const m = Math.floor(ms / 60000); ms %= 60000;
  const s = Math.floor(ms / 1000);
  document.querySelector('#days').textContent = String(d).padStart(3,'0');
  document.querySelector('#hours').textContent = String(h).padStart(2,'0');
  document.querySelector('#minutes').textContent = String(m).padStart(2,'0');
  document.querySelector('#seconds').textContent = String(s).padStart(2,'0');
}
countdown(); setInterval(countdown, 1000);

document.querySelector('#addCalendar').addEventListener('click', () => {
  const content = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Arpita and Swapnil//Wedding//EN','BEGIN:VEVENT','UID:arpita-swapnil-20261228@example.com','DTSTAMP:20261218T000000Z','DTSTART:20261228T054000Z','DTEND:20261228T090000Z','SUMMARY:Wedding of Arpita Raut and Swapnil Gotmare','LOCATION:Telai Celebrations, Amravati','END:VEVENT','END:VCALENDAR'].join('\\r\\n');
  const url = URL.createObjectURL(new Blob([content], {type:'text/calendar'}));
  const link = document.createElement('a'); link.href = url; link.download = 'Arpita-Swapnil-Wedding.ics'; link.click(); URL.revokeObjectURL(url);
});
document.querySelector('#replay').addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('shown'); observer.unobserve(entry.target); }
}), {threshold:.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const petals = document.querySelector('.petals');
for (let i=0;i<16;i++) {
  const p=document.createElement('span'); p.textContent=i%2?'✿':'❀'; p.style.left=((i*37)%100)+'%';
  p.style.animationDelay=((i%8)*1.6)+'s'; p.style.animationDuration=(14+(i%5)*2)+'s'; petals.appendChild(p);
}
