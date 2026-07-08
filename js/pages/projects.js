/* ============================================
   SiteHub — Projects Page JS (Thai)
   ============================================ */

const Projects = (() => {

  let currentView = 'grid';
  let currentFilter = 'all';
  let currentSearch = '';

  function render(container) {
    container.innerHTML = `
      <div class="page-header">
        <div class="page-header-left">
          <h1 class="page-title">โครงการ</h1>
          <p class="page-subtitle">จัดการโครงการทั้งหมด ทั้งที่กำลังดำเนินการ วางแผน และเสร็จสิ้นแล้ว</p>
        </div>
        <div class="page-header-actions">
          <button class="btn btn-primary" onclick="Toast.success('โครงการใหม่', 'เปิดแบบฟอร์มสร้างโครงการ...')">
            ${Icons.plus} โครงการใหม่
          </button>
        </div>
      </div>

      <div class="projects-toolbar stagger-1">
        <div class="projects-filters">
          <div class="filter-search">
            ${Icons.search}
            <input type="text" class="form-input" id="projects-search" placeholder="ค้นหาโครงการ..." value="${currentSearch}">
          </div>
          <select class="form-select" style="width: 160px;" id="projects-status-filter">
            <option value="all" ${currentFilter === 'all' ? 'selected' : ''}>สถานะทั้งหมด</option>
            <option value="active" ${currentFilter === 'active' ? 'selected' : ''}>กำลังดำเนินการ</option>
            <option value="planning" ${currentFilter === 'planning' ? 'selected' : ''}>กำลังวางแผน</option>
            <option value="completed" ${currentFilter === 'completed' ? 'selected' : ''}>เสร็จสิ้น</option>
          </select>
        </div>
        
        <div class="view-toggles">
          <button class="view-toggle-btn ${currentView === 'grid' ? 'active' : ''}" data-view="grid" title="มุมมองตารางกริด">
            ${Icons.grid}
          </button>
          <button class="view-toggle-btn ${currentView === 'list' ? 'active' : ''}" data-view="list" title="มุมมองรายการ">
            ${Icons.list}
          </button>
        </div>
      </div>

      <div id="projects-container" class="stagger-2">
        ${renderProjectsList()}
      </div>
    `;

    document.getElementById('projects-search').addEventListener('input', (e) => {
      currentSearch = e.target.value.toLowerCase();
      updateProjectsView();
    });

    document.getElementById('projects-status-filter').addEventListener('change', (e) => {
      currentFilter = e.target.value;
      updateProjectsView();
    });

    document.querySelectorAll('.view-toggle-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const view = e.currentTarget.dataset.view;
        if (currentView !== view) {
          currentView = view;
          document.querySelectorAll('.view-toggle-btn').forEach(b => b.classList.remove('active'));
          e.currentTarget.classList.add('active');
          updateProjectsView();
        }
      });
    });
  }

  function getFilteredProjects() {
    let list = SiteHubData.projects;

    if (currentFilter !== 'all') {
      list = list.filter(p => p.status === currentFilter);
    }

    if (currentSearch) {
      list = list.filter(p => 
        p.name.toLowerCase().includes(currentSearch) || 
        p.client.toLowerCase().includes(currentSearch) ||
        p.location.toLowerCase().includes(currentSearch)
      );
    }

    return list;
  }

  function updateProjectsView() {
    const container = document.getElementById('projects-container');
    if (container) {
      container.innerHTML = renderProjectsList();
    }
  }

  function renderProjectsList() {
    const projects = getFilteredProjects();

    if (projects.length === 0) {
      return `
        <div class="empty-state card">
          <div class="empty-state-icon">${Icons.building}</div>
          <h3 class="empty-state-title">ไม่พบโครงการ</h3>
          <p class="empty-state-text">ไม่พบโครงการที่ตรงกับตัวกรองของคุณ กรุณาลองปรับการค้นหาใหม่</p>
          <button class="btn btn-secondary mt-4" onclick="document.getElementById('projects-search').value=''; document.getElementById('projects-status-filter').value='all'; document.getElementById('projects-search').dispatchEvent(new Event('input')); document.getElementById('projects-status-filter').dispatchEvent(new Event('change'));">ล้างตัวกรอง</button>
        </div>
      `;
    }

    if (currentView === 'grid') {
      return `
        <div class="project-grid">
          ${projects.map(p => `
            <div class="card card-interactive project-card" onclick="Projects.openProjectModal('${p.id}')">
              <div class="project-card-header">
                <div class="project-card-icon">${p.image}</div>
                <div class="project-card-title">
                  <div class="project-card-name truncate" title="${p.name}">${p.name}</div>
                  <div class="project-card-client truncate">${p.client}</div>
                </div>
              </div>
              <div class="project-card-desc">${p.description}</div>
              <div class="project-card-meta">
                <div class="meta-item">
                  <span class="meta-label">สถานะ</span>
                  <span class="meta-value">${statusBadge(p.status)}</span>
                </div>
                <div class="meta-item">
                  <span class="meta-label">ความสำคัญ</span>
                  <span class="meta-value">${priorityBadge(p.priority)}</span>
                </div>
                <div class="meta-item">
                  <span class="meta-label">งบประมาณ</span>
                  <span class="meta-value">${SiteHubData.formatCurrency(p.budget)}</span>
                </div>
                <div class="meta-item">
                  <span class="meta-label">ทีมงาน</span>
                  <span class="meta-value">
                    <div class="avatar-group">
                      ${p.team.slice(0,3).map(m => avatarHTML(m, 'sm')).join('')}
                      ${p.team.length > 3 ? `<div class="avatar avatar-sm avatar-more">+${p.team.length - 3}</div>` : ''}
                    </div>
                  </span>
                </div>
              </div>
              <div class="mt-auto">
                <div class="flex justify-between items-center mb-1">
                  <span class="text-xs font-semibold text-gray-700">ความคืบหน้า</span>
                  <span class="text-xs font-semibold text-gray-700">${p.progress}%</span>
                </div>
                <div class="progress-bar progress-bar-sm">
                  <div class="progress-bar-fill ${p.progress > 80 ? 'green' : p.progress < 30 ? 'amber' : 'blue'}" style="width: ${p.progress}%"></div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      return `
        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>ชื่อโครงการ</th>
                <th>ลูกค้า</th>
                <th>สถานะ</th>
                <th>ความคืบหน้า</th>
                <th>ผู้จัดการ</th>
                <th>งบประมาณ</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${projects.map(p => `
                <tr style="cursor:pointer;" onclick="Projects.openProjectModal('${p.id}')">
                  <td>
                    <div class="flex items-center gap-2">
                      <span>${p.image}</span>
                      <span class="font-medium text-gray-900">${p.name}</span>
                    </div>
                  </td>
                  <td>${p.client}</td>
                  <td>${statusBadge(p.status)}</td>
                  <td>
                    <div class="flex items-center gap-2">
                      <div class="progress-bar progress-bar-sm" style="width: 60px;">
                        <div class="progress-bar-fill ${p.progress > 80 ? 'green' : p.progress < 30 ? 'amber' : 'blue'}" style="width: ${p.progress}%"></div>
                      </div>
                      <span class="text-xs text-gray-600">${p.progress}%</span>
                    </div>
                  </td>
                  <td>
                    <div class="flex items-center gap-2">
                      ${avatarHTML(p.team[0] || {name: p.manager, initials: p.managerInitials}, 'sm')}
                      <span>${p.manager}</span>
                    </div>
                  </td>
                  <td>${SiteHubData.formatCurrency(p.budget)}</td>
                  <td class="text-right">
                    <button class="btn btn-icon btn-ghost btn-sm" onclick="event.stopPropagation(); Toast.info('ตัวเลือก', 'เปิดเมนูย่อยของโครงการ')">${Icons.moreHorizontal}</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }
  }

  function openProjectModal(id) {
    const project = SiteHubData.getProjectById(id);
    if (!project) return;

    const tasks = SiteHubData.getTasksByProject(id);
    const docs = SiteHubData.getDocsByProject(id);

    const content = `
      <div class="project-header-banner">
        <div class="ph-info">
          <h2>${project.image} ${project.name}</h2>
          <div class="ph-meta">
            <span>${Icons.building} ${project.client}</span>
            <span>${Icons.mapPin} ${project.location}</span>
          </div>
        </div>
        <div class="ph-stats">
          <div>
            <div class="ph-stat-val">${statusBadge(project.status)}</div>
            <div class="ph-stat-label mt-1">สถานะ</div>
          </div>
          <div>
            <div class="ph-stat-val">${project.progress}%</div>
            <div class="ph-stat-label mt-1">ความสำเร็จ</div>
          </div>
        </div>
      </div>

      <div class="tabs mb-6" id="project-tabs">
        <div class="tab-item active" data-tab="overview">ภาพรวม</div>
        <div class="tab-item" data-tab="tasks">งาน (${tasks.length})</div>
        <div class="tab-item" data-tab="documents">เอกสาร (${docs.length})</div>
        <div class="tab-item" data-tab="team">ทีม (${project.team.length})</div>
      </div>

      <div class="tab-content active" data-tab-content="overview">
        <div class="grid-cols-3">
          <div style="grid-column: span 2;">
            <h4 class="mb-3 text-lg font-semibold text-gray-900">รายละเอียดโครงการ</h4>
            <p class="mb-6 text-gray-600">${project.description}</p>
            
            <h4 class="mb-3 text-lg font-semibold text-gray-900">การเงิน</h4>
            <div class="card bg-gray-50 mb-6">
              <div class="flex justify-between items-end mb-2">
                <div>
                  <div class="text-sm text-gray-500 font-medium">งบประมาณที่ใช้ไป</div>
                  <div class="text-2xl font-bold text-gray-900">${SiteHubData.formatCurrency(project.spent)} <span class="text-sm font-normal text-gray-500">/ ${SiteHubData.formatCurrency(project.budget)}</span></div>
                </div>
                <div class="text-lg font-bold text-gray-900">${Math.round((project.spent/project.budget)*100)}%</div>
              </div>
              <div class="progress-bar">
                <div class="progress-bar-fill blue" style="width: ${(project.spent/project.budget)*100}%"></div>
              </div>
            </div>
          </div>
          <div>
            <div class="card bg-gray-50">
              <h4 class="mb-4 text-sm font-semibold text-gray-900 uppercase tracking-wider">ข้อมูลเพิ่มเติม</h4>
              
              <div class="mb-4">
                <div class="text-xs text-gray-500 mb-1">วันที่เริ่มโครงการ</div>
                <div class="font-medium text-gray-900">${formatDate(project.startDate)}</div>
              </div>
              
              <div class="mb-4">
                <div class="text-xs text-gray-500 mb-1">เป้าหมายวันสิ้นสุด</div>
                <div class="font-medium text-gray-900">${formatDate(project.endDate)}</div>
              </div>
              
              <div class="mb-4">
                <div class="text-xs text-gray-500 mb-1">หมวดหมู่</div>
                <div class="font-medium text-gray-900">${project.category}</div>
              </div>
              
              <div class="mb-4">
                <div class="text-xs text-gray-500 mb-1">ผู้จัดการโครงการ</div>
                <div class="flex items-center gap-2 mt-1">
                  ${avatarHTML({name: project.manager, initials: project.managerInitials}, 'sm')}
                  <span class="font-medium text-gray-900">${project.manager}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="tab-content" data-tab-content="tasks">
        <div class="flex justify-between items-center mb-4">
          <h4 class="text-lg font-semibold text-gray-900">งานที่เปิดอยู่</h4>
          <button class="btn btn-primary btn-sm" onclick="Toast.success('งาน', 'เปิดหน้าต่างเพิ่มงาน...')">${Icons.plus} เพิ่มงาน</button>
        </div>
        ${tasks.length === 0 ? '<p class="text-gray-500">ไม่พบงานในโครงการนี้</p>' : `
          <div class="task-list">
            ${tasks.map(t => `
              <div class="task-item ${t.status === 'completed' ? 'completed' : ''}">
                <div class="task-checkbox ${t.status === 'completed' ? 'checked' : ''}" onclick="this.classList.toggle('checked'); this.closest('.task-item').classList.toggle('completed'); Toast.info('อัปเดต', 'เปลี่ยนสถานะงานแล้ว')">
                  ${Icons.check}
                </div>
                <div class="task-info">
                  <div class="task-title">${t.title}</div>
                  <div class="task-meta">มอบหมายให้ ${t.assignee.name} &bull; กำหนดส่ง ${formatDate(t.dueDate)} &bull; ${priorityBadge(t.priority)}</div>
                </div>
                <button class="btn btn-icon btn-ghost btn-sm" onclick="Toast.info('แก้ไข', 'กำลังเปิดเพื่อแก้ไข...')">${Icons.edit}</button>
              </div>
            `).join('')}
          </div>
        `}
      </div>

      <div class="tab-content" data-tab-content="documents">
        <div class="flex justify-between items-center mb-4">
          <h4 class="text-lg font-semibold text-gray-900">เอกสารโครงการ</h4>
          <button class="btn btn-secondary btn-sm" onclick="Toast.success('อัปโหลด', 'เปิดหน้าต่างเลือกไฟล์...')">${Icons.upload} อัปโหลด</button>
        </div>
        ${docs.length === 0 ? '<p class="text-gray-500">ไม่พบเอกสารในโครงการนี้</p>' : `
          <div class="doc-grid">
            ${docs.map(d => {
              const typeClass = d.format.toLowerCase() === 'pdf' ? 'pdf' : d.format.toLowerCase() === 'dwg' ? 'dwg' : 'png';
              return `
                <div class="doc-card" onclick="Toast.info('เอกสาร', 'เปิดดู ${d.name}...')">
                  <div class="doc-icon ${typeClass}">${Icons.file}</div>
                  <div class="doc-name" title="${d.name}">${d.name}</div>
                  <div class="doc-meta">${d.size} &bull; ${d.format}</div>
                  <div class="mt-2">${statusBadge(d.status)}</div>
                </div>
              `;
            }).join('')}
          </div>
        `}
      </div>

      <div class="tab-content" data-tab-content="team">
        <h4 class="mb-4 text-lg font-semibold text-gray-900">ทีมงานโครงการ</h4>
        ${project.team.length === 0 ? '<p class="text-gray-500">ไม่มีสมาชิกทีมในโครงการนี้</p>' : `
          <div class="table-container">
            <table class="data-table">
              <thead>
                <tr>
                  <th>ชื่อ-นามสกุล</th>
                  <th>ตำแหน่ง</th>
                  <th>แผนก</th>
                  <th>ติดต่อ</th>
                </tr>
              </thead>
              <tbody>
                ${project.team.map(m => `
                  <tr>
                    <td>
                      <div class="flex items-center gap-3">
                        ${avatarHTML(m)}
                        <span class="font-medium text-gray-900">${m.name}</span>
                      </div>
                    </td>
                    <td>${m.role}</td>
                    <td><span class="badge badge-gray">${m.department}</span></td>
                    <td>${m.email}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;

    const modal = Modal.open({
      title: 'รายละเอียดโครงการ',
      size: 'xl',
      content: content
    });

    Tabs.init(modal);
  }

  return { render, openProjectModal };
})();
