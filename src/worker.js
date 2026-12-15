// Serves the static game in ./dist. Everything lives under /leap-pong/ so the
// same build works at pixelicious.com/leap-pong/ and on workers.dev.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/' ) {
      return Response.redirect(url.origin + '/leap-pong/', 302);
    }
    return env.ASSETS.fetch(request);
  },
};
