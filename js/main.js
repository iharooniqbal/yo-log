document.addEventListener('DOMContentLoaded', () => {
  YL.router.register('dashboard', el => YL.modules.dashboard.render(el));
  YL.router.register('items', el => YL.modules.items.render(el));
  YL.router.register('logs', el => YL.modules.logs.render(el));
  YL.router.register('settings', el => YL.modules.settings.render(el));
  YL.app.init();
});
