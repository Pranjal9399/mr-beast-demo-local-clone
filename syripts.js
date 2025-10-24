// syripts.js - uses YouTube embed iframes
const videos = [
  {
    id: '0e3GPea1Tyg',
    title: '$456,000 Squid Game In Real Life!',
    info: '882M views • 3 years ago'
  },
  {
    id: '48h57PspBec',
    title: '$1 vs $1,000,000,000 Yacht!',
    info: 'Recent • Popular'
  },
  {
    id: 'zajUgQLviwk',
    title: 'Last to Leave Their Circle Wins $500,000',
    info: '500M+ views'
  },
  {
    id: 'zxYjTTXc-J8',
    title: 'Last To Leave Circle Wins $50000 (demo alt)',
    info: 'Demo info'
  },
  {
    id: '2F0gwsOzj40',
    title: 'Last To Leave Circle Wins $10000 (older demo)',
    info: 'Demo info'
  }
];

const thumbsEl = document.getElementById('thumbs');
const player = document.getElementById('ytplayer');
const videoTitle = document.getElementById('videoTitle');
const videoStats = document.getElementById('videoStats');

function renderThumbs() {
  thumbsEl.innerHTML = '';
  videos.forEach(v => {
    const d = document.createElement('div');
    d.className = 'thumb';
    // use YouTube thumbnail URL pattern
    const thumbUrl = `https://img.youtube.com/vi/${v.id}/hqdefault.jpg`;
    d.innerHTML = `
      <img src="${thumbUrl}" alt="${v.title}" />
      <div class="info">
        <h4>${v.title}</h4>
        <p>${v.info}</p>
      </div>
    `;
    d.addEventListener('click', () => playVideo(v));
    thumbsEl.appendChild(d);
  });
}

function playVideo(v) {
  // set embed src with autoplay=1 and modestbranding
  const src = `https://www.youtube.com/embed/${v.id}?rel=0&autoplay=1&modestbranding=1`;
  player.src = src;
  videoTitle.textContent = v.title;
  videoStats.textContent = v.info;
  // scroll to top of player on small screens
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// search (simple local)
document.getElementById('searchBtn').addEventListener('click', () => {
  const q = document.getElementById('search').value.trim().toLowerCase();
  if (!q) {
    renderThumbs();
    return;
  }
  const filtered = videos.filter(v => v.title.toLowerCase().includes(q));
  if (filtered.length) {
    // temporarily show only filtered thumbs and auto-play first match
    thumbsEl.innerHTML = '';
    filtered.forEach(v => {
      const d = document.createElement('div');
      d.className = 'thumb';
      const thumbUrl = `https://img.youtube.com/vi/${v.id}/hqdefault.jpg`;
      d.innerHTML = `
        <img src="${thumbUrl}" alt="${v.title}" />
        <div class="info">
          <h4>${v.title}</h4>
          <p>${v.info}</p>
        </div>
      `;
      d.addEventListener('click', () => playVideo(v));
      thumbsEl.appendChild(d);
    });
    playVideo(filtered[0]);
  } else {
    thumbsEl.innerHTML = '<div class="small" style="padding:10px;color:var(--muted)">No results</div>';
  }
});

// open real channel button
document.getElementById('real-channel').addEventListener('click', () => {
  window.open('https://www.youtube.com/channel/UCX6OQ3DkcsbYNE6H8uQQuVA','_blank');
});

renderThumbs();
// autoplay first video on load (already in iframe src by default)
