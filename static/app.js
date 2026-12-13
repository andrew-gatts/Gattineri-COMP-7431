'use strict';
const guidePromise = fetch('campus-guide.json').then(response => {
  if (!response.ok) throw new Error('Guide unavailable');
  return response.json();
});
// Handle early network failures without an unhandled promise rejection.
guidePromise.catch(() => {});
document.getElementById('question-form').addEventListener('submit', async event => {
  event.preventDefault();
  const answer = document.getElementById('answer');
  const question = document.getElementById('question').value.toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ').replace(/\s+/g, ' ').trim();
  answer.hidden = false;
  try {
    const guide = await guidePromise;
    let best = null;
    let bestScore = 0;
    for (const entry of guide.entries) {
      const score = entry.keywords.reduce((sum, keyword) => sum + Number(question.includes(keyword)), 0);
      if (score > bestScore) { best = entry; bestScore = score; }
    }
    answer.textContent = best ? best.answer : guide.referral;
  } catch {
    answer.textContent = "I can't support an answer to that from the approved guide. Please contact the IT Service Desk so a human can help.";
  }
});
document.getElementById('use-text').addEventListener('click', () => document.getElementById('question').focus());
document.getElementById('read-transcript').addEventListener('click', () => {
  const transcript = document.getElementById('transcript');
  transcript.open = true;
  transcript.querySelector('summary').focus();
});
// Public embeds are created in the browser, without autoplay permissions or parameters.
const frame = document.createElement('iframe');
frame.src = 'https://app.heygen.com/embeds/fac26f25fbdb4005b6e4113a8d83aeed';
frame.title = 'CampusConnect orientation video (AI-generated presenter)';
frame.allow = 'encrypted-media; fullscreen';
frame.allowFullscreen = true;
frame.loading = 'lazy';
document.getElementById('video').appendChild(frame);
const widget = document.createElement('script');
widget.src = 'https://unpkg.com/@elevenlabs/convai-widget-embed';
widget.async = true;
document.body.appendChild(widget);
