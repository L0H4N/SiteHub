/* ============================================
   SiteHub — Client-Side Hash Router (Thai)
   ============================================ */

const Router = (() => {
  const routes = {};
  let currentRoute = null;
  let beforeNavigate = null;

  function register(path, handler) {
    routes[path] = handler;
  }

  function navigate(path) {
    if (window.location.hash === '#' + path) {
      handleRoute();
    } else {
      window.location.hash = path;
    }
  }

  function handleRoute() {
    const hash = window.location.hash.slice(1) || 'dashboard';
    const path = hash.split('?')[0];

    if (beforeNavigate) {
      beforeNavigate(path);
    }

    const isAuthPage = (path === 'login' || path === 'register');
    const isSelector = (path === 'selector');

    // Toggle auth mode: hide sidebar/header on auth pages
    if (isAuthPage) {
      document.body.classList.add('auth-active');
      document.body.classList.remove('selector-active');
    } else if (isSelector) {
      document.body.classList.remove('auth-active');
      document.body.classList.add('selector-active');
      if (localStorage.getItem('sitehub-logged-in') !== 'true') {
        window.location.hash = 'login';
        return;
      }
    } else {
      document.body.classList.remove('auth-active');
      document.body.classList.remove('selector-active');
      // Guard: redirect to login if not logged in
      if (localStorage.getItem('sitehub-logged-in') !== 'true') {
        window.location.hash = 'login';
        return;
      }
      
      // Guard: redirect to selector if no project is active and we are trying to access a project page
      if (!SiteHubData.getActiveProject() && path !== 'selector') {
        window.location.hash = 'selector';
        return;
      }
    }

    if (routes[path]) {
      currentRoute = path;

      if (isAuthPage || isSelector) {
        // Auth pages render instantly, no loading spinner
        const contentArea = document.getElementById('page-content');
        if (contentArea) {
          contentArea.innerHTML = '';
          routes[path](contentArea);
        }
      } else {
        showPageLoading();
        const delay = 300 + Math.random() * 400;
        setTimeout(() => {
          const contentArea = document.getElementById('page-content');
          if (contentArea) {
            contentArea.innerHTML = '';
            routes[path](contentArea);
            contentArea.classList.add('animate-fade-in-up');
            setTimeout(() => contentArea.classList.remove('animate-fade-in-up'), 500);
          }
          updateActiveNav(path);
          updateBreadcrumb(path);
        }, delay);
      }
    }
  }

  function showPageLoading() {
    const contentArea = document.getElementById('page-content');
    if (contentArea) {
      contentArea.innerHTML = `
        <div class="page-loading">
          <div class="spinner spinner-lg"></div>
          <span class="page-loading-text">กำลังโหลดข้อมูล...</span>
        </div>
      `;
    }
  }

  function updateActiveNav(path) {
    document.querySelectorAll('.sidebar-nav-item').forEach(item => {
      item.classList.toggle('active', item.dataset.route === path);
    });
  }

  function updateBreadcrumb(path) {
    const breadcrumb = document.getElementById('header-breadcrumb');
    if (!breadcrumb) return;

    const pageNames = {
      'selector': 'เลือกโครงการ',
      'dashboard': 'แดชบอร์ดโครงการ',
      'projects': 'โครงการ',
      'tasks': 'งาน',
      'reports': 'รายงาน',
      'settings': 'การตั้งค่า',
      'schedule': 'ตารางงาน',
      'team': 'ทีมงาน',
      'documents': 'เอกสาร'
    };

    const pageName = pageNames[path] || path;
    breadcrumb.innerHTML = `
      <span>SiteHub</span>
      <span class="header-breadcrumb-sep">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
      </span>
      <span class="header-breadcrumb-current">${pageName}</span>
    `;
  }

  function getCurrentRoute() {
    return currentRoute;
  }

  function onBeforeNavigate(callback) {
    beforeNavigate = callback;
  }

  window.addEventListener('hashchange', handleRoute);
  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(handleRoute, 100);
  });

  return {
    register,
    navigate,
    getCurrentRoute,
    onBeforeNavigate,
    handleRoute
  };
})();
