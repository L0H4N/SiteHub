/* ============================================
   SiteHub — Settings Page JS (Thai)
   ============================================ */

const Settings = (() => {

  function render(container) {
    const s = SiteHubData.settings;
    
    container.innerHTML = `
      <div class="page-header">
        <div class="page-header-left">
          <h1 class="page-title">การตั้งค่า</h1>
          <p class="page-subtitle">จัดการข้อมูลบริษัท ผู้ใช้งาน และปรับแต่งระบบ</p>
        </div>
      </div>

      <div class="settings-layout stagger-1">
        
        <!-- Sidebar Nav -->
        <div class="settings-sidebar">
          <div class="settings-nav-title">การกำหนดค่า</div>
          <div class="settings-nav">
            <div class="settings-nav-item active" data-setting="company">
              ${Icons.building} ข้อมูลบริษัท
            </div>
            <div class="settings-nav-item" data-setting="projects">
              ${Icons.projects} ค่าเริ่มต้นโครงการ
            </div>
            <div class="settings-nav-item" data-setting="notifications">
              ${Icons.bell} การแจ้งเตือน
            </div>
            <div class="settings-nav-item" data-setting="appearance">
              ${Icons.sun} ลักษณะที่ปรากฏ
            </div>
            <div class="settings-nav-item" data-setting="language">
              ${Icons.globe} ภาษาและภูมิภาค
            </div>
            <div class="settings-nav-item" data-setting="users">
              ${Icons.users} จัดการผู้ใช้งาน
            </div>
          </div>
        </div>

        <!-- Content Area -->
        <div class="settings-main">
          
          <!-- Section: Company Profile -->
          <div class="settings-content-section active" id="setting-company">
            <div class="settings-card">
              <div class="settings-card-header">
                <h3 class="settings-card-title">ข้อมูลบริษัท</h3>
                <p class="settings-card-desc">อัปเดตข้อมูลพื้นฐานและโลโก้ของบริษัท</p>
              </div>
              <div class="settings-card-body">
                <div class="flex items-center gap-6 mb-8">
                  <div class="w-24 h-24 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-400">
                    ${Icons.image}
                  </div>
                  <div>
                    <button class="btn btn-secondary mb-2" onclick="Toast.success('อัปโหลด', 'เปิดหน้าต่างเลือกไฟล์...')">อัปโหลดโลโก้ใหม่</button>
                    <p class="text-xs text-gray-500">ขนาดที่แนะนำ: 400x400px. ขนาดสูงสุด: 2MB.</p>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label class="form-label">ชื่อบริษัท</label>
                    <input type="text" class="form-input" value="${s.company.name}">
                  </div>
                  <div class="form-group">
                    <label class="form-label">อุตสาหกรรม</label>
                    <input type="text" class="form-input" value="${s.company.industry}">
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label">ที่อยู่</label>
                  <input type="text" class="form-input mb-3" value="${s.company.address}">
                  <div class="grid" style="grid-template-columns: 2fr 1fr 1fr; gap: var(--space-4);">
                    <input type="text" class="form-input" value="${s.company.city}">
                    <input type="text" class="form-input" value="${s.company.state}">
                    <input type="text" class="form-input" value="${s.company.zip}">
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label class="form-label">เบอร์โทรศัพท์</label>
                    <input type="text" class="form-input" value="${s.company.phone}">
                  </div>
                  <div class="form-group">
                    <label class="form-label">อีเมล</label>
                    <input type="email" class="form-input" value="${s.company.email}">
                  </div>
                </div>
              </div>
              <div class="settings-card-footer">
                <button class="btn btn-primary" onclick="Toast.success('บันทึกแล้ว', 'ข้อมูลบริษัทได้รับการอัปเดตแล้ว')">บันทึกการเปลี่ยนแปลง</button>
              </div>
            </div>
            
            <div class="settings-card">
              <div class="settings-card-header">
                <h3 class="settings-card-title">ข้อมูลทางกฎหมายและใบอนุญาต</h3>
                <p class="settings-card-desc">ข้อมูลภาษีและใบอนุญาตผู้รับเหมา</p>
              </div>
              <div class="settings-card-body">
                <div class="form-row">
                  <div class="form-group">
                    <label class="form-label">เลขประจำตัวผู้เสียภาษี</label>
                    <input type="text" class="form-input" value="${s.company.taxId}">
                  </div>
                  <div class="form-group">
                    <label class="form-label">เลขที่ใบอนุญาตผู้รับเหมา</label>
                    <input type="text" class="form-input" value="${s.company.license}">
                  </div>
                </div>
              </div>
              <div class="settings-card-footer">
                <button class="btn btn-primary" onclick="Toast.success('บันทึกแล้ว', 'ข้อมูลกฎหมายได้รับการอัปเดตแล้ว')">บันทึกการเปลี่ยนแปลง</button>
              </div>
            </div>
          </div>

          <!-- Section: Project Settings -->
          <div class="settings-content-section" id="setting-projects">
            <div class="settings-card">
              <div class="settings-card-header">
                <h3 class="settings-card-title">ค่าเริ่มต้นโครงการ</h3>
                <p class="settings-card-desc">กำหนดการตั้งค่าเริ่มต้นสำหรับโครงการใหม่</p>
              </div>
              <div class="settings-card-body">
                <div class="setting-row">
                  <div class="setting-info">
                    <div class="setting-name">สกุลเงินเริ่มต้น</div>
                    <div class="setting-desc">สกุลเงินที่ใช้สำหรับรายงานและงบประมาณทั้งหมด</div>
                  </div>
                  <div>
                    <select class="form-select" style="width: 150px;">
                      <option value="thb" selected>THB (฿)</option>
                      <option value="usd">USD ($)</option>
                      <option value="eur">EUR (€)</option>
                    </select>
                  </div>
                </div>
                <div class="setting-row">
                  <div class="setting-info">
                    <div class="setting-name">วันทำงาน</div>
                    <div class="setting-desc">วันที่นับเป็นวันทำงานในตารางโครงการ</div>
                  </div>
                  <div>
                    <select class="form-select" style="width: 150px;">
                      <option value="5">จันทร์ - ศุกร์ (5)</option>
                      <option value="6" selected>จันทร์ - เสาร์ (6)</option>
                      <option value="7">ทุกวัน (7)</option>
                    </select>
                  </div>
                </div>
                <div class="setting-row">
                  <div class="setting-info">
                    <div class="setting-name">ต้องการอนุมัติสำหรับคำสั่งเปลี่ยนแปลง (Change Orders)</div>
                    <div class="setting-desc">บังคับให้ต้องได้รับการอนุมัติจากผู้จัดการเมื่อมีการเปลี่ยนงบประมาณ</div>
                  </div>
                  <div>
                    <div class="toggle active" onclick="this.classList.toggle('active')"><div class="toggle-track"></div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Section: Notifications -->
          <div class="settings-content-section" id="setting-notifications">
            <div class="settings-card">
              <div class="settings-card-header">
                <h3 class="settings-card-title">ช่องทางการแจ้งเตือน</h3>
                <p class="settings-card-desc">เลือกวิธีที่คุณต้องการรับการแจ้งเตือน</p>
              </div>
              <div class="settings-card-body">
                <div class="setting-row">
                  <div class="setting-info">
                    <div class="setting-name">แจ้งเตือนทางอีเมล</div>
                    <div class="setting-desc">รับข้อมูลอัปเดตทางอีเมลโดยตรง</div>
                  </div>
                  <div>
                    <div class="toggle ${s.notificationPreferences.emailNotifications ? 'active' : ''}" onclick="this.classList.toggle('active')"><div class="toggle-track"></div></div>
                  </div>
                </div>
                <div class="setting-row">
                  <div class="setting-info">
                    <div class="setting-name">แจ้งเตือนแบบพุช (Push)</div>
                    <div class="setting-desc">รับการแจ้งเตือนบนเบราว์เซอร์หรือแอปมือถือ</div>
                  </div>
                  <div>
                    <div class="toggle ${s.notificationPreferences.pushNotifications ? 'active' : ''}" onclick="this.classList.toggle('active')"><div class="toggle-track"></div></div>
                  </div>
                </div>
                <div class="setting-row">
                  <div class="setting-info">
                    <div class="setting-name">แจ้งเตือน SMS</div>
                    <div class="setting-desc">รับการแจ้งเตือนเร่งด่วนผ่านข้อความมือถือ</div>
                  </div>
                  <div>
                    <div class="toggle ${s.notificationPreferences.smsNotifications ? 'active' : ''}" onclick="this.classList.toggle('active')"><div class="toggle-track"></div></div>
                  </div>
                </div>
              </div>
            </div>

            <div class="settings-card">
              <div class="settings-card-header">
                <h3 class="settings-card-title">เหตุการณ์การแจ้งเตือน</h3>
                <p class="settings-card-desc">เลือกเหตุการณ์ที่จะทำให้เกิดการแจ้งเตือน</p>
              </div>
              <div class="settings-card-body">
                <div class="setting-row">
                  <div class="setting-info"><div class="setting-name">เมื่อได้รับมอบหมายงาน</div></div>
                  <div><div class="toggle ${s.notificationPreferences.taskAssigned ? 'active' : ''}" onclick="this.classList.toggle('active')"><div class="toggle-track"></div></div></div>
                </div>
                <div class="setting-row">
                  <div class="setting-info"><div class="setting-name">เมื่องานเสร็จสิ้น</div></div>
                  <div><div class="toggle ${s.notificationPreferences.taskCompleted ? 'active' : ''}" onclick="this.classList.toggle('active')"><div class="toggle-track"></div></div></div>
                </div>
                <div class="setting-row">
                  <div class="setting-info"><div class="setting-name">เมื่อมีการขออนุมัติ</div></div>
                  <div><div class="toggle ${s.notificationPreferences.approvalRequested ? 'active' : ''}" onclick="this.classList.toggle('active')"><div class="toggle-track"></div></div></div>
                </div>
                <div class="setting-row">
                  <div class="setting-info"><div class="setting-name">เมื่อมีการแจ้งเตือนงบประมาณ</div></div>
                  <div><div class="toggle ${s.notificationPreferences.budgetAlerts ? 'active' : ''}" onclick="this.classList.toggle('active')"><div class="toggle-track"></div></div></div>
                </div>
                <div class="setting-row">
                  <div class="setting-info"><div class="setting-name">เมื่อมีการแจ้งเตือนความปลอดภัย</div></div>
                  <div><div class="toggle ${s.notificationPreferences.safetyAlerts ? 'active' : ''}" onclick="this.classList.toggle('active')"><div class="toggle-track"></div></div></div>
                </div>
              </div>
            </div>
          </div>

          <!-- Section: Appearance (Theme) -->
          <div class="settings-content-section" id="setting-appearance">
            <div class="settings-card">
              <div class="settings-card-header">
                <h3 class="settings-card-title">ลักษณะที่ปรากฏ</h3>
                <p class="settings-card-desc">ปรับแต่งธีมและสีของระบบ SiteHub</p>
              </div>
              <div class="settings-card-body">
                <div class="grid grid-cols-2 gap-4">
                  
                  <div class="card card-interactive text-center cursor-pointer" onclick="document.documentElement.setAttribute('data-theme', 'light'); localStorage.setItem('sitehub-theme', 'light'); App.toggleTheme(); App.toggleTheme();">
                    <div class="w-full h-32 bg-gray-100 rounded-lg mb-3 flex items-center justify-center border border-gray-200">
                      ${Icons.sun}
                    </div>
                    <div class="font-medium text-gray-900">ธีมสว่าง (Light)</div>
                  </div>

                  <div class="card card-interactive text-center cursor-pointer" onclick="document.documentElement.setAttribute('data-theme', 'dark'); localStorage.setItem('sitehub-theme', 'dark'); App.toggleTheme(); App.toggleTheme();">
                    <div class="w-full h-32 bg-gray-900 rounded-lg mb-3 flex items-center justify-center border border-gray-700 text-white">
                      ${Icons.moon}
                    </div>
                    <div class="font-medium text-gray-900">ธีมมืด (Dark)</div>
                  </div>
                  
                </div>
              </div>
            </div>
          </div>

          <!-- Section: Language -->
          <div class="settings-content-section" id="setting-language">
            <div class="settings-card">
              <div class="settings-card-header">
                <h3 class="settings-card-title">ภาษาและภูมิภาค</h3>
                <p class="settings-card-desc">ตั้งค่าภาษาและการแสดงผล</p>
              </div>
              <div class="settings-card-body">
                <div class="setting-row">
                  <div class="setting-info">
                    <div class="setting-name">ภาษาของระบบ</div>
                  </div>
                  <div>
                    <select class="form-select" style="width: 200px;" onchange="Toast.info('ภาษา', 'เปลี่ยนภาษาเรียบร้อยแล้ว')">
                      <option value="th" selected>ภาษาไทย (Thai)</option>
                      <option value="en">English (US)</option>
                    </select>
                  </div>
                </div>
                <div class="setting-row">
                  <div class="setting-info">
                    <div class="setting-name">รูปแบบวันที่</div>
                  </div>
                  <div>
                    <select class="form-select" style="width: 200px;">
                      <option value="dd-mm-yyyy" selected>วว/ดด/ปปปป (พ.ศ.)</option>
                      <option value="mm-dd-yyyy">ดด/วว/ปปปป</option>
                      <option value="yyyy-mm-dd">ปปปป-ดด-วว</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Section: User Management -->
          <div class="settings-content-section" id="setting-users">
            <div class="settings-card">
              <div class="settings-card-header flex justify-between items-center">
                <div>
                  <h3 class="settings-card-title">จัดการผู้ใช้งาน</h3>
                  <p class="settings-card-desc">จัดการการเข้าถึงระบบและสิทธิ์ของผู้ใช้</p>
                </div>
                <button class="btn btn-primary" onclick="Toast.success('เชิญผู้ใช้', 'กำลังเปิดแบบฟอร์มเชิญผู้ใช้งาน...')">${Icons.plus} เชิญสมาชิก</button>
              </div>
              
              <div class="table-container border-0 rounded-none">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>ผู้ใช้งาน</th>
                      <th>บทบาท</th>
                      <th>สถานะ</th>
                      <th>เข้าสู่ระบบล่าสุด</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    ${s.users.map(u => {
                      const roleClass = `user-role-${u.role.toLowerCase()}`;
                      return `
                        <tr>
                          <td>
                            <div class="flex items-center gap-3">
                              ${avatarHTML(u)}
                              <div>
                                <div class="font-medium text-gray-900">${u.name}</div>
                                <div class="text-xs text-gray-500">${u.email}</div>
                              </div>
                            </div>
                          </td>
                          <td><span class="user-role-badge ${roleClass}">${u.role}</span></td>
                          <td>${u.status === 'active' ? '<span class="badge badge-green">ใช้งานอยู่</span>' : '<span class="badge badge-gray">ถูกระงับ</span>'}</td>
                          <td class="text-xs text-gray-500">${u.lastLogin}</td>
                          <td class="text-right">
                            <button class="btn btn-icon btn-ghost btn-sm" onclick="Toast.info('ตัวเลือก', 'เปิดเมนูตัวเลือกผู้ใช้')">${Icons.moreVertical}</button>
                          </td>
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </div>
      </div>
    `;

    const navItems = container.querySelectorAll('.settings-nav-item');
    const sections = container.querySelectorAll('.settings-content-section');
    
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        navItems.forEach(n => n.classList.remove('active'));
        sections.forEach(s => s.classList.remove('active'));
        
        item.classList.add('active');
        const targetId = 'setting-' + item.dataset.setting;
        document.getElementById(targetId).classList.add('active');
      });
    });
  }

  return { render };
})();
