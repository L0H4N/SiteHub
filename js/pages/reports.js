/* ============================================
   SiteHub — Reports Page JS (Thai)
   ============================================ */

const Reports = (() => {

  let chartInstances = {};

  function render(container) {
    container.innerHTML = `
      <div class="page-header">
        <div class="page-header-left">
          <h1 class="page-title">รายงานและการวิเคราะห์</h1>
          <p class="page-subtitle">ข้อมูลเชิงลึกและการวิเคราะห์สำหรับทุกโครงการก่อสร้าง</p>
        </div>
      </div>

      <div class="reports-layout stagger-1">
        
        <!-- Sidebar Nav -->
        <div class="reports-sidebar">
          <div class="reports-nav-title">หมวดหมู่</div>
          <div class="reports-nav">
            <div class="reports-nav-item active" data-report="charts">
              ${Icons.pieChart} ภาพรวมกราฟ
            </div>
            <div class="reports-nav-item" data-report="progress">
              ${Icons.activity} ความก้าวหน้า
            </div>
            <div class="reports-nav-item" data-report="budget">
              ${Icons.dollarSign} งบประมาณ
            </div>
            <div class="reports-nav-item" data-report="safety">
              ${Icons.shield} ความปลอดภัย
            </div>
            <div class="reports-nav-item" data-report="productivity">
              ${Icons.trendingUp} ประสิทธิภาพ
            </div>
            <div class="reports-nav-item" data-report="materials">
              ${Icons.package} วัสดุคงคลัง
            </div>
          </div>
        </div>

        <!-- Content Area -->
        <div class="reports-main">
          
          <!-- Section: Charts -->
          <div class="reports-content-section active" id="report-charts">
            <div class="report-header">
              <div>
                <h2 class="report-title">ภาพรวมกราฟ</h2>
                <p class="report-desc">สรุปตัวชี้วัดสำคัญในรูปแบบกราฟิก</p>
              </div>
              <button class="btn btn-primary" onclick="Toast.success('ส่งออก', 'กำลังดาวน์โหลดรายงาน PDF...')">${Icons.download} ดาวน์โหลด PDF</button>
            </div>
            
            <div class="grid-cols-2">
              <div class="card mb-6">
                <h3 class="card-title mb-4">การใช้งบประมาณรายโครงการ</h3>
                <div class="chart-container" style="height: 300px;">
                  <canvas id="r-budgetChart"></canvas>
                </div>
              </div>
              <div class="card mb-6">
                <h3 class="card-title mb-4">แนวโน้มอุบัติเหตุ</h3>
                <div class="chart-container" style="height: 300px;">
                  <canvas id="r-safetyChart"></canvas>
                </div>
              </div>
              <div class="card mb-6" style="grid-column: span 2;">
                <h3 class="card-title mb-4">การใช้วัสดุ เทียบกับ การจัดสรร</h3>
                <div class="chart-container" style="height: 300px;">
                  <canvas id="r-materialsChart"></canvas>
                </div>
              </div>
            </div>
          </div>

          <!-- Section: Progress -->
          <div class="reports-content-section" id="report-progress">
            <div class="report-header">
              <div>
                <h2 class="report-title">ความก้าวหน้าโครงการ</h2>
                <p class="report-desc">สถานะและตารางเวลาสำหรับโครงการที่ดำเนินการอยู่ทั้งหมด</p>
              </div>
              <button class="btn btn-secondary" onclick="Toast.success('ส่งออก', 'กำลังส่งออกเป็น CSV...')">${Icons.download} ส่งออก CSV</button>
            </div>
            
            <div class="card">
              <div class="table-container">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>โครงการ</th>
                      <th>วันที่เริ่ม</th>
                      <th>เป้าหมายสิ้นสุด</th>
                      <th>ความคืบหน้า</th>
                      <th>สถานะ</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${SiteHubData.projects.map(p => `
                      <tr>
                        <td class="font-medium text-gray-900">${p.name}</td>
                        <td>${formatDate(p.startDate)}</td>
                        <td>${formatDate(p.endDate)}</td>
                        <td>
                          <div class="flex items-center gap-2">
                            <div class="progress-bar progress-bar-sm" style="width: 80px;">
                              <div class="progress-bar-fill ${p.progress > 80 ? 'green' : p.progress < 30 ? 'amber' : 'blue'}" style="width: ${p.progress}%"></div>
                            </div>
                            <span class="text-sm">${p.progress}%</span>
                          </div>
                        </td>
                        <td>${statusBadge(p.status)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <!-- Section: Budget -->
          <div class="reports-content-section" id="report-budget">
            <div class="report-header">
              <div>
                <h2 class="report-title">วิเคราะห์งบประมาณ</h2>
                <p class="report-desc">รายละเอียดการจัดสรรงบและการใช้จ่าย</p>
              </div>
              <button class="btn btn-primary" onclick="Toast.success('ส่งออก', 'กำลังดาวน์โหลดรายงานการเงิน PDF...')">${Icons.download} ดาวน์โหลด PDF</button>
            </div>
            
            <div class="card">
              <div class="table-container">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>โครงการ</th>
                      <th>งบประมาณรวม</th>
                      <th>ใช้ไป</th>
                      <th>คงเหลือ</th>
                      <th>สัดส่วน</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${SiteHubData.budgets.map(b => {
                      const util = (b.spent / b.totalBudget) * 100;
                      return `
                        <tr>
                          <td class="font-medium text-gray-900">${b.projectName}</td>
                          <td>${SiteHubData.formatCurrency(b.totalBudget)}</td>
                          <td>${SiteHubData.formatCurrency(b.spent)}</td>
                          <td>${SiteHubData.formatCurrency(b.remaining)}</td>
                          <td>
                            <div class="flex items-center gap-2">
                              <span class="badge ${util > 90 ? 'badge-red' : util > 75 ? 'badge-amber' : 'badge-green'}">${util.toFixed(1)}%</span>
                            </div>
                          </td>
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <!-- Section: Safety -->
          <div class="reports-content-section" id="report-safety">
            <div class="report-header">
              <div>
                <h2 class="report-title">บันทึกความปลอดภัย</h2>
                <p class="report-desc">การติดตามอุบัติเหตุและข้อมูลด้านความปลอดภัย</p>
              </div>
              <button class="btn btn-secondary" onclick="Toast.success('ส่งออก', 'กำลังส่งออก PDF...')">${Icons.download} ส่งออก</button>
            </div>
            
            <div class="card mb-6 text-center" style="padding: var(--space-8);">
              <div class="text-5xl font-bold text-success mb-2">142</div>
              <div class="text-gray-500 font-medium">จำนวนวันต่อเนื่องที่ปราศจากอุบัติเหตุร้ายแรง</div>
            </div>
            
            <div class="card">
              <h3 class="card-title mb-4">รายงานความปลอดภัยล่าสุด</h3>
              <div class="table-container">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>หัวข้อรายงาน</th>
                      <th>โครงการ</th>
                      <th>วันที่</th>
                      <th>ผู้เขียน</th>
                      <th>สถานะ</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${SiteHubData.reports.filter(r => r.type === 'safety').map(r => `
                      <tr>
                        <td>
                          <div class="flex items-center gap-2">
                            <span class="text-danger">${Icons.shield}</span>
                            <span class="font-medium text-gray-900">${r.title}</span>
                          </div>
                        </td>
                        <td>${r.project}</td>
                        <td>${formatDate(r.date)}</td>
                        <td>${r.author}</td>
                        <td>${statusBadge(r.status)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <!-- Section: Productivity -->
          <div class="reports-content-section" id="report-productivity">
             <div class="report-header">
              <div>
                <h2 class="report-title">วิเคราะห์ประสิทธิภาพ</h2>
                <p class="report-desc">ประสิทธิภาพการทำงานและการบรรลุเป้าหมายรายวัน</p>
              </div>
              <button class="btn btn-primary" onclick="Toast.success('ส่งออก', 'กำลังดาวน์โหลดรายงาน PDF...')">${Icons.download} ดาวน์โหลด PDF</button>
            </div>
            <div class="card">
              <div class="chart-container" style="height: 350px;">
                <canvas id="r-productivityChart"></canvas>
              </div>
            </div>
          </div>

          <!-- Section: Materials -->
          <div class="reports-content-section" id="report-materials">
            <div class="report-header">
              <div>
                <h2 class="report-title">สินค้าและวัสดุคงคลัง</h2>
                <p class="report-desc">ยอดคงเหลือในสต็อกและการจัดสรรวัสดุ</p>
              </div>
              <button class="btn btn-secondary" onclick="Toast.success('ส่งออก', 'กำลังส่งออก CSV...')">${Icons.download} ส่งออก CSV</button>
            </div>
            
            <div class="card">
              <div class="table-container">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>วัสดุ</th>
                      <th>หมวดหมู่</th>
                      <th>ในสต็อก</th>
                      <th>จัดสรรแล้ว</th>
                      <th>พร้อมใช้</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${SiteHubData.materials.map(m => `
                      <tr>
                        <td class="font-medium text-gray-900">${m.name}</td>
                        <td><span class="badge badge-gray">${m.category}</span></td>
                        <td>${SiteHubData.formatNumber(m.inStock)} ${m.unit}</td>
                        <td>${SiteHubData.formatNumber(m.allocated)} ${m.unit}</td>
                        <td class="${(m.inStock - m.allocated) < m.inStock * 0.2 ? 'text-danger font-semibold' : 'text-success'}">
                          ${SiteHubData.formatNumber(m.inStock - m.allocated)} ${m.unit}
                        </td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </div>
      </div>
    `;

    const navItems = container.querySelectorAll('.reports-nav-item');
    const sections = container.querySelectorAll('.reports-content-section');
    
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        navItems.forEach(n => n.classList.remove('active'));
        sections.forEach(s => s.classList.remove('active'));
        
        item.classList.add('active');
        const targetId = 'report-' + item.dataset.report;
        document.getElementById(targetId).classList.add('active');
        
        if (item.dataset.report === 'charts') {
          setTimeout(initCharts, 100);
        } else if (item.dataset.report === 'productivity') {
          setTimeout(initProductivityChart, 100);
        }
      });
    });

    setTimeout(initCharts, 100);
  }

  function initCharts() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#9ca3af' : '#6b7280';
    const gridColor = isDark ? '#374151' : '#f3f4f6';
    
    Chart.defaults.color = textColor;
    Chart.defaults.font.family = "'Inter', 'Sarabun', sans-serif";

    // 1. Budget Chart
    const budgetCtx = document.getElementById('r-budgetChart');
    if (budgetCtx) {
      if (chartInstances['budget']) chartInstances['budget'].destroy();
      const d = SiteHubData.chartData.budgetByProject;
      chartInstances['budget'] = new Chart(budgetCtx, {
        type: 'bar',
        data: {
          labels: d.labels,
          datasets: [
            { label: 'งบประมาณ (ล้าน)', data: d.budget, backgroundColor: 'rgba(229, 231, 235, 0.5)', borderRadius: 4 },
            { label: 'ใช้ไป (ล้าน)', data: d.spent, backgroundColor: '#3b82f6', borderRadius: 4 }
          ]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          scales: {
            x: { grid: { display: false } },
            y: { grid: { color: gridColor, drawBorder: false } }
          }
        }
      });
    }

    // 2. Safety Chart
    const safetyCtx = document.getElementById('r-safetyChart');
    if (safetyCtx) {
      if (chartInstances['safety']) chartInstances['safety'].destroy();
      const d = SiteHubData.chartData.safetyIncidents;
      chartInstances['safety'] = new Chart(safetyCtx, {
        type: 'line',
        data: {
          labels: d.labels,
          datasets: [
            { label: 'เหตุการณ์เกือบเกิดอุบัติเหตุ', data: d.datasets[0].data, borderColor: '#f59e0b', tension: 0.3 },
            { label: 'บาดเจ็บเล็กน้อย', data: d.datasets[1].data, borderColor: '#3b82f6', tension: 0.3 },
            { label: 'บาดเจ็บรุนแรง', data: d.datasets[2].data, borderColor: '#ef4444', tension: 0.3 }
          ]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          scales: {
            x: { grid: { display: false } },
            y: { grid: { color: gridColor }, beginAtZero: true, ticks: { stepSize: 1 } }
          }
        }
      });
    }

    // 3. Materials Chart
    const matCtx = document.getElementById('r-materialsChart');
    if (matCtx) {
      if (chartInstances['mat']) chartInstances['mat'].destroy();
      const d = SiteHubData.chartData.materialUsage;
      chartInstances['mat'] = new Chart(matCtx, {
        type: 'bar',
        data: {
          labels: d.labels,
          datasets: [
            { label: 'จัดสรรแล้ว (%)', data: d.allocated, backgroundColor: '#e5e7eb' },
            { label: 'ใช้ไป (%)', data: d.used, backgroundColor: '#10b981' }
          ]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          scales: {
            x: { grid: { display: false } },
            y: { grid: { color: gridColor }, max: 100 }
          }
        }
      });
    }
  }

  function initProductivityChart() {
    const prodCtx = document.getElementById('r-productivityChart');
    if (prodCtx) {
      if (chartInstances['prod']) chartInstances['prod'].destroy();
      const d = SiteHubData.chartData.productivityIndex;
      chartInstances['prod'] = new Chart(prodCtx, {
        type: 'line',
        data: {
          labels: d.labels,
          datasets: [{
            label: 'ดัชนีประสิทธิภาพ (%)',
            data: d.data,
            borderColor: '#8b5cf6',
            backgroundColor: 'rgba(139, 92, 246, 0.1)',
            fill: true,
            tension: 0.4
          }]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          scales: {
            y: { min: 60, max: 100 }
          }
        }
      });
    }
  }

  return { render };
})();
