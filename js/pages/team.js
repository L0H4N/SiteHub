/* ============================================
   SiteHub — Team Page JS (Thai)
   ============================================ */

const Team = (() => {

  let currentSearch = '';
  let currentRoleFilter = 'all';

  function render(container) {
    container.innerHTML = `
      <div class="page-header">
        <div class="page-header-left">
          <h1 class="page-title">ทีมงาน</h1>
          <p class="page-subtitle">จัดการและดูข้อมูลบุคลากรทั้งหมดในระบบ</p>
        </div>
        <div class="page-header-actions">
          <button class="btn btn-secondary" onclick="Router.navigate('settings')">
            ${Icons.settings} ตั้งค่าสิทธิ์
          </button>
          <button class="btn btn-primary" onclick="Toast.success('เชิญผู้ใช้งาน', 'เปิดแบบฟอร์มเพิ่มสมาชิกใหม่...')">
            ${Icons.plus} เพิ่มสมาชิก
          </button>
        </div>
      </div>

      <div class="team-toolbar stagger-1">
        <div class="team-filters">
          <div class="team-search">
            ${Icons.search}
            <input type="text" class="form-input" id="team-search" placeholder="ค้นหาชื่อ, อีเมล หรือตำแหน่ง..." value="${currentSearch}">
          </div>
          <select class="form-select" style="width: 160px;" id="team-role-filter">
            <option value="all" ${currentRoleFilter === 'all' ? 'selected' : ''}>ทุกตำแหน่ง</option>
            <option value="admin" ${currentRoleFilter === 'admin' ? 'selected' : ''}>ผู้ดูแลระบบ (Admin)</option>
            <option value="manager" ${currentRoleFilter === 'manager' ? 'selected' : ''}>ผู้จัดการ (Manager)</option>
            <option value="engineer" ${currentRoleFilter === 'engineer' ? 'selected' : ''}>วิศวกร (Engineer)</option>
            <option value="inspector" ${currentRoleFilter === 'inspector' ? 'selected' : ''}>ผู้ตรวจสอบ (Inspector)</option>
          </select>
        </div>
        <div>
          <span class="text-sm text-gray-500 font-medium">รวมทั้งหมด <span id="team-count">0</span> คน</span>
        </div>
      </div>

      <div id="team-container" class="stagger-2">
        <!-- Rendered by JS -->
      </div>
    `;

    document.getElementById('team-search').addEventListener('input', (e) => {
      currentSearch = e.target.value.toLowerCase();
      updateTeamView();
    });

    document.getElementById('team-role-filter').addEventListener('change', (e) => {
      currentRoleFilter = e.target.value.toLowerCase();
      updateTeamView();
    });

    updateTeamView();
  }

  function getFilteredMembers() {
    let list = SiteHubData.settings.users;

    if (currentRoleFilter !== 'all') {
      list = list.filter(u => u.role.toLowerCase() === currentRoleFilter);
    }

    if (currentSearch) {
      list = list.filter(u => 
        u.name.toLowerCase().includes(currentSearch) || 
        u.email.toLowerCase().includes(currentSearch) ||
        u.role.toLowerCase().includes(currentSearch)
      );
    }

    return list;
  }

  function updateTeamView() {
    const container = document.getElementById('team-container');
    const countEl = document.getElementById('team-count');
    
    if (container) {
      const members = getFilteredMembers();
      if (countEl) countEl.innerText = members.length;

      if (members.length === 0) {
        container.innerHTML = `
          <div class="empty-state card">
            <div class="empty-state-icon">${Icons.users}</div>
            <h3 class="empty-state-title">ไม่พบสมาชิก</h3>
            <p class="empty-state-text">ไม่พบรายชื่อบุคลากรที่ตรงกับเงื่อนไขที่คุณค้นหา</p>
          </div>
        `;
        return;
      }

      container.innerHTML = `
        <div class="team-grid">
          ${members.map(u => {
            const roleClass = `user-role-${u.role.toLowerCase()}`;
            return `
              <div class="card member-card">
                <div class="member-status-indicator">
                  <div class="status-dot ${u.status === 'active' ? 'active' : ''}"></div>
                  ${u.status === 'active' ? 'ออนไลน์' : 'ออฟไลน์'}
                </div>
                
                ${u.avatar ? 
                  `<img src="${u.avatar}" class="member-avatar" alt="${u.name}">` : 
                  `<div class="member-avatar">${u.initials || u.name.substring(0,2)}</div>`
                }
                
                <div class="member-name">${u.name}</div>
                <div class="member-role"><span class="user-role-badge ${roleClass}">${u.role}</span></div>
                
                <div class="member-contact">
                  <div class="contact-row">
                    ${Icons.mail} <span>${u.email}</span>
                  </div>
                  <div class="contact-row">
                    ${Icons.info} <span>ใช้งานล่าสุด: ${u.lastLogin}</span>
                  </div>
                </div>

                <div class="member-actions">
                  <button class="btn btn-secondary btn-sm" onclick="Toast.info('ส่งข้อความ', 'เปิดหน้าต่างแชทกับ ${u.name}')">ส่งข้อความ</button>
                  <button class="btn btn-secondary btn-sm" onclick="Team.openMemberProfile('${u.name}')">ดูโปรไฟล์</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }
  }

  function openMemberProfile(name) {
    const user = SiteHubData.settings.users.find(u => u.name === name);
    if (!user) return;
    
    const roleClass = `user-role-${user.role.toLowerCase()}`;
    
    const content = `
      <div class="text-center mb-6">
        ${user.avatar ? 
          `<img src="${user.avatar}" class="member-avatar mx-auto mb-4" alt="${user.name}" style="width:100px;height:100px;">` : 
          `<div class="member-avatar mx-auto mb-4" style="width:100px;height:100px;font-size:36px;">${user.initials || user.name.substring(0,2)}</div>`
        }
        <h3 class="text-xl font-bold text-gray-900">${user.name}</h3>
        <div class="mt-2"><span class="user-role-badge ${roleClass} px-3 py-1 text-sm">${user.role}</span></div>
      </div>
      
      <div class="grid grid-cols-2 gap-4">
        <div class="card bg-gray-50 p-4 shadow-none">
          <div class="text-xs text-gray-500 mb-1">อีเมลติดต่อ</div>
          <div class="font-medium text-gray-900">${user.email}</div>
        </div>
        <div class="card bg-gray-50 p-4 shadow-none">
          <div class="text-xs text-gray-500 mb-1">สถานะระบบ</div>
          <div class="font-medium text-gray-900 flex items-center gap-2">
            <div class="status-dot ${user.status === 'active' ? 'active' : ''}"></div>
            ${user.status === 'active' ? 'กำลังใช้งาน' : 'ออฟไลน์'}
          </div>
        </div>
      </div>
      
      <div class="mt-6 border-t border-gray-200 pt-4">
        <h4 class="font-semibold text-gray-900 mb-3">การดำเนินงานล่าสุด</h4>
        <div class="text-sm text-gray-600">ไม่มีกิจกรรมล่าสุดที่บันทึกไว้ในสัปดาห์นี้</div>
      </div>
    `;

    Modal.open({
      title: 'ข้อมูลบุคลากร',
      content: content,
      footer: `
        <button class="btn btn-secondary" onclick="Modal.close()">ปิด</button>
        <button class="btn btn-primary" onclick="Toast.info('ส่งข้อความ', 'เปิดหน้าต่างแชท'); Modal.close();">ส่งข้อความ</button>
      `
    });
  }

  // Expose to window for inline onclick handlers
  window.Team = { render, openMemberProfile };

  return { render };
})();
