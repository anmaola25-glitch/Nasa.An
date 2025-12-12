// Admin page behaviors: list, update, delete transactions (client-side)
document.addEventListener('DOMContentLoaded', () => {
  // require auth
  if (!window.NASAAuth || !window.NASAAuth.isAuthenticated()) {
    window.location.href = 'login.html';
    return;
  }

  const txListWrap = document.getElementById('txList');
  const txCount = document.getElementById('txCount');
  const refreshBtn = document.getElementById('refreshBtn');
  const clearAllBtn = document.getElementById('clearAllBtn');

  function load() {
    const list = window.NASATransactions?.loadTx() || [];
    render(list);
  }

  function render(list) {
    txCount.textContent = `${list.length} transaksi`;
    if (!txListWrap) return;
    if (list.length === 0) {
      txListWrap.innerHTML = `<p class="small-muted">Belum ada transaksi.</p>`;
      return;
    }

    // render as cards
    const html = list.map(tx => {
      return `
        <div style="border:1px solid rgba(15,157,88,0.04);padding:1rem;border-radius:10px;margin-bottom:.8rem">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:1rem">
            <div>
              <strong>${tx.name}</strong> <span class="small-muted">(${tx.contactInfo})</span>
              <div class="small-muted" style="margin-top:.25rem">#${tx.id} • ${new Date(tx.createdAt).toLocaleString()}</div>
            </div>
            <div style="text-align:right">
              <div style="margin-bottom:.5rem"><strong class="small-muted">${tx.product || '—'}</strong></div>
              <div style="margin-bottom:.5rem"><em class="small-muted">Status:</em> <strong>${tx.status}</strong></div>
              <div class="tx-actions">
                <button class="btn btn-outline btn-mark" data-id="${tx.id}" data-status="processing">Processing</button>
                <button class="btn btn-outline btn-mark" data-id="${tx.id}" data-status="shipped">Shipped</button>
                <button class="btn btn-outline btn-delete" data-id="${tx.id}">Hapus</button>
              </div>
            </div>
          </div>
          <div style="margin-top:.6rem">${tx.message ? `<div>${tx.message}</div>` : ''}</div>
        </div>
      `;
    }).join('');
    txListWrap.innerHTML = html;

    // attach events
    document.querySelectorAll('.btn-mark').forEach(b => {
      b.addEventListener('click', (e) => {
        const id = b.getAttribute('data-id');
        const status = b.getAttribute('data-status');
        updateStatus(id, status);
      });
    });
    document.querySelectorAll('.btn-delete').forEach(b => {
      b.addEventListener('click', (e) => {
        const id = b.getAttribute('data-id');
        if (confirm('Hapus transaksi ini?')) deleteTx(id);
      });
    });
  }

  function updateStatus(id, status) {
    const list = window.NASATransactions.loadTx();
    const idx = list.findIndex(t => t.id === id);
    if (idx >= 0) {
      list[idx].status = status;
      window.NASATransactions.saveTx(list);
      load();
    }
  }

  function deleteTx(id) {
    let list = window.NASATransactions.loadTx();
    list = list.filter(t => t.id !== id);
    window.NASATransactions.saveTx(list);
    load();
  }

  refreshBtn?.addEventListener('click', load);
  clearAllBtn?.addEventListener('click', () => {
    if (!confirm('Hapus semua transaksi? Tindakan ini tidak dapat dibatalkan.')) return;
    window.NASATransactions.saveTx([]);
    load();
  });

  // initial load
  load();
});