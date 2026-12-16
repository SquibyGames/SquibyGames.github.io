// Keep local website testing on the local status preview. Production uses the bot host.
if (['localhost', '127.0.0.1'].includes(window.location.hostname)) {
  document.querySelectorAll('[data-status-link]').forEach(link => {
    link.href = 'http://localhost:8001/status';
  });
}
