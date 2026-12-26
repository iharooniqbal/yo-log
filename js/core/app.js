const YL = window.YL || {};
YL.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    YL.router.init();
  },
  applyTheme() {
    let t = YL.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = YL.storage.getSettings(); s.theme = theme; YL.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    YL.storage.saveItems([
      { id: 'i1', name: 'Sample Item 1', category: 'demo', notes: 'Demo for YogaLog' },
      { id: 'i2', name: 'Sample Item 2', category: 'demo', notes: '' }
    ]);
    YL.storage.saveLogs([
      { id: 'l1', title: 'Sample log', date: new Date().toISOString().slice(0,10), notes: 'Sample entry' }
    ]);
    YL.utils.toast('Sample data loaded', 'success');
    YL.router.navigate('dashboard');
  }
};
window.YL = YL;
