/* ============================================
   SiteHub — Schedule Page JS (Thai)
   ============================================ */

const Schedule = (() => {
  let currentDate = new Date(); // Start at current date

  const thaiMonths = [
    "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน",
    "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"
  ];

  const thaiDays = ["อา.", "จ.", "อ.", "พ.", "พฤ.", "ศ.", "ส."];

  function render(container) {
    container.innerHTML = `
      <div class="page-header">
        <div class="page-header-left">
          <h1 class="page-title">ตารางงาน (Schedule)</h1>
          <p class="page-subtitle">ดูปฏิทินงานและกำหนดส่งของทุกโครงการ</p>
        </div>
        <div class="page-header-actions">
          <button class="btn btn-primary" onclick="Toast.success('เพิ่มงาน', 'เปิดหน้าต่างสร้างงานใหม่...')">
            ${Icons.plus} เพิ่มงาน
          </button>
        </div>
      </div>

      <div class="calendar-container stagger-1">
        <div class="calendar-header">
          <button class="btn btn-secondary btn-sm" onclick="Schedule.goToToday()">วันนี้</button>
          <div class="calendar-nav">
            <button class="calendar-nav-btn" onclick="Schedule.prevMonth()">${Icons.chevronLeft}</button>
            <div class="calendar-title" id="calendar-title"></div>
            <button class="calendar-nav-btn" onclick="Schedule.nextMonth()">${Icons.chevronRight}</button>
          </div>
          <div></div> <!-- Spacer -->
        </div>
        
        <div class="calendar-days-header">
          ${thaiDays.map(d => `<div class="calendar-day-name">${d}</div>`).join('')}
        </div>
        
        <div class="calendar-grid" id="calendar-grid">
          <!-- Calendar cells will be injected here -->
        </div>
      </div>
    `;

    renderCalendar();
  }

  function renderCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // Set Title
    document.getElementById('calendar-title').innerText = `${thaiMonths[month]} ${year + 543}`; // Convert to Buddhist Era

    // Calculate days
    const firstDay = new Date(year, month, 1).getDay(); // 0-6 (Sun-Sat)
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const grid = document.getElementById('calendar-grid');
    let html = '';

    const today = new Date();
    const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;

    // Previous month padding
    for (let i = 0; i < firstDay; i++) {
      const dayNum = daysInPrevMonth - firstDay + i + 1;
      const dateStr = formatDateStr(year, month - 1, dayNum);
      html += createCellHTML(dayNum, true, false, getTasksForDate(dateStr));
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      const isToday = isCurrentMonth && today.getDate() === i;
      const dateStr = formatDateStr(year, month, i);
      html += createCellHTML(i, false, isToday, getTasksForDate(dateStr));
    }

    // Next month padding (to complete the 35 or 42 grid cells)
    const totalCells = firstDay + daysInMonth;
    const remainingCells = (Math.ceil(totalCells / 7) * 7) - totalCells;
    
    for (let i = 1; i <= remainingCells; i++) {
      const dateStr = formatDateStr(year, month + 1, i);
      html += createCellHTML(i, true, false, getTasksForDate(dateStr));
    }

    grid.innerHTML = html;
  }

  function formatDateStr(year, month, day) {
    const d = new Date(year, month, day);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function getTasksForDate(dateStr) {
    return SiteHubData.tasks.filter(t => t.dueDate === dateStr);
  }

  function createCellHTML(dayNum, isOtherMonth, isToday, tasks) {
    const classes = ['calendar-cell'];
    if (isOtherMonth) classes.push('other-month');
    if (isToday) classes.push('today');

    return `
      <div class="${classes.join(' ')}">
        <div class="calendar-date">${dayNum}</div>
        <div class="calendar-tasks">
          ${tasks.map(t => {
            const priorityClass = `task-chip-${t.priority}`;
            return `<div class="calendar-task-chip ${priorityClass}" onclick="Schedule.showTaskDetails('${t.id}')" title="${t.title}">${t.title}</div>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  function prevMonth() {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
  }

  function nextMonth() {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
  }

  function goToToday() {
    currentDate = new Date();
    renderCalendar();
  }

  function showTaskDetails(taskId) {
    const task = SiteHubData.tasks.find(t => t.id === taskId);
    if (!task) return;

    const project = SiteHubData.getProjectById(task.projectId);
    
    // Priority translation map
    const prioMap = { 'critical': 'วิกฤต', 'high': 'สูง', 'medium': 'ปานกลาง', 'low': 'ต่ำ' };
    const statusMap = { 'completed': 'เสร็จสิ้น', 'in-progress': 'กำลังดำเนินการ', 'pending': 'รอดำเนินการ', 'in-review': 'รอตรวจสอบ' };

    const content = `
      <div class="mb-4">
        <div class="text-sm text-gray-500 mb-1">โครงการ (Project)</div>
        <div class="font-medium text-gray-900 flex items-center gap-2">
          ${project ? project.image + ' ' + project.name : 'ไม่ระบุ'}
        </div>
      </div>
      <div class="mb-4">
        <div class="text-sm text-gray-500 mb-1">รายละเอียดงาน (Task Details)</div>
        <div class="text-gray-900">${task.title}</div>
      </div>
      <div class="grid grid-cols-2 gap-4 mb-4">
        <div>
          <div class="text-sm text-gray-500 mb-1">ผู้รับผิดชอบ (Assignee)</div>
          <div class="flex items-center gap-2">
            ${avatarHTML(task.assignee, 'sm')}
            <span class="text-sm text-gray-900">${task.assignee.name}</span>
          </div>
        </div>
        <div>
          <div class="text-sm text-gray-500 mb-1">กำหนดส่ง (Due Date)</div>
          <div class="text-sm text-gray-900">${formatDate(task.dueDate)}</div>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-4">
        <div>
          <div class="text-sm text-gray-500 mb-1">ความสำคัญ (Priority)</div>
          <span class="badge ${task.priority === 'critical' ? 'badge-red' : task.priority === 'high' ? 'badge-amber' : 'badge-blue'}">${prioMap[task.priority] || task.priority}</span>
        </div>
        <div>
          <div class="text-sm text-gray-500 mb-1">สถานะ (Status)</div>
          <span class="badge ${task.status === 'completed' ? 'badge-green' : 'badge-amber'}">${statusMap[task.status] || task.status}</span>
        </div>
      </div>
    `;

    Modal.open({
      title: 'รายละเอียดงาน',
      content: content,
      footer: `
        <button class="btn btn-secondary" onclick="Modal.close()">ปิด</button>
        <button class="btn btn-primary" onclick="Toast.success('อัพเดท', 'กำลังเปิดหน้าแก้ไขงาน...'); Modal.close();">แก้ไขงาน</button>
      `
    });
  }

  // Export functions to global scope for HTML inline handlers
  window.Schedule = { render, prevMonth, nextMonth, goToToday, showTaskDetails };
  
  return { render };
})();
