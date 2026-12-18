/* مصورة — runtime configuration.
   apiBase points at the shared Node service; apiPrefix is this site's namespace
   on it. Set apiBase to '' to run the front end entirely on its local data. */
window.MASOURA_CONFIG = {
  apiBase: 'https://instinct-api.vercel.app',
  apiPrefix: '/api/masoura'
};
