const books = [
  {
    id: 'jquery',
    title: 'Introduction to jQuery',
    sub: 'History, selectors, events and DOM manipulation with jQuery.',
    cat: 'JavaScript',
    emoji: '🔌',
    bg: '#2c4251',
    pages: '23 slides',
    tc: 'tw',
    b64: 'JVBERi0xLjQKJQ=='
  },
  {
    id: 'mysql',
    title: 'Introduction to MySQL',
    sub: 'Core SQL syntax, relational design, queries and database concepts.',
    cat: 'Database',
    emoji: '🗄️',
    bg: '#ba1200',
    pages: 'PDF guide',
    tc: 'td',
    b64: 'JVBERi0xLjUKJQ=='
  },
  {
    id: 'js',
    title: 'Introduction to JavaScript',
    sub: 'Variables, functions, events, the DOM, and built-in JS objects.',
    cat: 'JavaScript',
    emoji: '⚡',
    bg: '#d4c2fc',
    pages: '34 slides',
    tc: 'tw',
    b64: 'JVBERi0xLjQKJQ=='
  },
  {
    id: 'wap',
    title: 'Overview of Wireless Application Protocol (WAP)',
    sub: 'Introduction to WAP, its architecture, and Problems of internet Wireless WAP Specifications and Architecture',
    cat: 'Web Application Protocols',
    pages: '15',
    bg: '#558564',
    tc: 'tc1',
    emoji: '📱',
    b64: 'JVBERi0xLjQKJQ=='
  },
  {
    id: 'Internet,PHP,MVC Framework',
    title: 'History of the Internet,PHP,MVC Framework',
    sub: 'From ARPANET to the World Wide Web,PHP basics, and MVC architecture',
    cat: 'Internet & PHP',
    pages: '71',
    bg: '#14248a',
    tc: 'tc2',
    emoji: '🧠',
    b64: 'JVBERi0xLjcKCjQ=='
  },
  {
    id: "Building Modern Web Application using Angular",
    title: "Building Modern Web Application using Angular",
    sub: "Introduction to Angular, its architecture, and building a simple web application",
    cat: "Web Application Protocols",
    pages: "20",
    bg: "#0b5858",
    tc: "tc3",
    emoji: "⚛️",
    b64: "JVBERi0xLjQKJQ=="
  },
  {
    id: "Web Aplication Development",
    title: "Web Aplication Development",
    sub: "Overview of web application development, including front-end and back-end technologies",
    cat: "Web Application Protocols",
    pages: "25",
    bg: "#470808",
    tc: "tc4",
    emoji: "🌐",
    b64: "JVBERi0xLjQKJQ=="
  },
  {
    id: "Web Development Training",
    title: "Web Development Training",
    sub: "Comprehensive training on web development, covering HTML, CSS, JavaScript, and popular frameworks",
    cat: "Web Application Protocols",
    pages: "30",
    bg: "#14248a",
    tc: "tc5",
    emoji: "💻",
    b64: "JVBERi0xLjQKJQ=="
  }
];

function dl(id) {
  const b = books.find(x => x.id === id);
  if (!b) return;

  const by = atob(b.b64);
  const a = new Uint8Array(by.length);
  for (let i = 0; i < by.length; i++) {
    a[i] = by.charCodeAt(i);
  }

  const url = URL.createObjectURL(new Blob([a], { type: 'application/pdf' }));
  const el = document.createElement('a');
  el.href = url;
  el.download = b.title + '.pdf';
  el.click();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
}

function go() {
  const q = document.getElementById('q').value.toLowerCase();
  const c = document.getElementById('cat').value;
  render(books.filter(b =>
    (!q || b.title.toLowerCase().includes(q) || b.sub.toLowerCase().includes(q)) &&
    (!c || b.cat === c)
  ));
}

function render(list) {
  document.getElementById('cnt').textContent = list.length + ' document' + (list.length !== 1 ? 's' : '');
  document.getElementById('grid').innerHTML = list.length
    ? list.map(b => `
      <div class="card">
        <div class="cover" style="background:${b.bg}">${b.emoji}</div>
        <div class="body">
          <div class="tags"><span class="tag tp">PDF</span><span class="tag ${b.tc}">${b.cat}</span></div>
          <div class="title">${b.title}</div>
          <div class="sub">${b.sub}</div>
          <div class="foot">
            <span class="pg">${b.pages}</span>
            <button class="btn" onclick="dl('${b.id}')">
              <svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Download
            </button>
          </div>
        </div>
      </div>`).join('')
    : '<div class="empty">No documents match your search.</div>';
}

render(books);
