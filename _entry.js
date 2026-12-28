import w from './_worker.js';

export default {
  async fetch(request, env, ctx) {
    try {
      return await w.fetch(request, env, ctx);
    } catch (e) {
      return new Response('DBG_ERR: ' + (e && e.message) + '\n' + (e && e.stack), { status: 500, headers: { 'content-type': 'text/plain;charset=utf-8' } });
    }
  }
};
