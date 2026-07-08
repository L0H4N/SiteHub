/* ============================================
   SiteHub — Project Selector JS
   ============================================ */

const ProjectSelector = (() => {

  let currentSearch = '';
  let currentFilter = 'active';

  function render(container) {
    // Determine layout: Hide sidebar but keep header
    document.body.classList.remove('auth-active');
    document.body.classList.add('selector-active'); // We'll add this class logic in app.js

    container.innerHTML = `
      <div class="selector-layout animate-fade-in-up">
        <div class="selector-header">
          <div>
            <h1 class="selector-title">เลือกโครงการ</h1>
            <p class="selector-subtitle">เลือกโครงการเพื่อเข้าสู่พื้นที่ทำงาน</p>
          </div>
        </div>

        <div class="selector-toolbar">
          <div class="selector-search">
            ${Icons.search}
            <input type="text" class="form-input" id="ps-search" placeholder="ค้นหาชื่อโครงการ, ลูกค้า..." value="${currentSearch}">
          </div>
          <select class="form-select" id="ps-filter" style="width: 180px;">
            <option value="all" ${currentFilter === 'all' ? 'selected' : ''}>โครงการทั้งหมด</option>
            <option value="active" ${currentFilter === 'active' ? 'selected' : ''}>กำลังดำเนินการ</option>
            <option value="planning" ${currentFilter === 'planning' ? 'selected' : ''}>กำลังวางแผน</option>
            <option value="completed" ${currentFilter === 'completed' ? 'selected' : ''}>เสร็จสิ้น</option>
          </select>
        </div>

        <div id="ps-grid">
          <!-- Rendered by JS -->
        </div>
      </div>
    `;

    document.getElementById('ps-search').addEventListener('input', (e) => {
      currentSearch = e.target.value.toLowerCase();
      updateGrid();
    });

    document.getElementById('ps-filter').addEventListener('change', (e) => {
      currentFilter = e.target.value;
      updateGrid();
    });

    updateGrid();
  }

  function updateGrid() {
    const grid = document.getElementById('ps-grid');
    if (!grid) return;

    let projects = SiteHubData.projects;

    if (currentFilter !== 'all') {
      projects = projects.filter(p => p.status === currentFilter);
    }

    if (currentSearch) {
      projects = projects.filter(p => 
        p.name.toLowerCase().includes(currentSearch) || 
        p.client.toLowerCase().includes(currentSearch)
      );
    }

    let html = `<div class="project-cards-grid">`;

    // Add "Create New" card first
    html += `
      <div class="ps-card ps-create-card" onclick="App.openCreateProjectModal()">
        <div class="ps-create-icon">${Icons.plus}</div>
        <h3 class="font-bold text-lg mb-1">สร้างโครงการใหม่</h3>
        <p class="text-sm">เริ่มต้นพื้นที่ทำงานสำหรับโครงการใหม่</p>
      </div>
    `;

    // Render projects
    projects.forEach(p => {
      let barColor = 'blue';
      if (p.progress > 80) barColor = 'green';
      if (p.progress < 30) barColor = 'amber';

      html += `
        <div class="ps-card" onclick="ProjectSelector.selectProject('${p.id}')">
          <div class="ps-card-header">
            <div class="ps-icon">${p.image}</div>
            <div class="ps-info">
              <div class="ps-name">${p.name}</div>
              <div class="ps-client">${p.client}</div>
            </div>
          </div>
          
          <div class="ps-stats">
            <div class="ps-stat-item">
              <span class="ps-stat-label">สถานะ</span>
              <span class="ps-stat-value">${statusBadge(p.status)}</span>
            </div>
            <div class="ps-stat-item">
              <span class="ps-stat-label">งบประมาณ</span>
              <span class="ps-stat-value">${SiteHubData.formatCurrency(p.budget)}</span>
            </div>
          </div>

          <div class="ps-footer">
            <div class="ps-progress-wrapper">
              <div class="ps-progress-text">
                <span>ความคืบหน้า</span>
                <span>${p.progress}%</span>
              </div>
              <div class="progress-bar progress-bar-sm">
                <div class="progress-bar-fill ${barColor}" style="width: ${p.progress}%"></div>
              </div>
            </div>
            <div class="avatar-group">
              ${p.team.slice(0,3).map(m => avatarHTML(m, 'sm')).join('')}
              ${p.team.length > 3 ? `<div class="avatar avatar-sm avatar-more">+${p.team.length - 3}</div>` : ''}
            </div>
          </div>
        </div>
      `;
    });

    html += `</div>`;
    grid.innerHTML = html;
  }

  function selectProject(id) {
    SiteHubData.setActiveProject(id);
    document.body.classList.remove('selector-active');
    App.updateSidebarForProject();
    Router.navigate('dashboard');
    Toast.success('เข้าสู่โครงการ', `เปิดพื้นที่ทำงาน: ${SiteHubData.getActiveProject().name}`);
  }

  window.ProjectSelector = { render, selectProject };

  return { render, selectProject };
})();
