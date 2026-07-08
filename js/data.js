/* ============================================
   SiteHub — Global Data Store (Thai)
   ============================================ */

const SiteHubData = (() => {

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('th-TH', { style: 'currency', currency: 'THB', maximumFractionDigits: 0 }).format(val);
  };

  const formatNumber = (val) => {
    return new Intl.NumberFormat('th-TH').format(val);
  };

  const currentYear = new Date().getFullYear();

  /* ── 1. Projects ── */
  const projects = [
    {
      id: 'p1',
      name: 'อาคารพาณิชย์ Skyline Plaza',
      client: 'บริษัท เอพิก ดีเวลลอปเมนท์ จำกัด',
      location: 'ปทุมวัน, กรุงเทพมหานคร',
      status: 'active',
      progress: 68,
      budget: 850000000,
      spent: 590000000,
      startDate: `${currentYear}-01-15`,
      endDate: `${currentYear+1}-06-30`,
      manager: 'สมชาย รักดี',
      managerInitials: 'สช',
      category: 'อาคารพาณิชย์',
      priority: 'high',
      description: 'โครงการก่อสร้างห้างสรรพสินค้า 4 ชั้น พร้อมที่จอดรถใต้ดิน 2 ชั้น พื้นที่ใช้สอยรวม 45,000 ตารางเมตร ตั้งอยู่ใจกลางเมืองติดสถานีรถไฟฟ้า',
      image: '🏢',
      team: [
        { name: 'สมชาย รักดี', role: 'ผู้จัดการโครงการ', department: 'บริหาร', email: 'somchai@epic.com', initials: 'สช' },
        { name: 'วิชัย ช่างก่อ', role: 'หัวหน้าวิศวกร', department: 'วิศวกรรม', email: 'wichai@epic.com', initials: 'วช' },
        { name: 'สุดาพร งานดี', role: 'สถาปนิก', department: 'ออกแบบ', email: 'sudaporn@epic.com', initials: 'สด' }
      ]
    },
    {
      id: 'p2',
      name: 'คอนโดมิเนียม Riverside',
      client: 'เดอะ แกรนด์ เอสเตท',
      location: 'คลองสาน, กรุงเทพมหานคร',
      status: 'active',
      progress: 34,
      budget: 1200000000,
      spent: 420000000,
      startDate: `${currentYear}-04-01`,
      endDate: `${currentYear+2}-12-15`,
      manager: 'เอกรัฐ มั่นคง',
      managerInitials: 'อก',
      category: 'ที่อยู่อาศัย',
      priority: 'critical',
      description: 'คอนโดมิเนียมหรู 45 ชั้น ริมแม่น้ำเจ้าพระยา จำนวน 680 ยูนิต พร้อมส่วนกลางครบครันและท่าเรือส่วนตัว',
      image: '🏗️',
      team: [
        { name: 'เอกรัฐ มั่นคง', role: 'ผู้จัดการโครงการ', department: 'บริหาร', email: 'ekarat@grand.com', initials: 'อก' },
        { name: 'ณัฐพล สายไฟ', role: 'วิศวกรไฟฟ้า', department: 'วิศวกรรม', email: 'nattapon@grand.com', initials: 'ณพ' }
      ]
    },
    {
      id: 'p3',
      name: 'ปรับปรุงอาคารสำนักงาน TechHub',
      client: 'Tech Innovators Co.',
      location: 'ห้วยขวาง, กรุงเทพมหานคร',
      status: 'active',
      progress: 89,
      budget: 45000000,
      spent: 41000000,
      startDate: `${currentYear}-06-10`,
      endDate: `${currentYear}-10-31`,
      manager: 'พิมประภา ใจเย็น',
      managerInitials: 'พม',
      category: 'ปรับปรุง',
      priority: 'medium',
      description: 'ปรับปรุงพื้นที่สำนักงานภายใน 3 ชั้น เป็นรูปแบบ Open Plan พร้อมอัปเกรดระบบเครือข่ายและระบบปรับอากาศทั้งหมด',
      image: '🔨',
      team: [
        { name: 'พิมประภา ใจเย็น', role: 'ผู้จัดการโครงการ', department: 'บริหาร', email: 'pim@tech.com', initials: 'พม' }
      ]
    },
    {
      id: 'p4',
      name: 'ศูนย์การแพทย์ตะวันออก',
      client: 'เครือโรงพยาบาลสุขภาพดี',
      location: 'บางนา, กรุงเทพมหานคร',
      status: 'planning',
      progress: 5,
      budget: 2500000000,
      spent: 12500000,
      startDate: `${currentYear}-11-01`,
      endDate: `${currentYear+3}-05-01`,
      manager: 'กิตติ ทนทาน',
      managerInitials: 'กต',
      category: 'สถานพยาบาล',
      priority: 'high',
      description: 'อาคารศูนย์การแพทย์เฉพาะทาง 8 ชั้น พร้อมลานจอดเฮลิคอปเตอร์ดาดฟ้า รองรับผู้ป่วย 400 เตียง',
      image: '🏥',
      team: []
    },
    {
      id: 'p5',
      name: 'โรงงานผลิตชิ้นส่วน AutoParts',
      client: 'บริษัท เจแปน ออโต้ จำกัด',
      location: 'ระยอง',
      status: 'completed',
      progress: 100,
      budget: 320000000,
      spent: 315000000,
      startDate: `${currentYear-1}-02-15`,
      endDate: `${currentYear}-01-20`,
      manager: 'สุรศักดิ์ เหล็กกล้า',
      managerInitials: 'สร',
      category: 'อุตสาหกรรม',
      priority: 'medium',
      description: 'โรงงานผลิตชิ้นส่วนยานยนต์ ครอบคลุมพื้นที่ 20 ไร่ พร้อมโกดังสินค้าระบบอัตโนมัติ',
      image: '🏭',
      team: []
    }
  ];

  /* ── 2. Tasks ── */
  const tasks = [
    { id: 't1', projectId: 'p1', title: 'ตรวจสอบงานฐานรากเสาเข็มโซน A', assignee: { name: 'วิชัย ช่างก่อ', initials: 'วช' }, dueDate: `${currentYear}-07-15`, priority: 'critical', status: 'in-progress' },
    { id: 't2', projectId: 'p1', title: 'อนุมัติแบบโครงสร้างหลังคา', assignee: { name: 'สมชาย รักดี', initials: 'สช' }, dueDate: `${currentYear}-07-18`, priority: 'high', status: 'pending' },
    { id: 't3', projectId: 'p2', title: 'เทคอนกรีตพื้นชั้น 12', assignee: { name: 'ณัฐพล สายไฟ', initials: 'ณพ' }, dueDate: `${currentYear}-07-20`, priority: 'high', status: 'in-progress' },
    { id: 't4', projectId: 'p2', title: 'ตรวจสอบความปลอดภัยระบบท่อลิฟต์', assignee: { name: 'เอกรัฐ มั่นคง', initials: 'อก' }, dueDate: `${currentYear}-07-22`, priority: 'critical', status: 'pending' },
    { id: 't5', projectId: 'p3', title: 'ติดตั้งระบบไฟแสงสว่างชั้น 2', assignee: { name: 'พิมประภา ใจเย็น', initials: 'พม' }, dueDate: `${currentYear}-07-10`, priority: 'medium', status: 'completed' },
    { id: 't6', projectId: 'p3', title: 'ทดสอบระบบปรับอากาศ (Commissioning)', assignee: { name: 'พิมประภา ใจเย็น', initials: 'พม' }, dueDate: `${currentYear}-07-25`, priority: 'high', status: 'in-review' }
  ];

  /* ── 3. Documents ── */
  const documents = [
    { id: 'd1', projectId: 'p1', name: 'แบบสถาปัตยกรรม_v2.pdf', type: 'drawing', size: '24 MB', format: 'PDF', status: 'approved', uploader: 'สุดาพร งานดี', date: `${currentYear}-05-12` },
    { id: 'd2', projectId: 'p1', name: 'แบบโครงสร้าง_ฐานราก.dwg', type: 'drawing', size: '156 MB', format: 'DWG', status: 'in-review', uploader: 'วิชัย ช่างก่อ', date: `${currentYear}-06-20` },
    { id: 'd3', projectId: 'p2', name: 'รายงานผลกระทบสิ่งแวดล้อม_EIA.pdf', type: 'report', size: '12 MB', format: 'PDF', status: 'approved', uploader: 'เอกรัฐ มั่นคง', date: `${currentYear}-02-15` },
    { id: 'd4', projectId: 'p3', name: 'ผังระบบไฟฟ้า_ชั้น3.png', type: 'image', size: '4 MB', format: 'PNG', status: 'approved', uploader: 'พิมประภา ใจเย็น', date: `${currentYear}-06-01` }
  ];

  /* ── 4. Notifications ── */
  const notifications = [
    { id: 'n1', type: 'task', message: 'คุณได้รับมอบหมายงานใหม่: ตรวจสอบความปลอดภัย', time: '10 นาทีที่แล้ว', read: false, icon: 'shield', color: 'red' },
    { id: 'n2', type: 'document', message: 'สุดาพร อัปโหลด แบบสถาปัตยกรรม_v3.pdf', time: '1 ชั่วโมงที่แล้ว', read: false, icon: 'file', color: 'blue' },
    { id: 'n3', type: 'approval', message: 'คำขอสั่งซื้อเหล็กเส้น (PO-203) รอการอนุมัติ', time: '3 ชั่วโมงที่แล้ว', read: true, icon: 'clipboard', color: 'amber' },
    { id: 'n4', type: 'budget', message: 'แจ้งเตือน: โครงการ P3 งบประมาณถูกใช้ไปแล้ว 91%', time: 'เมื่อวานนี้', read: true, icon: 'dollar', color: 'red' },
    { id: 'n5', type: 'system', message: 'ระบบอัปเดตเวอร์ชัน 2.4.1 สำเร็จ', time: '2 วันที่แล้ว', read: true, icon: 'check', color: 'green' }
  ];

  /* ── 5. Activities ── */
  const activities = [
    { user: { name: 'วิชัย ช่างก่อ' }, action: 'อนุมัติการสั่งซื้อ', target: 'ปูนซีเมนต์ 500 ตัน', time: '2 ชั่วโมงที่แล้ว', type: 'approval' },
    { user: { name: 'สุดาพร งานดี' }, action: 'อัปโหลดเอกสาร', target: 'แปลนชั้น 4 (แก้ไข)', time: '4 ชั่วโมงที่แล้ว', type: 'document' },
    { user: { name: 'เอกรัฐ มั่นคง' }, action: 'รายงานอุบัติเหตุเล็กน้อย', target: 'ไซต์งาน Riverside', time: 'เมื่อวานนี้', type: 'safety' },
    { user: { name: 'พิมประภา ใจเย็น' }, action: 'บันทึกงานเสร็จสิ้น', target: 'ติดตั้งระบบไฟ', time: 'เมื่อวานนี้', type: 'task' },
    { user: { name: 'สมชาย รักดี' }, action: 'ส่งรายงานความก้าวหน้า', target: 'รายงานประจำสัปดาห์ Q3', time: '2 วันที่แล้ว', type: 'report' },
    { user: { name: 'Marcus Chen' }, action: 'สร้างโครงการใหม่', target: 'ศูนย์การแพทย์ตะวันออก', time: '3 วันที่แล้ว', type: 'checkin' }
  ];

  /* ── 6. Budgets ── */
  const budgets = projects.map(p => ({
    projectId: p.id,
    projectName: p.name,
    totalBudget: p.budget,
    spent: p.spent,
    remaining: p.budget - p.spent
  }));

  /* ── 7. Reports (Safety/Quality) ── */
  const reports = [
    { id: 'r1', title: 'รายงานความปลอดภัยประจำสัปดาห์', project: 'Skyline Plaza', date: `${currentYear}-07-01`, author: 'วิชัย ช่างก่อ', status: 'approved', type: 'safety' },
    { id: 'r2', title: 'รายงานผู้ได้รับบาดเจ็บ (Minor)', project: 'Riverside', date: `${currentYear}-06-15`, author: 'เอกรัฐ มั่นคง', status: 'resolved', type: 'safety' },
    { id: 'r3', title: 'การตรวจสอบคุณภาพการเทคอนกรีต', project: 'Skyline Plaza', date: `${currentYear}-07-05`, author: 'สุดาพร งานดี', status: 'pending', type: 'quality' }
  ];

  /* ── 8. Materials ── */
  const materials = [
    { id: 'm1', name: 'ปูนซีเมนต์ปอร์ตแลนด์', category: 'โครงสร้าง', inStock: 1200, allocated: 800, unit: 'ตัน' },
    { id: 'm2', name: 'เหล็กข้ออ้อย SD40', category: 'โครงสร้าง', inStock: 5000, allocated: 4800, unit: 'ตัน' },
    { id: 'm3', name: 'สายไฟ THW 1x4 sq.mm', category: 'ไฟฟ้า', inStock: 15000, allocated: 5000, unit: 'เมตร' },
    { id: 'm4', name: 'กระเบื้องเซรามิก 60x60', category: 'สถาปัตย์', inStock: 2500, allocated: 1000, unit: 'ตร.ม.' }
  ];

  /* ── 9. Settings / Users ── */
  const settings = {
    company: {
      name: 'บริษัท สยาม คอนสตรัคชั่น กรุ๊ป',
      industry: 'รับเหมาก่อสร้างและวิศวกรรม',
      address: '123/45 ถนนพระราม 9',
      city: 'กรุงเทพมหานคร',
      state: 'กทม.',
      zip: '10310',
      phone: '02-123-4567',
      email: 'contact@siamcg.com',
      taxId: '01055xxxxxxxx',
      license: 'C-99887766'
    },
    notificationPreferences: {
      emailNotifications: true,
      pushNotifications: true,
      smsNotifications: false,
      taskAssigned: true,
      taskCompleted: false,
      approvalRequested: true,
      budgetAlerts: true,
      safetyAlerts: true
    },
    users: [
      { name: 'Marcus Chen', email: 'marcus@siamcg.com', role: 'Admin', status: 'active', lastLogin: 'วันนี้ 08:42', initials: 'MC' },
      { name: 'สมชาย รักดี', email: 'somchai@siamcg.com', role: 'Manager', status: 'active', lastLogin: 'วันนี้ 09:15', initials: 'สช' },
      { name: 'เอกรัฐ มั่นคง', email: 'ekarat@siamcg.com', role: 'Manager', status: 'active', lastLogin: 'เมื่อวานนี้', initials: 'อก' },
      { name: 'วิชัย ช่างก่อ', email: 'wichai@siamcg.com', role: 'Engineer', status: 'active', lastLogin: '2 วันที่แล้ว', initials: 'วช' },
      { name: 'สุดาพร งานดี', email: 'sudaporn@siamcg.com', role: 'Inspector', status: 'inactive', lastLogin: '1 เดือนที่แล้ว', initials: 'สด' }
    ]
  };

  const engineers = settings.users.filter(u => u.role === 'Engineer' || u.role === 'Manager' || u.role === 'Inspector');

  /* ── Chart Data ── */
  const chartData = {
    revenueMonthly: {
      labels: ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.'],
      datasets: [
        { data: [120000000, 190000000, 300000000, 500000000, 200000000, 300000000] },
        { data: [110000000, 160000000, 250000000, 480000000, 190000000, 280000000] }
      ]
    },
    projectStatus: {
      labels: ['กำลังดำเนินการ', 'กำลังวางแผน', 'เสร็จสิ้น'],
      data: [3, 1, 1],
      colors: ['#3b82f6', '#f59e0b', '#10b981']
    },
    budgetByProject: {
      labels: ['Skyline Plaza', 'Riverside', 'TechHub', 'ศูนย์การแพทย์'],
      budget: [850, 1200, 45, 2500],
      spent: [590, 420, 41, 12]
    },
    safetyIncidents: {
      labels: ['สัปดาห์ 1', 'สัปดาห์ 2', 'สัปดาห์ 3', 'สัปดาห์ 4'],
      datasets: [
        { data: [3, 1, 4, 2] },
        { data: [1, 0, 1, 0] },
        { data: [0, 0, 0, 0] }
      ]
    },
    materialUsage: {
      labels: ['ปูนซีเมนต์', 'เหล็กเส้น', 'สายไฟ', 'กระเบื้อง'],
      allocated: [100, 100, 100, 100],
      used: [66, 96, 33, 40]
    },
    productivityIndex: {
      labels: ['จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.', 'อา.'],
      data: [85, 88, 84, 92, 90, 75, 60]
    }
  };

  let activeProjectId = null;

  const setActiveProject = (id) => {
    activeProjectId = id;
    localStorage.setItem('sitehub-active-project', id);
  };

  const getActiveProject = () => {
    const id = activeProjectId || localStorage.getItem('sitehub-active-project') || projects[0].id;
    activeProjectId = id;
    return projects.find(p => p.id === id) || projects[0];
  };

  /* ── Accessors ── */
  return {
    projects,
    tasks,
    documents,
    notifications,
    activities,
    budgets,
    reports,
    materials,
    settings,
    engineers,
    chartData,
    getProjectById: (id) => projects.find(p => p.id === id),
    getTasksByProject: (id) => tasks.filter(t => t.projectId === id),
    getDocsByProject: (id) => documents.filter(d => d.projectId === id),
    getStats: () => ({
      unreadNotifications: notifications.filter(n => !n.read).length,
      activeTasks: tasks.filter(t => t.status !== 'completed').length,
      activeProjects: projects.filter(p => p.status === 'active').length
    }),
    formatCurrency: (num) => new Intl.NumberFormat('th-TH', { style: 'currency', currency: 'THB', maximumFractionDigits: 0 }).format(num),
    formatNumber: (num) => new Intl.NumberFormat('th-TH').format(num),
    setActiveProject,
    getActiveProject
  };
})();
