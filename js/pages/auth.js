/* ============================================
   SiteHub — Auth Page JS (Login / Register) — Thai
   ============================================ */

const Auth = (() => {

  let currentView = 'login'; // 'login' or 'register'

  function render(container) {
    document.body.classList.add('auth-active');

    container.innerHTML = `
      <div class="auth-page">
        <!-- Left: Form -->
        <div class="auth-left">
          <div class="auth-form-wrapper" id="auth-form-area">
            ${currentView === 'login' ? renderLogin() : renderRegister()}
          </div>
        </div>

        <!-- Right: Branding -->
        <div class="auth-right">
          <div class="auth-right-grid"></div>
          <div class="auth-right-content">
            <div class="auth-right-logo">${Icons.hardHat}</div>
            <h2 class="auth-right-title">ระบบจัดการงานก่อสร้าง<br>ที่ดีที่สุดสำหรับทีมคุณ</h2>
            <p class="auth-right-desc">SiteHub ช่วยให้คุณจัดการโครงการก่อสร้าง ติดตามความก้าวหน้า ดูแลงบประมาณ และทำงานร่วมกับทีมได้อย่างง่ายดาย</p>

            <div class="auth-features">
              <div class="auth-feature">
                <div class="auth-feature-icon">${Icons.building}</div>
                <div class="auth-feature-text">
                  <h4>จัดการโครงการ</h4>
                  <p>ติดตามทุกโครงการในที่เดียว ดูสถานะและความก้าวหน้าแบบ Real-time</p>
                </div>
              </div>
              <div class="auth-feature">
                <div class="auth-feature-icon">${Icons.shield}</div>
                <div class="auth-feature-text">
                  <h4>ความปลอดภัยระดับสูง</h4>
                  <p>บันทึกและติดตามข้อมูลความปลอดภัยหน้างานตามมาตรฐานสากล</p>
                </div>
              </div>
              <div class="auth-feature">
                <div class="auth-feature-icon">${Icons.barChart}</div>
                <div class="auth-feature-text">
                  <h4>รายงานอัตโนมัติ</h4>
                  <p>สร้างรายงานงบประมาณ ความก้าวหน้า และวิเคราะห์ข้อมูลเชิงลึก</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderLogin() {
    return `
      <div class="auth-header">
        <div class="auth-logo-inline">
          <div class="logo-icon">${Icons.hardHat}</div>
          <span class="logo-text">SiteHub</span>
        </div>
        <h1 class="auth-title">ยินดีต้อนรับกลับ</h1>
        <p class="auth-subtitle">กรุณาเข้าสู่ระบบเพื่อเข้าใช้งาน SiteHub</p>
      </div>

      <div class="auth-form" id="login-form">
        <div class="form-group">
          <label class="form-label">อีเมล</label>
          <input type="email" class="form-input" id="login-email" placeholder="email@company.com" value="marcus@siamcg.com" required>
        </div>

        <div class="form-group">
          <label class="form-label">รหัสผ่าน</label>
          <div class="password-wrapper">
            <input type="password" class="form-input" id="login-password" placeholder="••••••••" value="password123" required>
            <button type="button" class="password-toggle" onclick="Auth.togglePassword('login-password', this)">${Icons.eye || Icons.search}</button>
          </div>
        </div>

        <div class="auth-extras">
          <label class="auth-checkbox">
            <input type="checkbox" checked> จดจำฉันไว้
          </label>
          <span class="auth-link" onclick="Toast.info('ลืมรหัสผ่าน', 'ระบบได้ส่งลิงก์รีเซ็ตรหัสผ่านไปที่อีเมลของคุณแล้ว')">ลืมรหัสผ่าน?</span>
        </div>

        <button type="button" class="btn btn-primary auth-btn" id="login-btn" onclick="Auth.handleLogin(event)">
          เข้าสู่ระบบ
          <div class="spinner-sm"></div>
        </button>

        <div class="auth-divider">หรือ</div>

        <button type="button" class="btn btn-secondary auth-btn" onclick="Toast.info('Google', 'กำลังเชื่อมต่อกับบัญชี Google...')">
          <svg viewBox="0 0 24 24" width="18" height="18" style="margin-right:8px;vertical-align:middle"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
          เข้าสู่ระบบด้วย Google
        </button>
      </div>

      <div class="auth-footer">
        ยังไม่มีบัญชี? <span class="auth-link" onclick="Auth.switchToRegister()">สมัครสมาชิกเลย</span>
      </div>
    `;
  }

  function renderRegister() {
    return `
      <div class="auth-header">
        <div class="auth-logo-inline">
          <div class="logo-icon">${Icons.hardHat}</div>
          <span class="logo-text">SiteHub</span>
        </div>
        <h1 class="auth-title">สร้างบัญชีใหม่</h1>
        <p class="auth-subtitle">เริ่มต้นจัดการโครงการก่อสร้างอย่างมืออาชีพ</p>
      </div>

      <div class="auth-form" id="register-form">
        <div class="form-row" style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-4);">
          <div class="form-group">
            <label class="form-label">ชื่อ</label>
            <input type="text" class="form-input" placeholder="ชื่อจริง" required>
          </div>
          <div class="form-group">
            <label class="form-label">นามสกุล</label>
            <input type="text" class="form-input" placeholder="นามสกุล" required>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">ชื่อบริษัท</label>
          <input type="text" class="form-input" placeholder="ชื่อบริษัทของคุณ" required>
        </div>

        <div class="form-group">
          <label class="form-label">อีเมล</label>
          <input type="email" class="form-input" placeholder="email@company.com" required>
        </div>

        <div class="form-group">
          <label class="form-label">เบอร์โทรศัพท์</label>
          <input type="tel" class="form-input" placeholder="0XX-XXX-XXXX">
        </div>

        <div class="form-group">
          <label class="form-label">รหัสผ่าน</label>
          <div class="password-wrapper">
            <input type="password" class="form-input" id="reg-password" placeholder="อย่างน้อย 8 ตัวอักษร" required>
            <button type="button" class="password-toggle" onclick="Auth.togglePassword('reg-password', this)">${Icons.eye || Icons.search}</button>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">ยืนยันรหัสผ่าน</label>
          <div class="password-wrapper">
            <input type="password" class="form-input" id="reg-password-confirm" placeholder="พิมพ์รหัสผ่านอีกครั้ง" required>
            <button type="button" class="password-toggle" onclick="Auth.togglePassword('reg-password-confirm', this)">${Icons.eye || Icons.search}</button>
          </div>
        </div>

        <label class="auth-checkbox">
          <input type="checkbox" required> ฉันยอมรับ <span class="auth-link" onclick="Toast.info('ข้อกำหนด', 'กำลังเปิดหน้าข้อกำหนดการใช้งาน...')">ข้อกำหนดการใช้งาน</span> และ <span class="auth-link" onclick="Toast.info('ความเป็นส่วนตัว', 'กำลังเปิดนโยบายความเป็นส่วนตัว...')">นโยบายความเป็นส่วนตัว</span>
        </label>

        <button type="button" class="btn btn-primary auth-btn" id="register-btn" onclick="Auth.handleRegister(event)">
          สร้างบัญชี
          <div class="spinner-sm"></div>
        </button>
      </div>

      <div class="auth-footer">
        มีบัญชีอยู่แล้ว? <span class="auth-link" onclick="Auth.switchToLogin()">เข้าสู่ระบบ</span>
      </div>
    `;
  }

  function switchToLogin() {
    currentView = 'login';
    const area = document.getElementById('auth-form-area');
    if (area) {
      area.style.animation = 'fadeIn 0.3s ease';
      area.innerHTML = renderLogin();
    }
  }

  function switchToRegister() {
    currentView = 'register';
    const area = document.getElementById('auth-form-area');
    if (area) {
      area.style.animation = 'fadeIn 0.3s ease';
      area.innerHTML = renderRegister();
    }
  }

  function handleLogin(e) {
    e.preventDefault();
    const btn = document.getElementById('login-btn');
    btn.classList.add('loading');

    setTimeout(() => {
      btn.classList.remove('loading');
      // Save login state
      localStorage.setItem('sitehub-logged-in', 'true');
      document.body.classList.remove('auth-active');
      Router.navigate('selector');
      Toast.success('เข้าสู่ระบบสำเร็จ', 'ยินดีต้อนรับกลับ Marcus Chen!');
    }, 1500);
  }

  function handleRegister(e) {
    e.preventDefault();
    const btn = document.getElementById('register-btn');
    btn.classList.add('loading');

    setTimeout(() => {
      btn.classList.remove('loading');
      localStorage.setItem('sitehub-logged-in', 'true');
      document.body.classList.remove('auth-active');
      Router.navigate('selector');
      Toast.success('สมัครสมาชิกสำเร็จ', 'ยินดีต้อนรับสู่ SiteHub!');
    }, 1800);
  }

  function togglePassword(inputId, btn) {
    const input = document.getElementById(inputId);
    if (input) {
      if (input.type === 'password') {
        input.type = 'text';
        btn.innerHTML = Icons.close;
      } else {
        input.type = 'password';
        btn.innerHTML = Icons.eye || Icons.search;
      }
    }
  }

  function cleanup() {
    document.body.classList.remove('auth-active');
  }

  // Expose to global for onclick handlers
  window.Auth = { render, handleLogin, handleRegister, switchToLogin, switchToRegister, togglePassword, cleanup };

  return { render, handleLogin, handleRegister, switchToLogin, switchToRegister, togglePassword, cleanup };
})();
