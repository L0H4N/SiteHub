/* ============================================
   SiteHub — Main Application Controller (Thai)
   Sidebar, Header, Notifications, Init
   ============================================ */

const App = (() => {
  let notificationPanelOpen = false;

  function openCreateProjectModal() {
    const content = `
      <form class="create-project-form" onsubmit="event.preventDefault(); Toast.success('สร้างโครงการสำเร็จ', 'โปรเจคใหม่ถูกเพิ่มลงในระบบแล้ว'); Modal.close();">
        
        <div class="project-form-header">
          <div class="emoji-picker-btn" onclick="Toast.info('ไอคอน', 'เลือกไอคอนสำหรับโครงการนี้')">🏗️</div>
          <div class="form-group mb-0">
            <label class="form-label">ชื่อโครงการ <span class="text-danger">*</span></label>
            <input type="text" class="form-input" placeholder="ระบุชื่อโครงการ..." required>
          </div>
        </div>

        <div class="form-group mt-2">
          <label class="form-label">ชื่อลูกค้า / เจ้าของโครงการ <span class="text-danger">*</span></label>
          <input type="text" class="form-input" placeholder="บริษัทจำกัด..." required>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">วันที่เริ่มโครงการ <span class="text-danger">*</span></label>
            <input type="date" class="form-input" required>
          </div>
          <div class="form-group">
            <label class="form-label">เป้าหมายวันสิ้นสุด <span class="text-danger">*</span></label>
            <input type="date" class="form-input" required>
          </div>
        </div>

        <div class="form-row-3">
          <div class="form-group" style="grid-column: span 2;">
            <label class="form-label">งบประมาณรวม (บาท) <span class="text-danger">*</span></label>
            <input type="number" class="form-input" placeholder="0.00" required>
          </div>
          <div class="form-group">
            <label class="form-label">ผู้จัดการโครงการ</label>
            <select class="form-select">
              <option value="Marcus Chen">Marcus Chen</option>
              <option value="Sarah Jenkins">Sarah Jenkins</option>
              <option value="David Wu">David Wu</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">ที่ตั้งโครงการ</label>
          <input type="text" class="form-input" placeholder="ที่อยู่ หรือ พิกัด...">
        </div>

        <div class="form-group">
          <label class="form-label">รายละเอียด / ขอบเขตงาน</label>
          <textarea class="form-input" rows="3" placeholder="อธิบายรายละเอียดโดยย่อ..."></textarea>
        </div>

      </form>
    `;

    Modal.open({
      title: 'สร้างโครงการใหม่',
      size: 'lg',
      content: content,
      footer: `
        <button class="btn btn-secondary" onclick="Modal.close()">ยกเลิก</button>
        <button class="btn btn-primary" onclick="document.querySelector('.create-project-form').dispatchEvent(new Event('submit'))">บันทึกและสร้างโครงการ</button>
      `
    });
  }

  function init() {
    renderSidebar();
    renderHeader();
    renderNotificationPanel();
    Search.init();
    initTheme();

    // Close dropdowns on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        Modal.close();
        Dropdown.closeAll();
        closeNotificationPanel();
      }
    });
  }

  /* ── Sidebar ── */
  function renderSidebar() {
    updateSidebarForProject();
  }

  function updateSidebarForProject() {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return;

    const project = SiteHubData.getActiveProject();
    if (!project) return;

    sidebar.innerHTML = `
      <div class="sidebar-header">
        <div class="sidebar-logo">${Icons.hardHat}</div>
        <div class="sidebar-brand">
          <div class="sidebar-brand-name">SiteHub</div>
        </div>
      </div>
      
      <div class="sidebar-project-context">
        <div class="spc-back" onclick="Router.navigate('selector')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
          กลับไปหน้าโครงการทั้งหมด
        </div>
        <div class="spc-info">
          <div class="spc-icon">${project.image}</div>
          <div class="spc-details">
            <div class="spc-name" title="${project.name}">${project.name}</div>
            <div class="spc-client" title="${project.client}">${project.client}</div>
          </div>
        </div>
      </div>

      <nav class="sidebar-nav">
        <div class="sidebar-nav-section">
          <div class="sidebar-nav-label">พื้นที่ทำงาน</div>
          <div class="sidebar-nav-item active" data-route="dashboard" onclick="Router.navigate('dashboard')">
            ${Icons.home || Icons.dashboard}
            <span>ภาพรวมโครงการ</span>
          </div>
          <div class="sidebar-nav-item" data-route="projects" onclick="Router.navigate('projects')">
            ${Icons.checkSquare || Icons.projects}
            <span>จัดการงาน (Tasks)</span>
          </div>
          <div class="sidebar-nav-item" data-route="schedule" onclick="Router.navigate('schedule')">
            ${Icons.calendar}
            <span>ตารางงาน</span>
          </div>
        </div>

        <div class="sidebar-nav-section">
          <div class="sidebar-nav-label">ข้อมูลทีมและเอกสาร</div>
          <div class="sidebar-nav-item" data-route="team" onclick="Router.navigate('team')">
            ${Icons.users}
            <span>ทีมงานโครงการ</span>
          </div>
          <div class="sidebar-nav-item" data-route="documents" onclick="Toast.info('เอกสาร', 'ระบบจัดการเอกสารกำลังมาเร็วๆนี้')">
            ${Icons.file}
            <span>เอกสารและแบบแปลน</span>
          </div>
        </div>

        <div class="sidebar-nav-section">
          <div class="sidebar-nav-label">วิเคราะห์และรายงาน</div>
          <div class="sidebar-nav-item" data-route="reports" onclick="Router.navigate('reports')">
            ${Icons.barChart || Icons.reports}
            <span>รายงานโครงการ</span>
          </div>
          <div class="sidebar-nav-item" data-route="settings" onclick="Router.navigate('settings')">
            ${Icons.settings}
            <span>ตั้งค่าโครงการ</span>
          </div>
        </div>
      </nav>

      <div class="sidebar-footer">
        <div class="sidebar-user" onclick="Toast.info('โปรไฟล์', 'เปิดเมนูบัญชีผู้ใช้...')">
          <div class="sidebar-user-avatar">MC</div>
          <div class="sidebar-user-info">
            <div class="sidebar-user-name">Marcus Chen</div>
            <div class="sidebar-user-role">ผู้จัดการโครงการ</div>
          </div>
        </div>
      </div>
    `;

    // Highlight current active nav if any
    const currentRoute = Router.getCurrentRoute();
    if (currentRoute) {
      sidebar.querySelectorAll('.sidebar-nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.route === currentRoute);
      });
    }
  }

  /* ── Header ── */
  function renderHeader() {
    const header = document.getElementById('header');
    if (!header) return;

    const stats = SiteHubData.getStats();

    header.innerHTML = `
      <div class="header-left">
        <div class="header-breadcrumb" id="header-breadcrumb">
          <span>SiteHub</span>
          <span class="header-breadcrumb-sep">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
          </span>
          <span class="header-breadcrumb-current">แดชบอร์ด</span>
        </div>
        <div class="header-search">
          <div class="header-search-icon">${Icons.search}</div>
          <input type="text" class="header-search-input" id="header-search-input" placeholder="ค้นหาโครงการ, งาน, เอกสาร...">
          <div class="header-search-results" id="header-search-results"></div>
        </div>
      </div>
      <div class="header-right">
        <button class="header-icon-btn" id="theme-toggle-btn" data-tooltip="เปลี่ยนธีม" onclick="App.toggleTheme()">
          ${Icons.sun}
        </button>
        <button class="header-icon-btn" id="notification-btn" onclick="App.toggleNotificationPanel()">
          ${Icons.bell}
          ${stats.unreadNotifications > 0 ? '<span class="notification-dot"></span>' : ''}
        </button>
        <div class="relative">
          <button class="header-user-btn" id="header-user-btn" onclick="App.toggleUserDropdown()">
            <div class="header-user-avatar">MC</div>
            <span class="header-user-name">Marcus Chen</span>
            <span class="header-user-chevron">${Icons.chevronDown}</span>
          </button>
          <div class="user-dropdown" id="user-dropdown">
            <div class="user-dropdown-header">
              <div class="user-dropdown-name">Marcus Chen</div>
              <div class="user-dropdown-email">marcus.chen@sitehub.io</div>
            </div>
            <button class="user-dropdown-item" onclick="Router.navigate('settings'); Dropdown.closeAll();">
              ${Icons.user} <span>โปรไฟล์ส่วนตัว</span>
            </button>
            <button class="user-dropdown-item" onclick="Router.navigate('settings'); Dropdown.closeAll();">
              ${Icons.settings} <span>การตั้งค่า</span>
            </button>
            <button class="user-dropdown-item" onclick="Toast.info('ศูนย์ช่วยเหลือ', 'กำลังเปิดคู่มือการใช้งาน...'); Dropdown.closeAll();">
              ${Icons.info} <span>ศูนย์ช่วยเหลือ</span>
            </button>
            <div class="user-dropdown-divider"></div>
            <button class="user-dropdown-item danger" onclick="Toast.warning('ออกจากระบบ', 'คุณได้ออกจากระบบเรียบร้อยแล้ว'); Dropdown.closeAll();">
              ${Icons.logout} <span>ออกจากระบบ</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  /* ── Notification Panel ── */
  function renderNotificationPanel() {
    const panel = document.getElementById('notification-panel');
    if (!panel) return;

    const notifications = SiteHubData.notifications;
    const iconMap = {
      clipboard: Icons.clipboard,
      shield: Icons.shield,
      check: Icons.checkCircle,
      message: Icons.mail,
      flag: Icons.flag,
      dollar: Icons.dollarSign,
      file: Icons.file,
      calendar: Icons.calendar,
    };

    const colorMap = {
      amber: { bg: 'var(--color-warning-bg)', color: 'var(--color-primary)' },
      red: { bg: 'var(--color-danger-bg)', color: 'var(--color-danger)' },
      green: { bg: 'var(--color-success-bg)', color: 'var(--color-success)' },
      blue: { bg: 'var(--color-info-bg)', color: 'var(--color-info)' },
      purple: { bg: 'rgba(139,92,246,0.1)', color: '#8b5cf6' },
    };

    panel.innerHTML = `
      <div class="notification-panel-header">
        <span class="notification-panel-title">การแจ้งเตือน</span>
        <button class="notification-panel-close" onclick="App.closeNotificationPanel()">
          ${Icons.close}
        </button>
      </div>
      <div class="notification-panel-body">
        ${notifications.map(n => {
          const c = colorMap[n.color] || colorMap.blue;
          return `
            <div class="notification-item ${n.read ? '' : 'unread'}" onclick="this.classList.remove('unread'); Toast.info('การแจ้งเตือน', 'ทำเครื่องหมายว่าอ่านแล้ว');">
              <div class="notification-icon" style="background:${c.bg};color:${c.color}">
                ${iconMap[n.icon] || Icons.bell}
              </div>
              <div class="notification-content">
                <div class="notification-text">${n.message}</div>
                <div class="notification-time">${n.time}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
      <div class="notification-panel-footer">
        <button onclick="Toast.success('อ่านทั้งหมด', 'ทำเครื่องหมายว่าอ่านแล้วทั้งหมด'); document.querySelectorAll('.notification-item.unread').forEach(el=>el.classList.remove('unread'));">
          ทำเครื่องหมายว่าอ่านแล้วทั้งหมด
        </button>
      </div>
    `;
  }

  function toggleNotificationPanel() {
    const panel = document.getElementById('notification-panel');
    const backdrop = document.getElementById('notification-backdrop');

    if (notificationPanelOpen) {
      closeNotificationPanel();
    } else {
      panel.classList.add('open');
      backdrop.classList.add('open');
      notificationPanelOpen = true;
    }
  }

  function closeNotificationPanel() {
    const panel = document.getElementById('notification-panel');
    const backdrop = document.getElementById('notification-backdrop');
    if (panel) panel.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
    notificationPanelOpen = false;
  }

  function toggleUserDropdown() {
    const dropdown = document.getElementById('user-dropdown');
    Dropdown.toggle(document.getElementById('header-user-btn'), dropdown);
  }

  function initTheme() {
    const saved = localStorage.getItem('sitehub-theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
    updateThemeIcon(saved);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('sitehub-theme', next);
    updateThemeIcon(next);
    Toast.info('เปลี่ยนธีม', `เปลี่ยนเป็นโหมด ${next === 'dark' ? 'มืด' : 'สว่าง'}`);
  }

  function updateThemeIcon(theme) {
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) {
      btn.innerHTML = theme === 'dark' ? Icons.sun : Icons.moon;
    }
  }

  return {
    init,
    toggleNotificationPanel,
    closeNotificationPanel,
    toggleUserDropdown,
    toggleTheme,
    openCreateProjectModal,
    updateSidebarForProject
  };
})();

document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
