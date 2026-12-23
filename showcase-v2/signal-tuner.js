/* Stay Tuned v0.3 + Continuous Listening v0.1 — data-driven channels, Descript-hosted audio. */
(() => {
  'use strict';
  const root = document.getElementById('stay-tuned');
  if (!root) return;
  // Add each newly approved episode here. No duplicates of audio files or transcripts.
  const channels = [
    {position:0, code:'01', label:'Human Judgment', title:'Building AI to Strengthen Human Judgment',
     note:'How AI can strengthen human judgment while preserving human agency.', duration:'17:04',
     embed:'https://share.descript.com/embed/ymELI444JWB', share:'https://share.descript.com/view/ymELI444JWB'},
    {position:20, code:'02', label:'Decision Integrity', title:'Decision Integrity When Evidence Changes',
     note:'When new evidence challenges an earlier decision, how should we respond?', duration:'11:36',
     embed:'https://share.descript.com/embed/y8jR8FlWx79', share:'https://share.descript.com/view/y8jR8FlWx79'},
    {position:40, code:'03', label:'Undecided Users', title:'Why AI Must Respect Undecided Users',
     note:'The choice to wait — and why trustworthy AI should respect it.', duration:'25:03',
     embed:'https://share.descript.com/embed/bh4rw9XWpwD', share:'https://share.descript.com/view/bh4rw9XWpwD'},
    {position:60, code:'04', label:'Evidence Ledgers', title:'Why AI Agents Need Evidence Ledgers',
     note:'Evidence, accountability, and the conditions for trusting AI agents.', duration:'23:30',
     embed:'https://share.descript.com/embed/QdcPZ1jsEZV', share:'https://share.descript.com/view/QdcPZ1jsEZV'},
    {position:80, code:'05', label:'Agent Roles', title:'Why AI Needs Roles, Not RAM',
     note:'Why AI agents need separated responsibilities, independent checks, and human authority.', duration:'25:43',
     embed:'https://share.descript.com/embed/v12NJ2d0Wqs', share:'https://share.descript.com/view/v12NJ2d0Wqs'},
    {position:100, code:'06', label:'Agent Trust', title:'Fixing AI Bottlenecks with Agent Trust Architecture',
     note:'Truth, Trust, Practice, and knowing when a system should hold.', duration:'45:20',
     embed:'https://share.descript.com/embed/AhV3svZ7pmH', share:'https://share.descript.com/view/AhV3svZ7pmH'},
    {position:120, code:'07', label:'LLM Continuity', title:'Designing LLM Continuity',
     note:'An exploration of preserving context, understanding, and continuity across AI conversations and working sessions.', duration:'1:03:40',
     embed:'https://share.descript.com/embed/7Q6M0Dm6vni', share:'https://share.descript.com/view/7Q6M0Dm6vni'},
    {position:140, code:'08', label:'Building in the Dark', title:'Building Products in the Dark',
     note:'A reflection on building capability behind the scenes, professional identity, and the transition from preparation to public execution.', duration:'21:55',
     embed:'https://share.descript.com/embed/YaDMOpAiPIa', share:'https://share.descript.com/view/YaDMOpAiPIa'}
  ];
  const el = id => document.getElementById(id);
  const dial = el('tuner-dial'), listen = el('tuner-listen'), player = el('tuner-player');
  const frame = el('tuner-frame'), close = el('tuner-close'), name = el('tuner-player-name');
  const direct = el('tuner-direct'), duration = el('tuner-duration'), sound = el('tuner-sound');
  const stations = el('tuner-stations');
  dial.max = String(channels[channels.length - 1].position);
  stations.style.setProperty('--station-count', String(channels.length));
  for (let i = 0; i <= (channels.length - 1) * 8; i++) el('tuner-ticks').append(document.createElement('span'));
  channels.forEach((channel,index) => {
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'tuner-station';
    button.setAttribute('aria-pressed', String(index === 0));
    button.setAttribute('aria-label', 'Channel ' + channel.code + ': ' + channel.title);
    const code = document.createElement('span');
    code.className = 'tuner-station-code'; code.textContent = 'CH ' + channel.code;
    const label = document.createElement('span'); label.className = 'tuner-station-label';
    channel.label.split(' ').forEach(word => {
      const line = document.createElement('span'); line.textContent = word; label.append(line);
    });
    button.append(code,label);
    button.addEventListener('click', () => { dial.value = channel.position; render(channel.position); stopNoise(); });
    stations.append(button);
  });
  const stationButtons = [...stations.querySelectorAll('button')];
  let selected = 0, soundEnabled = true, context = null, source = null, gain = null;
  const helper = el('tuner-helper');
  const defaultHelper = helper.textContent;
  const protectedLinks = new Map();

  // Descript is cross-origin: player-open is observable, internal Play/Pause is not.
  // While its iframe is open, preserve the current listening page during navigation.
  function protectLink(link) {
    if (protectedLinks.has(link) || link.hasAttribute('download')) return;
    const originalTarget = link.getAttribute('target');
    if (originalTarget && originalTarget !== '_self') return;
    const rawHref = link.getAttribute('href');
    if (!rawHref) return;
    let destination;
    try { destination = new URL(rawHref, document.baseURI); } catch (_) { return; }
    if (!['http:', 'https:'].includes(destination.protocol)) return;
    const here = new URL(window.location.href);
    if (destination.origin === here.origin && destination.pathname === here.pathname &&
        destination.search === here.search && destination.hash) return; // in-page jump
    protectedLinks.set(link, { target: originalTarget, rel: link.getAttribute('rel') });
    link.setAttribute('target', '_blank');
    const rel = new Set((link.getAttribute('rel') || '').split(/\s+/).filter(Boolean));
    rel.add('noopener');
    rel.add('noreferrer');
    link.setAttribute('rel', [...rel].join(' '));
  }
  function setListeningMode(active) {
    if (active) document.querySelectorAll('a[href]').forEach(protectLink);
    else {
      protectedLinks.forEach((original, link) => {
        if (original.target === null) link.removeAttribute('target');
        else link.setAttribute('target', original.target);
        if (original.rel === null) link.removeAttribute('rel');
        else link.setAttribute('rel', original.rel);
      });
      protectedLinks.clear();
    }
    helper.textContent = active
      ? 'Listening mode: page links open in a new tab so this player stays here.'
      : defaultHelper;
    el('tuner-status-text').textContent = active ? 'Listening mode' : (selected >= 0 ? 'Signal found' : 'Searching');
  }
  // Includes dynamically inserted links and keyboard-activated anchors.
  document.addEventListener('click', event => {
    if (player.hidden) return;
    const link = event.target.closest ? event.target.closest('a[href]') : null;
    if (link) protectLink(link);
  }, true);
  function stopNoise() {
    if (source) { try { source.stop(); } catch (_) {} source.disconnect(); source = null; }
    if (gain) { gain.disconnect(); gain = null; }
  }
  function startNoise() {
    if (!soundEnabled || source) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      context = context || new AC();
      if (context.state === 'suspended') context.resume().catch(() => {});
      const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * .35), context.sampleRate);
      const samples = buffer.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = (Math.random() * 2 - 1) * .55;
      source = context.createBufferSource(); source.buffer = buffer; source.loop = true;
      const filter = context.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 3900;
      gain = context.createGain(); gain.gain.value = .018;
      source.connect(filter).connect(gain).connect(context.destination); source.start();
    } catch (_) { stopNoise(); }
  }
  function closePlayer(restoreFocus = true) {
    if (player.hidden) return;
    frame.removeAttribute('src'); // unload the existing iframe: stops playback
    player.hidden = true;
    setListeningMode(false);
    listen.hidden = false;
    listen.setAttribute('aria-expanded','false');
    if (restoreFocus) listen.focus();
  }
  function render(value) {
    const val = Number(value);
    const next = channels.findIndex(channel => Math.abs(channel.position - val) <= 7);
    if (next !== selected && !player.hidden) closePlayer(false);
    selected = next;
    const tuned = next >= 0;
    const channel = tuned ? channels[next] : null;
    el('tuner-light').classList.toggle('searching', !tuned);
    el('tuner-status-text').textContent = tuned ? 'Signal found' : 'Searching';
    el('tuner-caption').textContent = tuned ? 'Now tuned' : 'Between signals';
    el('tuner-number').textContent = tuned ? 'CH ' + channel.code : '···';
    el('tuner-title').textContent = tuned ? channel.title : 'Between channels — static';
    el('tuner-note').textContent = tuned ? channel.note : 'Keep turning the dial until you find a signal.';
    listen.disabled = !tuned;
    if (tuned) stopNoise();
    else startNoise();
    stationButtons.forEach((button,i) => button.setAttribute('aria-pressed', String(tuned && i === next)));
  }
  dial.addEventListener('input', () => render(dial.value));
  for (const type of ['change','pointerup','keyup','blur']) dial.addEventListener(type, stopNoise);
  sound.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    sound.setAttribute('aria-pressed', String(soundEnabled));
    sound.textContent = soundEnabled ? '◖)) Static FX on' : '◖× Static FX off';
    if (!soundEnabled) stopNoise();
  });
  listen.addEventListener('click', () => {
    if (selected < 0 || !player.hidden) return;
    stopNoise();
    const channel = channels[selected];
    name.textContent = channel.title; name.title = channel.title;
    direct.href = channel.share; duration.textContent = channel.duration;
    frame.title = channel.title + ' — Descript audio player';
    listen.hidden = true; listen.setAttribute('aria-expanded','true');
    player.hidden = false;
    setListeningMode(true);
    frame.src = channel.embed; // load only on an explicit user click
    close.focus();
  });
  close.addEventListener('click', () => closePlayer());
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !player.hidden) closePlayer();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopNoise(); });
  window.addEventListener('pagehide', () => { stopNoise(); closePlayer(false); });
  render(0); // initial selection without autoplay
})();
