(function () {
  'use strict';

  const TOKEN_KEY = 'authToken';
  const EMAIL_KEY = 'userEmail';
  const NAME_KEY = 'userName';
  const USER_KEY = 'edubridgeUser';

  let currentUser = null;
  let resolveReady;
  const readyPromise = new Promise(function (resolve) {
    resolveReady = resolve;
  });

  function escapeHtml(value) {
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getCurrentPageTarget() {
    const file = window.location.pathname.split('/').pop() || 'front.html';
    const search = window.location.search || '';
    return file + search;
  }

  function getLoginUrl() {
    const target = getCurrentPageTarget();
    if (!target || target.startsWith('login.html')) {
      return 'login.html';
    }
    return 'login.html?redirect=' + encodeURIComponent(target);
  }

  function clearAuthStorage() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(EMAIL_KEY);
    localStorage.removeItem(NAME_KEY);
    localStorage.removeItem(USER_KEY);
    currentUser = null;
  }

  function syncUserStorage(user) {
    if (!user) return;
    currentUser = user;
    localStorage.setItem(EMAIL_KEY, user.email || '');
    localStorage.setItem(NAME_KEY, user.name || '');
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  function injectStyles() {
    if (document.getElementById('edu-auth-styles')) return;
    const style = document.createElement('style');
    style.id = 'edu-auth-styles';
    style.textContent = `
      .edu-auth-zone {
        display: flex !important;
        align-items: center;
        gap: 12px;
        flex-shrink: 0;
      }
      .edu-profile-pill {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .edu-avatar {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        background: #2585e8;
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
        flex-shrink: 0;
      }
      .edu-user-details {
        display: flex;
        flex-direction: column;
        text-align: left;
        line-height: 1.25;
      }
      .edu-user-name {
        color: #ffffff;
        font-size: 14px;
        font-weight: 700;
        max-width: 180px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .edu-user-email {
        color: #ffd21c;
        font-size: 12px;
        font-weight: 600;
        max-width: 190px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .edu-login-btn, .edu-logout-btn {
        color: #ffffff;
        background: transparent;
        border: 1px solid rgba(255, 255, 255, 0.7);
        border-radius: 22px;
        padding: 9px 18px;
        font-size: 14px;
        font-weight: 700;
        text-decoration: none;
        cursor: pointer;
        transition: 0.2s ease;
        white-space: nowrap;
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .edu-login-btn:hover, .edu-logout-btn:hover {
        background: #ffffff;
        color: #061b3d;
      }
      @media (max-width: 1100px) {
        .edu-auth-zone {
          display: flex !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function renderAuthZone(user) {
    injectStyles();
    const zone = document.getElementById('auth-zone');
    if (zone) {
      zone.classList.add('edu-auth-zone');
      if (user) {
        zone.innerHTML = `
          <div class="edu-profile-pill">
            <div class="edu-avatar" aria-hidden="true">👤</div>
            <div class="edu-user-details">
              <strong class="edu-user-name">${escapeHtml(user.name)}</strong>
              <span class="edu-user-email">${escapeHtml(user.email)}</span>
            </div>
            <button type="button" class="edu-logout-btn" id="edu-logout-btn">↪ Logout</button>
          </div>
        `;
        const logoutBtn = document.getElementById('edu-logout-btn');
        if (logoutBtn) {
          logoutBtn.addEventListener('click', logout);
        }
      } else {
        zone.innerHTML = `
          <a href="${escapeHtml(getLoginUrl())}" class="edu-login-btn">🔑 Login</a>
        `;
      }
    }

    if (user) {
      const nameEl = document.getElementById('student-name');
      if (nameEl) nameEl.textContent = user.name;
      const emailEl = document.getElementById('user-email');
      if (emailEl) emailEl.textContent = user.email;
    }
  }

  function isProtectedPage() {
    return document.body && document.body.getAttribute('data-auth-required') === 'true';
  }

  async function verifySession() {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      clearAuthStorage();
      if (isProtectedPage()) {
        window.location.replace(getLoginUrl());
        resolveReady(null);
        return null;
      }
      renderAuthZone(null);
      window.dispatchEvent(new CustomEvent('edubridge:auth-ready', { detail: { user: null } }));
      resolveReady(null);
      return null;
    }

    try {
      const response = await fetch('/api/me', {
        headers: {
          Authorization: 'Bearer ' + token
        }
      });

      if (response.ok) {
        const data = await response.json();
        if (data && data.user) {
          syncUserStorage(data.user);
          renderAuthZone(data.user);
          window.dispatchEvent(new CustomEvent('edubridge:auth-ready', { detail: { user: data.user } }));
          resolveReady(data.user);
          return data.user;
        }
      }

      clearAuthStorage();
      if (isProtectedPage()) {
        window.location.replace(getLoginUrl());
        resolveReady(null);
        return null;
      }
      renderAuthZone(null);
      window.dispatchEvent(new CustomEvent('edubridge:auth-ready', { detail: { user: null } }));
      resolveReady(null);
      return null;
    } catch (error) {
      console.error('Session verification error:', error);
      clearAuthStorage();
      if (isProtectedPage()) {
        window.location.replace(getLoginUrl());
        resolveReady(null);
        return null;
      }
      renderAuthZone(null);
      window.dispatchEvent(new CustomEvent('edubridge:auth-ready', { detail: { user: null } }));
      resolveReady(null);
      return null;
    }
  }

  async function selectCourse(section, course) {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token || !currentUser) {
      window.location.href = getLoginUrl();
      return null;
    }

    const response = await fetch('/api/profile/course', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token
      },
      body: JSON.stringify({ section: section, course: course })
    });

    if (response.status === 401) {
      clearAuthStorage();
      window.location.href = getLoginUrl();
      return null;
    }

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Failed to save course selection.');
    }

    if (data.user) {
      syncUserStorage(data.user);
    }
    return data.user;
  }

  async function logout() {
    try {
      await fetch('/api/logout', { method: 'POST' });
    } catch (e) {
      // Ignore network errors on stateless logout
    }
    clearAuthStorage();
    window.location.href = 'front.html';
  }

  window.EduAuth = {
    ready: readyPromise,
    getUser: function () {
      return currentUser;
    },
    getToken: function () {
      return localStorage.getItem(TOKEN_KEY);
    },
    getLoginUrl: getLoginUrl,
    selectCourse: selectCourse,
    logout: logout
  };

  document.addEventListener('DOMContentLoaded', function () {
    verifySession();
  });
})();
