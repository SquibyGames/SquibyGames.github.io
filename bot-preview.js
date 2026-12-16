(() => {
  const preview = document.querySelector('.community-preview');
  if (!preview) return;
  const original = preview.querySelector('.preview-messages');
  const caption = original.querySelector('.preview-caption');
  const header = preview.querySelector('.preview-header');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const examples = [
    { name: 'Levels & live streams', messages: null },
    { name: 'Genshin & Zenless Zone Zero', messages: [
      ['That build deserves to be seen.', 'Bring your public Genshin showcase into chat, with weapons, talents, and artifact stats.', '/genshin'],
      ['Your agents. All the details.', 'Share a ZZZ agent build with W-Engine, skills, and all six Drive Disc slots.', '/zzz agent:Ellen'],
    ] },
    { name: 'Welcome & celebrate', messages: [
      ['A new face in the server!', 'Give new members a warm welcome and help them find their community roles.', 'Welcome messages ♡'],
      ['A little birthday spotlight.', 'Celebrate a member’s special day with a birthday message made for your server.', 'Birthday celebrations ☆'],
    ] },
    { name: 'Roles & community ideas', messages: [
      ['Find your people.', 'Let members choose their game interests and alert roles with a simple button press.', 'Role menus ☷'],
      ['Good ideas belong here.', 'Give members a place to suggest improvements, and keep the ideas together in your dashboard.', 'Suggestions & support ≡'],
    ] },
  ];
  const deck = document.createElement('div');
  deck.className = 'preview-deck';
  deck.id = 'bot-example-cards';
  const cards = examples.map((example, index) => {
    const card = document.createElement('div');
    card.className = 'preview-card';
    card.setAttribute('role', 'group');
    card.setAttribute('aria-roledescription', 'slide');
    card.setAttribute('aria-label', `${index + 1} of ${examples.length}: ${example.name}`);
    const messages = document.createElement('div');
    messages.className = 'preview-messages';
    card.append(header.cloneNode(true), messages);
    if (!example.messages) {
      original.querySelectorAll('.message').forEach(message => messages.append(message));
    } else {
      example.messages.forEach(([title, description, tag], messageIndex) => {
        const message = document.createElement('div');
        message.className = 'message';
        // All copy is local, fixed example text. Use textContent for the message content.
        message.innerHTML = `<img class="avatar" src="assets/squiby-keycap-transparent.png" width="34" height="34" alt=""><div><p class="message-author">SquibyBot <span class="bot-label">BOT</span></p><div class="message-embed ${messageIndex ? 'mint' : 'purple'}"><strong></strong><p></p><span class="mini-tag"></span></div></div>`;
        message.querySelector('strong').textContent = title;
        message.querySelector('.message-embed p').textContent = description;
        message.querySelector('.mini-tag').textContent = tag;
        messages.append(message);
      });
    }
    messages.append(caption.cloneNode(true));
    deck.append(card);
    return card;
  });
  preview.replaceChildren(deck);
  preview.setAttribute('aria-roledescription', 'carousel');
  const controls = document.createElement('div');
  controls.className = 'example-controls';
  controls.innerHTML = '<button type="button" aria-label="Previous example">←</button><button type="button"></button><button type="button" aria-label="Next example">→</button>';
  const [previous, toggle, next] = controls.children;
  preview.append(controls);
  let current = 0;
  let paused = reducedMotion.matches;
  let timer;
  let animating = false;
  let animationTimer;
  function render() {
    toggle.textContent = paused ? 'Play examples' : 'Pause examples';
    deck.setAttribute('aria-live', paused ? 'polite' : 'off');
    cards.forEach((card, index) => {
      const offset = (index - current + cards.length) % cards.length;
      card.dataset.position = offset < 3 ? String(offset) : 'hidden';
      card.setAttribute('aria-hidden', String(offset !== 0));
      card.inert = offset !== 0;
    });
  }
  function schedule() {
    clearTimeout(timer);
    if (!paused && !document.hidden) timer = setTimeout(() => move(1), 5500);
  }
  function move(direction) {
    if (animating) { schedule(); return; }
    const outgoing = cards[current];
    current = (current + direction + cards.length) % cards.length;
    const incoming = cards[current];
    const middle = cards[(current + 1) % cards.length];
    const back = cards[(current + 2) % cards.length];
    if (!reducedMotion.matches) {
      animating = true;
      outgoing.classList.add('is-leaving');
      incoming.classList.add('is-entering');
      middle.classList.add('is-advancing');
      back.classList.add('is-appearing');
      clearTimeout(animationTimer);
      animationTimer = setTimeout(() => {
        outgoing.classList.remove('is-leaving');
        incoming.classList.remove('is-entering');
        middle.classList.remove('is-advancing');
        back.classList.remove('is-appearing');
        animating = false;
      }, 1000);
    }
    render();
    schedule();
  }
  previous.onclick = () => { paused = true; move(-1); render(); };
  next.onclick = () => { paused = true; move(1); render(); };
  toggle.onclick = () => { paused = !paused; render(); schedule(); };
  document.addEventListener('visibilitychange', schedule);
  reducedMotion.addEventListener('change', () => {
    paused = reducedMotion.matches;
    render(); schedule();
  });
  preview.classList.add('has-card-deck');
  render(); schedule();
})();
