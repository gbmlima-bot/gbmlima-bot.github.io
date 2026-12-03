// Adaptador de presença para a publicação web. O transporte nativo do artefato e
// o servidor de sinalização local continuam disponíveis quando configurados.
(() => {
  const deployment = window.MIRA_MANIFEST?.relay;
  const publicSite = deployment && new URL(deployment.site);
  const onPublicSite = publicSite && location.origin === publicSite.origin && location.pathname.startsWith(publicSite.pathname);
  const endpoint = window.MIRA_RELAY_URL || (onPublicSite && deployment.url);
  if (!endpoint || window.MIRA_NET || window.claude?.use) return;

  const MAX_BUFFER = 128 * 1024;
  const FIRST_CONNECT_MS = 85000;
  const RESUME_MS = 6500;
  const error = code => Object.assign(new Error(code), { code });

  let wake = null;
  function warm() {
    if (!wake) {
      const url = new URL(endpoint);
      url.protocol = url.protocol === 'wss:' ? 'https:' : 'http:';
      url.pathname = '/health';
      // O HTTP também acorda serviços gratuitos que ainda não aceitam o upgrade.
      wake = fetch(url, { mode: 'no-cors', cache: 'no-store' }).catch(() => {}).finally(() => { wake = null; });
    }
  }

  function roomOf(code) {
    const peers = new Map();
    const listeners = new Set();
    const disconnected = new Set();
    let playerId, token, request, socket, ready, pending, stopped, opened, deadline, retry, timer, flushing, resolve, reject;
    const notify = () => {
      for (const fn of listeners) fn();
    };
    const replace = data => {
      peers.clear();
      for (const [id, presence] of Object.entries(data)) peers.set(id, presence);
    };
    const resetSocket = () => {
      clearTimeout(timer);
      socket = null;
      ready = false;
    };
    const fail = code => {
      stopped = true;
      clearTimeout(retry);
      clearTimeout(flushing);
      const ws = socket;
      resetSocket();
      ws?.close();
      if (!opened) reject?.(error(code));
      else for (const fn of disconnected) fn(code);
    };

    function sendPending() {
      clearTimeout(flushing);
      flushing = null;
      if (!ready || !pending) return;
      if (socket.bufferedAmount > MAX_BUFFER) {
        flushing = setTimeout(sendPending, 75);
        return;
      }
      socket.send(JSON.stringify({ t: 'p', p: pending }));
      pending = null;
    }

    function connect() {
      if (stopped) return;
      if (performance.now() >= deadline) { fail('unavailable'); return; }
      const ws = socket = new WebSocket(endpoint);
      timer = setTimeout(() => ws.close(), Math.min(8000, Math.max(200, deadline - performance.now())));
      ws.onopen = () => ws.send(JSON.stringify({ ...request, resume: token }));
      ws.onmessage = event => {
        if (socket !== ws || stopped) return;
        const msg = JSON.parse(event.data);
        switch (msg.t) {
          case 'error':
            fail(msg.code);
            break;
          case 'ready':
            clearTimeout(timer);
            ready = true;
            retry = null;
            token = msg.token;
            playerId = msg.id;
            replace(msg.m);
            opened = true;
            sendPending();
            resolve?.();
            notify();
            break;
          case 'snapshot':
            replace(msg.m);
            notify();
            break;
          case 'update':
            for (const id of msg.x) peers.delete(id);
            for (const [id, presence] of Object.entries(msg.m)) peers.set(id, presence);
            notify();
            break;
        }
      };
      ws.onclose = () => {
        if (socket !== ws || stopped) return;
        if (ready) deadline = performance.now() + RESUME_MS;
        resetSocket();
        retry = setTimeout(connect, opened ? 400 : 1400);
      };
    }

    return {
      transport: 'websocket',
      async presence(patch) {
        if (stopped) throw error('cancelled');
        if (!request) {
          request = { t: 'join', room: code, nm: patch.nm, create: patch.host === 1 };
          return new Promise((accept, refuse) => {
            resolve = accept;
            reject = refuse;
            deadline = performance.now() + FIRST_CONNECT_MS;
            warm();
            connect();
          });
        }
        pending = { ...pending, ...patch };
        sendPending();
      },
      peers() {
        return [...peers].map(([peer, presence]) => ({
          peer, presence, sameTab: peer === playerId, isMe: peer === playerId
        }));
      },
      onPeers(fn) { listeners.add(fn); return () => listeners.delete(fn); },
      onDisconnect(fn) { disconnected.add(fn); return () => disconnected.delete(fn); },
      connected() { return !!ready; },
      async leave() {
        stopped = true;
        clearTimeout(retry);
        clearTimeout(flushing);
        const ws = socket;
        resetSocket();
        if (ws?.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ t: 'leave' }));
        ws?.close(1000);
        peers.clear();
        listeners.clear();
        disconnected.clear();
        reject?.(error('cancelled'));
      },
    };
  }

  const lobby = { strictJoin: true, async join(code) { return roomOf(code); } };
  window.claude = { async use(cap) { return cap === 'room' ? lobby : null; } };
})();
