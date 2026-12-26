const YL = window.YL || {}; YL.modules = YL.modules || {};
YL.modules.settings = {
  render(c) {
    const s = YL.storage.getSettings();
    c.innerHTML = `
      <div class="page-header"><h1>Settings</h1></div>
      <div class="settings-grid">
        <section class="panel"><div class="panel-header"><h2>Theme</h2></div><div class="panel-body">
          <select class="input" id="theme"><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select>
        </div></section>
        <section class="panel"><div class="panel-header"><h2>Sample Data</h2></div><div class="panel-body">
          <button class="btn btn-primary" id="sample">Load Sample</button>
        </div></section>
        <section class="panel"><div class="panel-header"><h2>Backup</h2></div><div class="panel-body">
          <div class="btn-row"><button class="btn btn-primary" id="export">Export JSON</button>
            <label class="btn btn-ghost">Import<input type="file" id="import" accept=".json" hidden></label></div>
        </div></section>
        <section class="panel"><div class="panel-header"><h2>Reset</h2></div><div class="panel-body">
          <button class="btn btn-danger" id="clear">Clear All Data</button>
        </div></section>
      </div>`;
    c.querySelector('#theme').value = s.theme || 'system';
    c.querySelector('#theme').onchange = e => { YL.app.setTheme(e.target.value); YL.utils.toast('Theme updated', 'success'); };
    c.querySelector('#sample').onclick = () => YL.app.loadSample();
    c.querySelector('#export').onclick = () => { YL.utils.downloadJSON(YL.storage.exportAll(), 'stampforge-backup.json'); YL.utils.toast('Exported', 'success'); };
    c.querySelector('#import').onchange = async e => {
      try { const d = JSON.parse(await e.target.files[0].text()); if (confirm('Overwrite?')) { YL.storage.importAll(d); YL.utils.toast('Imported', 'success'); YL.router.navigate('dashboard'); } } catch { YL.utils.toast('Invalid file', 'error'); }
      e.target.value = '';
    };
    c.querySelector('#clear').onclick = () => { if (confirm('Delete all data?')) { YL.storage.clearAll(); YL.utils.toast('Cleared', 'info'); this.render(c); } };
  }
};
window.YL = YL;
