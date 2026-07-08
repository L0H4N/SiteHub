/* ============================================
   SiteHub — Dashboard Page JS (Project-Scoped)
   ============================================ */

const Dashboard = (() => {

  let projectChartInstance = null;

  function render(container) {
    const project = SiteHubData.getActiveProject();
    if (!project) return;

    const tasks = SiteHubData.getTasksByProject(project.id);
    const completedTasks = tasks.filter(t => t.status === 'completed').length;
    const taskProgress = tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;

    container.innerHTML = `
      <div class="page-header animate-fade-in-up">
        <div class="page-header-left">
          <h1 class="page-title">ภาพรวมโครงการ</h1>
          <p class="page-subtitle">อัปเดตสถานะล่าสุดของโครงการ ${project.name}</p>
        </div>
        <div class="page-header-actions">
          <button class="btn btn-secondary" onclick="Toast.info('ส่งออก', 'กำลังสร้างรายงานภาพรวม...')">
            ${Icons.download} ส่งออกรายงาน
          </button>
          <button class="btn btn-primary" onclick="Router.navigate('projects')">
            ${Icons.plus} มอบหมายงาน
          </button>
        </div>
      </div>

      <!-- KPI Cards -->
      <div class="grid-cols-4 stagger-1 mb-6">
        <div class="kpi-card">
          <div class="kpi-icon" style="color: var(--color-primary); background: var(--color-primary-50);">${Icons.barChart}</div>
          <div class="kpi-label">ความคืบหน้าโครงการ</div>
          <div class="kpi-value">${project.progress}%</div>
          <div class="kpi-trend trend-up"><span>${Icons.trendingUp}</span> +5% สัปดาห์นี้</div>
        </div>

        <div class="kpi-card">
          <div class="kpi-icon" style="color: var(--color-warning); background: var(--color-warning-bg);">${Icons.dollarSign}</div>
          <div class="kpi-label">งบประมาณที่ใช้ไป</div>
          <div class="kpi-value">${SiteHubData.formatCurrency(project.spent)}</div>
          <div class="kpi-trend trend-down">จากทั้งหมด ${SiteHubData.formatCurrency(project.budget)}</div>
        </div>

        <div class="kpi-card">
          <div class="kpi-icon" style="color: var(--color-info); background: var(--color-info-bg);">${Icons.clipboard}</div>
          <div class="kpi-label">ความคืบหน้างาน</div>
          <div class="kpi-value">${completedTasks}/${tasks.length}</div>
          <div class="kpi-trend trend-up"><span>${Icons.trendingUp}</span> ${taskProgress}% สำเร็จแล้ว</div>
        </div>

        <div class="kpi-card">
          <div class="kpi-icon" style="color: var(--color-success); background: var(--color-success-bg);">${Icons.shield}</div>
          <div class="kpi-label">ความปลอดภัย</div>
          <div class="kpi-value">100%</div>
          <div class="kpi-trend trend-neutral"><span>${Icons.activity}</span> ไม่มีอุบัติเหตุ 45 วัน</div>
        </div>
      </div>

      <div class="grid-cols-3 stagger-2">
        <!-- Progress Wheel -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">ความคืบหน้า</h3>
          </div>
          <div style="padding: var(--space-6) 0; display: flex; align-items: center; justify-content: center;">
            <div class="progress-wheel">
              <svg class="progress-wheel-svg" viewBox="0 0 120 120">
                <!-- Background circle -->
                <circle cx="60" cy="60" r="54" fill="none" stroke="var(--color-gray-200)" stroke-width="8"></circle>
                <!-- Progress circle -->
                <circle class="progress-wheel-circle" cx="60" cy="60" r="54" fill="none" stroke="var(--color-primary)" stroke-width="8" stroke-dasharray="${339.29}" stroke-dashoffset="${339.29 * (100 - project.progress) / 100}" stroke-linecap="round"></circle>
              </svg>
              <div class="progress-wheel-center">
                <div class="progress-wheel-value">${project.progress}%</div>
                <div class="progress-wheel-label">สำเร็จ</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Main Chart -->
        <div class="card" style="grid-column: span 2;">
          <div class="card-header">
            <h3 class="card-title">ความคืบหน้างบประมาณและผลงาน</h3>
            <div class="card-actions">
              <select class="form-select" style="padding:4px 28px 4px 12px; height:32px; font-size:12px;">
                <option>รายเดือน</option>
                <option>รายไตรมาส</option>
              </select>
            </div>
          </div>
          <div class="chart-container" style="height: 300px;">
            <canvas id="project-main-chart"></canvas>
          </div>
        </div>

        <!-- Recent Tasks -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">งานที่ต้องทำล่าสุด</h3>
            <button class="btn btn-icon btn-ghost btn-sm" onclick="Router.navigate('projects')">${Icons.moreHorizontal}</button>
          </div>
          <div class="task-list">
            ${tasks.slice(0, 4).map(t => `
              <div class="task-item ${t.status === 'completed' ? 'completed' : ''}">
                <div class="task-checkbox ${t.status === 'completed' ? 'checked' : ''}" onclick="this.classList.toggle('checked'); this.closest('.task-item').classList.toggle('completed');">
                  ${Icons.check}
                </div>
                <div class="task-info">
                  <div class="task-title">${t.title}</div>
                  <div class="task-meta">กำหนดส่ง: ${formatDate(t.dueDate)}</div>
                </div>
              </div>
            `).join('')}
            ${tasks.length === 0 ? '<p class="text-sm text-gray-500">ยังไม่มีงานในโครงการนี้</p>' : ''}
          </div>
          ${tasks.length > 4 ? `
            <button class="btn btn-secondary w-full mt-4" onclick="Router.navigate('projects')">ดูงานทั้งหมด</button>
          ` : ''}
        </div>
      </div>
    `;

    setTimeout(initChart, 100);
  }

  function initChart() {
    const ctx = document.getElementById('project-main-chart');
    if (ctx) {
      if (projectChartInstance) projectChartInstance.destroy();
      
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const textColor = isDark ? '#9ca3af' : '#6b7280';
      const gridColor = isDark ? '#374151' : '#f3f4f6';
      
      Chart.defaults.color = textColor;
      Chart.defaults.font.family = "'Inter', 'Sarabun', sans-serif";

      projectChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
          labels: ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.'],
          datasets: [
            {
              label: 'แผนงาน (%)',
              data: [10, 25, 40, 55, 75, 90],
              borderColor: '#94a3b8',
              borderDash: [5, 5],
              tension: 0.3
            },
            {
              label: 'ผลงานจริง (%)',
              data: [8, 22, 45, 50, 70, 85],
              borderColor: '#6366f1',
              backgroundColor: 'rgba(99, 102, 241, 0.1)',
              fill: true,
              tension: 0.3
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: { grid: { display: false } },
            y: { grid: { color: gridColor }, max: 100 }
          }
        }
      });
    }
  }

  return { render };
})();
