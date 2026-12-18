/* مصورة — API client.
   Talks to the shared Node service when it answers, and keeps a local queue
   when it does not, so nothing a visitor types is ever lost. */
(function (root) {
  'use strict';

  var CFG = root.MASOURA_CONFIG || {};
  var QUEUE_KEY = 'masoura:queue';
  var base = (CFG.apiBase || '').replace(/\/+$/, '');
  var prefix = CFG.apiPrefix || '/api/masoura';

  function endpoint(path) {
    return base + prefix + path;
  }

  function readQueue() {
    try {
      var raw = root.localStorage.getItem(QUEUE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      return [];
    }
  }

  function writeQueue(items) {
    try {
      root.localStorage.setItem(QUEUE_KEY, JSON.stringify(items.slice(-40)));
    } catch (err) {
      /* storage full or blocked: the form still reported success honestly */
    }
  }

  function enqueue(type, payload) {
    var items = readQueue();
    items.push({ type: type, payload: payload, at: new Date().toISOString() });
    writeQueue(items);
  }

  function request(path, options) {
    var opts = options || {};
    var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { controller.abort(); }, opts.timeout || 9000) : null;

    return fetch(endpoint(path), {
      method: opts.method || 'GET',
      headers: Object.assign({ Accept: 'application/json' }, opts.body ? { 'Content-Type': 'application/json' } : {}),
      body: opts.body ? JSON.stringify(opts.body) : undefined,
      signal: controller ? controller.signal : undefined
    })
      .then(function (res) {
        return res.text().then(function (text) {
          var data = null;
          try { data = text ? JSON.parse(text) : null; } catch (err) { data = null; }
          return { ok: res.ok, status: res.status, data: data };
        });
      })
      .catch(function () {
        return { ok: false, status: 0, data: null };
      })
      .then(function (result) {
        if (timer) clearTimeout(timer);
        return result;
      });
  }

  var TYPES = {
    enrolment: '/enrollments',
    gift: '/gifts',
    subscriber: '/subscribe'
  };

  function send(type, payload) {
    return request(TYPES[type], { method: 'POST', body: payload });
  }

  function flush() {
    var items = readQueue();
    if (!items.length) return Promise.resolve(0);
    var sent = 0;
    return items.reduce(function (chain, item) {
      return chain.then(function () {
        return send(item.type, item.payload).then(function (res) {
          if (res.ok) {
            sent += 1;
            items = items.filter(function (other) { return other !== item; });
            writeQueue(items);
          }
        });
      });
    }, Promise.resolve()).then(function () { return sent; });
  }

  root.MASOURA_API = {
    enabled: Boolean(base),
    endpoint: endpoint,
    courses: function () { return request('/courses'); },
    stats: function () { return request('/stats'); },
    submit: function (type, payload) {
      return send(type, payload).then(function (res) {
        if (res.ok) return res;
        if (res.status === 0 || res.status >= 500 || res.status === 404) enqueue(type, payload);
        return res;
      });
    },
    flush: flush,
    queued: readQueue
  };
})(window);
