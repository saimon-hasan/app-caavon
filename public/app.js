/* Browser code: save as public/app.js, not server/app.js. */
(() => {
  'use strict';
  const main = document.getElementById('main');
  if (!main) return;
  let products = [];
  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  };
  const productEditsKey = 'caavon-product-edits';
  const adminSessionKey = 'caavon-admin-session';
  const demoAdmin = { email: 'admin@caavon.com', password: 'caavon2026' };
  const savedFavorites = read('caavon-favorites', []);
  const favorites = new Set(Array.isArray(savedFavorites) ? savedFavorites : []);
  const savedBag = read('caavon-bag', []);
  let bag = Array.isArray(savedBag) ? savedBag.filter(item => item && typeof item.id === 'string' && Number.isInteger(item.quantity) && item.quantity > 0) : [];
  const money = value => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const imageUrl = value => {
    try {
      const url = new URL(value, location.href);
      return ['http:', 'https:'].includes(url.protocol) ? escape(url.href) : '';
    } catch { return ''; }
  };
  function persist() {
    try {
      localStorage.setItem('caavon-favorites', JSON.stringify([...favorites]));
      localStorage.setItem('caavon-bag', JSON.stringify(bag));
    } catch { /* Shopping still works when browser storage is unavailable. */ }
    updateCounts();
  }
  function updateCounts() {
    const favoriteCount = document.getElementById('fav-count');
    const bagCount = document.getElementById('bag-count');
    if (favoriteCount) favoriteCount.textContent = favorites.size;
    if (bagCount) bagCount.textContent = bag.reduce((sum, item) => sum + item.quantity, 0);
  }
  function announce(message) {
    const toast = document.getElementById('toast');
    if (toast) toast.textContent = message;
  }
  function card(product) {
    const id = escape(product.id);
    return `<article class="product-card">
      <a href="#product/${encodeURIComponent(product.id)}"><img src="${imageUrl(product.images[0])}" alt="${escape(product.name)}" loading="lazy" width="300" height="360" style="max-width:100%;object-fit:cover"></a>
      <h3><a href="#product/${encodeURIComponent(product.id)}">${escape(product.name)}</a></h3>
      <p>${money(product.price)} ${product.isSale && product.originalPrice > product.price ? `<del>${money(product.originalPrice)}</del>` : ''}</p>
      <button type="button" data-action="favorite" data-id="${id}" aria-pressed="${favorites.has(product.id)}">${favorites.has(product.id) ? '♥ Saved' : '♡ Save'}</button>
      <a href="#product/${encodeURIComponent(product.id)}">Choose options</a>
    </article>`;
  }
  function collection(title, items) {
    main.innerHTML = `<section><h1>${escape(title)}</h1><div class="product-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:24px">${items.length ? items.map(card).join('') : '<p>No products here yet.</p>'}</div></section>`;
  }
  function render() {
    const [route, query = ''] = (location.hash.slice(1) || 'home').split('?');
    if (route === 'main') return;
    if (route === 'home' || route.startsWith('shop/')) {
      const gender = route.split('/')[1] || 'all';
      const saleOnly = new URLSearchParams(query).get('sale') === 'true';
      const titles = { women: 'Women', men: 'Men', kids: 'Kids', all: 'Shop all' };
      collection(
        saleOnly ? 'Sale' : (titles[gender] || 'Shop all'),
        products.filter(p =>
          (gender === 'all' || p.gender === gender || (p.gender === 'unisex' && gender !== 'kids')) &&
          (!saleOnly || p.isSale))
      );
    } else if (route === 'favorites') {
      collection('Your favorites', products.filter(p => favorites.has(p.id)));
    } else if (route.startsWith('product/')) {
      let id;
      try { id = decodeURIComponent(route.slice(8)); } catch { id = ''; }
      const product = products.find(p => p.id === id);
      if (!product) { main.innerHTML = '<h1>Product not found</h1><a href="#shop/all">Back to shop</a>'; return; }
      main.innerHTML = `<section class="product-details">
        <a href="#shop/all">Back to shop</a><h1>${escape(product.name)}</h1>
        <img src="${imageUrl(product.images[0])}" alt="${escape(product.name)}" width="400" style="max-width:100%">
        <p>${escape(product.description)}</p><p>${money(product.price)}</p><p>${escape(product.material)}</p>
        <form id="add-to-bag" data-id="${escape(product.id)}">
          <label>Size <select name="size" required>${product.sizes.map(size => `<option value="${escape(size)}">${escape(size)}</option>`).join('')}</select></label>
          <label>Color <select name="color" required>${product.colors.map(color => `<option value="${escape(color.name)}">${escape(color.name)}</option>`).join('')}</select></label>
          <button type="submit">Add to bag</button>
        </form>
        <h2>Care</h2><ul>${product.care.map(line => `<li>${escape(line)}</li>`).join('')}</ul>
      </section>`;
    } else if (route === 'bag') {
      let total = 0;
      const rows = bag.map((item, index) => {
        const product = products.find(p => p.id === item.id);
        if (!product) return '';
        total += product.price * item.quantity;
        return `<li><h2>${escape(product.name)}</h2><p>${escape(item.size)} / ${escape(item.color)} · Quantity: ${item.quantity} · ${money(product.price * item.quantity)}</p><button type="button" data-action="remove" data-index="${index}">Remove</button></li>`;
      }).join('');
      main.innerHTML = `<section><h1>Your bag</h1>${rows ? `<ul>${rows}</ul><p><strong>Subtotal: ${money(total)}</strong></p><p>Checkout is not available yet.</p>` : '<p>Your bag is empty.</p>'}<a href="#shop/all">Continue shopping</a></section>`;
    } else if (route === 'account') {
      main.innerHTML = `<section class="auth-section">
        <div class="auth-container">
          <div class="auth-content">
            <p class="eyebrow">Welcome back</p>
            <h1>Sign in</h1>
            <p>Sign in to access your CAAVON account.</p>
            <p class="form-hint">Demo admin credentials: <strong>admin@caavon.com</strong> / <strong>caavon2026</strong></p>
            <form id="login-form">
              <div class="form-group">
                <label for="login-email">Email address</label>
                <input id="login-email" name="email" type="email" autocomplete="email" required>
              </div>
              <div class="form-group">
                <label for="login-password">Password</label>
                <input id="login-password" name="password" type="password" autocomplete="current-password" required>
              </div>
              <button class="btn-primary" type="submit">Sign in</button>
              <button class="btn-secondary" type="button" onclick="location.hash='#account/create'">Create account</button>
              <p id="login-message" class="form-hint" role="status" aria-live="polite"></p>
            </form>
            <a href="#shop/all">Continue shopping</a>
          </div>
        </div>
      </section>`;
    } else if (route === 'account/create') {
      main.innerHTML = `<section class="auth-section">
        <div class="auth-container auth-container-wide">
          <div class="auth-content">
            <p class="eyebrow">Join CAAVON</p>
            <h1>Create account</h1>
            <p>Create an account for a more personal shopping experience.</p>
            <form id="create-account-form">
              <div class="form-group">
                <label for="create-name">Full name</label>
                <input id="create-name" name="name" type="text" autocomplete="name" required>
              </div>
              <div class="form-group">
                <label for="create-email">Email address</label>
                <input id="create-email" name="email" type="email" autocomplete="email" required>
              </div>
              <div class="form-group">
                <label for="create-password">Password</label>
                <input id="create-password" name="password" type="password" autocomplete="new-password" minlength="8" required>
              </div>
              <div class="form-group">
                <label for="create-password-confirm">Confirm password</label>
                <input id="create-password-confirm" name="confirmPassword" type="password" autocomplete="new-password" minlength="8" required>
              </div>
              <button class="btn-primary" type="submit">Create account</button>
              <p id="create-account-message" class="form-hint" role="status" aria-live="polite"></p>
            </form>
            <a href="#account">Already have an account? Sign in</a>
          </div>
        </div>
      </section>`;
    } else {
      main.innerHTML = '<h1>Page not found</h1><a href="#shop/all">Back to shop</a>';
    }
  }
  main.addEventListener('click', event => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    if (button.dataset.action === 'favorite') {
      const id = button.dataset.id;
      if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
    } else if (button.dataset.action === 'remove') {
      bag.splice(Number(button.dataset.index), 1);
    }
    persist();
    render();
  });
  main.addEventListener('submit', event => {
    const form = event.target;
    if (form.id === 'create-account-form') {
      event.preventDefault();
      const values = new FormData(form);
      const password = values.get('password');
      const confirmation = values.get('confirmPassword');
      const message = document.getElementById('create-account-message');
      if (password !== confirmation) {
        if (message) message.textContent = 'Passwords do not match.';
        document.getElementById('create-password-confirm').focus();
        return;
      }
      if (message) message.textContent = 'Account creation is not available yet. No information was sent or saved.';
      return;
    }
    // Sign-in is a demo: stop the browser from submitting (and putting the password in the URL).
    if (form.id === 'login-form') {
      event.preventDefault();
      const values = new FormData(form);
      const message = document.getElementById('login-message');
      const email = String(values.get('email') || '').trim().toLowerCase();
      const password = String(values.get('password') || '');
      if (email !== demoAdmin.email || password !== demoAdmin.password) {
        if (message) message.textContent = 'Email or password is incorrect.';
        return;
      }
      try {
        localStorage.setItem(adminSessionKey, 'true');
        location.hash = '#home';
      } catch {
        if (message) message.textContent = 'Could not start the demo admin session. Enable browser storage and try again.';
      }
      return;
    }
    if (form.id !== 'add-to-bag') return;
    event.preventDefault();
    const values = new FormData(form);
    const item = { id: form.dataset.id, size: values.get('size'), color: values.get('color'), quantity: 1 };
    const existing = bag.find(row => row.id === item.id && row.size === item.size && row.color === item.color);
    if (existing) existing.quantity += 1; else bag.push(item);
    persist();
    announce('Added to your bag.');
  });
  // Prefer the MongoDB-backed API. Fall back to the static file when there is
  // no server (GitHub Pages) or the server runs without a database.
  async function loadCatalog() {
    try {
      const response = await fetch('api/products');
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data) && data.length) {
          console.info(`Loaded ${data.length} products from the API (MongoDB).`);
          // Keep newly added Kids demo items visible even if MongoDB has not been reseeded.
          try {
            const fallback = await fetch('products.json');
            if (fallback.ok) {
              const local = await fallback.json();
              const ids = new Set(data.map(product => product.id));
              if (Array.isArray(local)) return [...data, ...local.filter(product => product.gender === 'kids' && !ids.has(product.id))];
            }
          } catch { /* Preserve the API catalog if the static file is unavailable. */ }
          return data;
        }
      }
    } catch { /* No API available: use the static catalog. */ }
    const response = await fetch('products.json');
    if (!response.ok) throw new Error(`products.json returned HTTP ${response.status}`);
    const data = await response.json();
    console.info(`Loaded ${Array.isArray(data) ? data.length : 0} products from products.json.`);
    return data;
  }
  async function init() {
    main.innerHTML = '<p role="status">Loading products…</p>';
    try {
      const data = await loadCatalog();
      if (!Array.isArray(data)) throw new Error('The product catalog must be an array of products.');
      const ids = new Set();
      for (const product of data) {
        if (!product || typeof product.id !== 'string' || ids.has(product.id) || typeof product.name !== 'string' || typeof product.price !== 'number' || !Number.isFinite(product.price) || product.price < 0 || !Array.isArray(product.images) || !product.images.length || !Array.isArray(product.sizes) || !Array.isArray(product.colors) || !Array.isArray(product.care)) {
          throw new Error('A product has missing or invalid fields.');
        }
        ids.add(product.id);
      }
      products = data;
      const edits = read(productEditsKey, {});
      if (edits && typeof edits === 'object' && !Array.isArray(edits)) {
        for (const product of products) {
          const edit = edits[product.id];
          if (!edit || typeof edit !== 'object') continue;
          if (typeof edit.name === 'string') product.name = edit.name;
          if (Number.isFinite(edit.price) && edit.price >= 0) product.price = edit.price;
          if (typeof edit.description === 'string') product.description = edit.description;
        }
      }
      bag = bag.filter(item => ids.has(item.id));
      for (const id of favorites) if (!ids.has(id)) favorites.delete(id);
      persist();
      window.addEventListener('hashchange', render);
      if (location.hash === '#main') collection('Shop all', products); else render();
    } catch (error) {
      console.error('Product loading failed:', error);
      main.innerHTML = `<h1>Unable to load products</h1><p>${escape(error.message)}</p><p>Check that products.json is inside your public folder and open the site through your server.</p><button type="button" id="retry-products">Try again</button>`;
      document.getElementById('retry-products').addEventListener('click', init);
    }
  }
  window.addEventListener('caavon-products-updated', event => {
    const edits = event.detail;
    if (!edits || typeof edits !== 'object' || Array.isArray(edits)) return;
    for (const product of products) {
      const edit = edits[product.id];
      if (!edit || typeof edit !== 'object') continue;
      if (typeof edit.name === 'string') product.name = edit.name;
      if (Number.isFinite(edit.price) && edit.price >= 0) product.price = edit.price;
      if (typeof edit.description === 'string') product.description = edit.description;
    }
    render();
  });
  updateCounts();
  init();
})();
