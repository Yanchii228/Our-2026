/**
 * ============================================================
 * CẤU HÌNH HỘI CHỊ EM (Chỉnh sửa ở đây trước khi gửi link!)
 * ============================================================
 */
const CONFIG = {
  year: 2026,
  nextYear: 2027,
  groupName: "Hội 5 Chị Em Nhà Mình",

  // Điền địa chỉ email thật của từng người vào bên dưới (chữ thường nhen).
  // Khi để trống "", web vẫn chạy thử thoải mái bằng email các gái ha.
  // Khi đã điền đủ email, web sẽ kiểm tra đúng người & tự điền sẵn người nhận!!!
  members: [
    {
      id: "quynh-anh",
      name: "Quỳnh Anh",
      role: "Yanchii",
      email: "tuanphong222888@gmail.com",
      color: "#FFE3EC",
      accent: "#EF6A90",
      defaultAvatar: "🐰"
    },
    {
      id: "bao-ngan",
      name: "Bảo Ngân",
      role: "Vợ Luca",
      email: "ngantb09@gmail.com",
      color: "#ECE4FF",
      accent: "#886CE6",
      defaultAvatar: "🦋"
    },
    {
      id: "quynh-chi",
      name: "Quỳnh Chi",
      role: "Thống trị D béo?",
      email: "nghiemngocquynhchi0710@gmail.com",
      color: "#E0F6EE",
      accent: "#3CAE86",
      defaultAvatar: "🐱"
    },
    {
      id: "chau-anh",
      name: "Châu Anh",
      role: "Khi nào có người yêu?",
      email: "taolacuccutok@gmail.com",
      color: "#FFF1DC",
      accent: "#EC9440",
      defaultAvatar: "🐥"
    },
    {
      id: "chau-giang",
      name: "Châu Giang",
      role: "Cho các chị bánh với..",
      email: "hikariyanchii222888@gmail.com",
      color: "#E0F2FF",
      accent: "#479AE0",
      defaultAvatar: "🐻"
    }
  ],

  // Tuỳ chọn: Nếu muốn bấm 1 nút là gửi tự động ngầm qua EmailJS.
  // Giữ nguyên "YOUR_..." nếu dùng chế độ mở Gmail trực tiếp (100% riêng tư).
  // Lưu ý: Hãy kiểm tra lại tài liệu EmailJS hiện hành & cài đặt lưu lịch sử
  // gửi trên trang quản trị tài khoản EmailJS nếu bạn bật chế độ này.
  emailjs: {
    endpoint: "https://api.emailjs.com/api/v1.0/email/send",
    serviceId: "YOUR_SERVICE_ID",
    templateId: "YOUR_TEMPLATE_ID",
    publicKey: "YOUR_PUBLIC_KEY"
  }
};

const AVATARS = ["🐰", "🐱", "🐻", "🦊", "🐥", "🦋", "🌸", "⭐"];

const MOODS = [
  "🥰 Thương ơiii là thương hức hức huhu",
  "🌟 Tự hào lắm",
  "😂 Cười vl",
  "🤗 Gửi cái ôm",
  "🫶 Biết ơn"
];

// Phần 1: Về bản thân (gửi chung 5 người)
const PART1_QUESTIONS = [
  {
    id: "p1_keyword",
    label: "1. Một từ khóa (hoặc cụm từ) mô tả năm 2026 của mày là gì? Vì sao?",
    helper: "Gợi ý: Rực rỡ, trưởng thành, hơi quay cuồng nhưng vui, bình yên...",
    placeholder: "Năm 2026 của tao gói gọn trong...",
    rows: 2,
    required: true
  },
  {
    id: "p1_proud",
    label: "2. Trong năm vừa qua, mày đã làm được điều gì khiến bản thân tự hào nhất?",
    helper: "Kể cả chuyện lớn hay những cố gắng nhỏ xíu chỉ mình mày biết nhé!",
    placeholder: "Tao rất tự hào vì năm nay mình đã...",
    rows: 3,
    required: true
  },
  {
    id: "p1_regret",
    label: "3. Có điều gì khiến mày còn tiếc nuối, hối hận hoặc muốn gửi một lời xin lỗi/cảm ơn đến chính mình/ai đó không?",
    helper: "Không bắt buộc - viết nhẹ nhàng để khép lại năm cũ nhé^^",
    placeholder: "Nếu được quay lại hoặc nhắn cho bản thân năm nay...",
    rows: 3,
    required: false
  },
  {
    id: "p1_lesson",
    label: "4. Điều gì lớn nhất mà mày học được về bản thân hoặc cuộc sống trong năm 2026?",
    helper: "Một thói quen tốt hơn, một góc nhìn mới, hay điều khiến mày vững vàng hơn chẳng hạn..",
    placeholder: "Năm nay tao nhận ra rằng...",
    rows: 2,
    required: false
  },
  {
    id: "p1_wish2027",
    label: "5. Sang năm mới 2027 (và tương lai gần/xa), mày mong muốn bản thân đạt được điều gì nhất?",
    helper: "Có thể là mục tiêu, trải nghiệm mới, hoặc một trạng thái tinh thần mày hướng tới..",
    placeholder: "Trong năm 2027, tao mong...",
    rows: 3,
    required: true
  }
];

// Phần 2: Về mọi người nói chung (gửi chung 5 người)
const PART2_QUESTIONS = [
  {
    id: "p2_memory",
    label: "1. Kỷ niệm hay khoảnh khắc nào bên hội chị em trong năm 2026 khiến mày nhớ mãi?",
    helper: "Một buổi đi ăn, đi chơi, tấm ảnh lầy lội hay câu chuyện tám khuya...",
    placeholder: "Tao nhớ nhất lần chúng mình...",
    rows: 3,
    required: true
  },
  {
    id: "p2_vibe",
    label: "2. Điều gì ở cả hội chị em mình khiến mày thấy đáng yêu nhất/đáng trân trọng nhất và mong sẽ giữ mãi?",
    helper: "Một nét tính cách chung, một thói quen hay cảm giác khi ở cạnh nhau.",
    placeholder: "Điều tao thích nhất ở nhóm mình là...",
    rows: 2,
    required: false
  },
  {
    id: "p2_bucket2027",
    label: "3. Năm 2027, mày muốn cả 5 chị em cùng nhau làm điều gì mới?",
    helper: "Một chuyến đi xa, buổi chụp ảnh kỷ niệm, tiệc ngủ hay cùng hoàn thành thử thách gì đó??",
    placeholder: "Năm tới nhất định 5 chị em mình phải cùng nhau...",
    rows: 2,
    required: true
  },
  {
    id: "p2_groupwish",
    label: "4. Một lời chúc thật lòng mày muốn gửi tới 5 đứa dịp cuối năm:",
    helper: "Nói bất cứ điều gì mày đang nghĩ lúc này.",
    placeholder: "Chúc cả 5 chị em mình sang năm 2027...",
    rows: 3,
    required: true
  }
];

const STORAGE_KEY = "cousin_year_end_2026_draft_v1";
const STEP_LABELS = ["Danh tính", "Bản thân", "Cả đám", "Thư riêng", "Gửi thư"];
const SCREEN_TO_STEP = {
  "screen-welcome": -1,
  "screen-identity": 0,
  "screen-part1": 1,
  "screen-part2": 2,
  "screen-part3": 3,
  "screen-review": 4,
  "screen-sending": 4,
  "screen-done": 4
};

// Trạng thái phiên làm việc
let state = createEmptyState();
let currentRecipientIndex = 0;
let sentManualMap = {};
let lastDispatches = [];
let toastTimer = null;

function createEmptyState() {
  return {
    memberId: "",
    avatar: "🐰",
    nickname: "",
    email: "",
    part1: {},
    part2: {},
    privateLetters: {},
    sendMode: isEmailJsReady() ? "emailjs" : "manual",
    lastScreen: "screen-identity"
  };
}

function isEmailJsReady() {
  const cfg = CONFIG.emailjs;
  return Boolean(
    cfg.serviceId &&
    cfg.templateId &&
    cfg.publicKey &&
    !cfg.serviceId.startsWith("YOUR_") &&
    !cfg.templateId.startsWith("YOUR_") &&
    !cfg.publicKey.startsWith("YOUR_")
  );
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
}

function getMember(id) {
  return CONFIG.members.find((m) => m.id === id) || null;
}

function getOtherMembers() {
  return CONFIG.members.filter((m) => m.id !== state.memberId);
}

function getEffectiveEmail(member) {
  if (!member) return "";
  if (member.id === state.memberId && state.email.trim()) {
    return state.email.trim();
  }
  return (member.email || "").trim();
}

function getSenderDisplayName() {
  const me = getMember(state.memberId);
  const nick = state.nickname.trim();
  if (!me) return nick || "Một chị em bí ẩn";
  if (nick && nick.toLowerCase() !== me.name.toLowerCase()) {
    return `${nick} (${me.name})`;
  }
  return me.name;
}

function countWords(text) {
  const trimmed = String(text || "").trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function showError(id, msg) {
  const el = document.getElementById(id);
  if (!el) return;
  if (!msg) {
    el.classList.add("hidden");
    el.textContent = "";
    return;
  }
  el.textContent = msg;
  el.classList.remove("hidden");
}

function saveDraft() {
  if (!state.memberId) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
}

function loadDraft() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && parsed.memberId ? parsed : null;
  } catch {
    return null;
  }
}

function clearDraft() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
}

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach((sec) => {
    sec.classList.toggle("active", sec.id === screenId);
  });

  if (screenId !== "screen-welcome" && screenId !== "screen-sending" && screenId !== "screen-done") {
    state.lastScreen = screenId;
    saveDraft();
  }

  const stepIndex = SCREEN_TO_STEP[screenId] ?? -1;
  const topProgress = document.getElementById("top-progress");
  if (stepIndex < 0) {
    topProgress.classList.add("hidden");
  } else {
    topProgress.classList.remove("hidden");
    const pct = Math.round(((stepIndex + 1) / STEP_LABELS.length) * 100);
    document.getElementById("progress-bar-fill").style.width = `${pct}%`;
    document.getElementById("progress-label").textContent = `Bước ${stepIndex + 1} / ${STEP_LABELS.length}: ${STEP_LABELS[stepIndex]}`;

    const stepsEl = document.getElementById("progress-steps");
    stepsEl.innerHTML = STEP_LABELS.map((label, idx) => {
      const cls = idx < stepIndex ? "done" : idx === stepIndex ? "active" : "";
      const prefix = idx < stepIndex ? "✓ " : "";
      return `<span class="progress-step-dot ${cls}">${prefix}${escapeHtml(label)}</span>`;
    }).join("");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ================= Hiệu ứng nền rơi nhẹ ================= */
function initFloatingBg() {
  const bg = document.getElementById("floating-bg");
  const icons = ["✨", "🌸", "❄️", "💗", "⭐", "🎀"];
  for (let i = 0; i < 16; i += 1) {
    const el = document.createElement("span");
    el.className = "float-item";
    el.textContent = icons[i % icons.length];
    el.style.left = `${(i * 6.4 + Math.random() * 4) % 98}%`;
    el.style.fontSize = `${13 + Math.random() * 14}px`;
    el.style.animationDuration = `${11 + Math.random() * 12}s`;
    el.style.animationDelay = `${Math.random() * 10}s`;
    bg.appendChild(el);
  }
}

/* ================= Màn chọn danh tính ================= */
function renderIdentityControls() {
  const memberGrid = document.getElementById("member-grid");
  memberGrid.innerHTML = CONFIG.members.map((m) => {
    const selected = state.memberId === m.id ? "selected" : "";
    return `
      <button
        type="button"
        class="member-card ${selected}"
        data-member-id="${escapeHtml(m.id)}"
        style="--soft-bg: ${escapeHtml(m.color)}; --accent-color: ${escapeHtml(m.accent)};"
      >
        <span class="member-emoji-badge">${escapeHtml(m.defaultAvatar)}</span>
        <span class="member-name">${escapeHtml(m.name)}</span>
        <span class="member-role">${escapeHtml(m.role)}</span>
      </button>
    `;
  }).join("");

  memberGrid.querySelectorAll(".member-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextId = btn.dataset.memberId;
      const member = getMember(nextId);
      if (!member) return;

      const hasExistingWriting =
        Object.values(state.part1).some((v) => String(v).trim()) ||
        Object.values(state.part2).some((v) => String(v).trim()) ||
        Object.values(state.privateLetters).some((obj) => obj && String(obj.letter || "").trim());

      if (state.memberId && state.memberId !== nextId && hasExistingWriting) {
        const ok = window.confirm("Chuyển sang người khác sẽ làm mới bản nháp hiện tại để giữ bảo mật. Đồng ý không cu?");
        if (!ok) return;
        state.part1 = {};
        state.part2 = {};
        state.privateLetters = {};
        currentRecipientIndex = 0;
      }

      const prevMember = getMember(state.memberId);
      state.memberId = nextId;
      if (!state.nickname || (prevMember && state.nickname === prevMember.name)) {
        state.nickname = member.name;
      }
      state.avatar = member.defaultAvatar;
      document.getElementById("input-nickname").value = state.nickname;

      const hintEl = document.getElementById("email-hint");
      if (member.email) {
        hintEl.textContent = `Hãy nhập đúng email đã đăng ký của ${member.name} để xác nhận nha.`;
      } else {
        hintEl.textContent = "Email này dùng để mày nhận lời nhắn riêng từ các chị em khác nè.";
      }

      showError("identity-error", "");
      saveDraft();
      renderIdentityControls();
    });
  });

  const avatarGrid = document.getElementById("avatar-grid");
  avatarGrid.innerHTML = AVATARS.map((emoji) => `
    <button
      type="button"
      class="avatar-btn ${state.avatar === emoji ? "selected" : ""}"
      data-avatar="${escapeHtml(emoji)}"
      aria-label="Chọn nhân vật ${escapeHtml(emoji)}"
    >${escapeHtml(emoji)}</button>
  `).join("");

  avatarGrid.querySelectorAll(".avatar-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.avatar = btn.dataset.avatar;
      saveDraft();
      renderIdentityControls();
    });
  });

  document.getElementById("input-nickname").value = state.nickname;
  document.getElementById("input-email").value = state.email;
}

function validateIdentity() {
  const me = getMember(state.memberId);
  if (!me) {
    showError("identity-error", "Gái ơi, hãy chọn tên của mình trước khi bắt đầu nhé.");
    return false;
  }

  const nick = document.getElementById("input-nickname").value.trim();
  const email = document.getElementById("input-email").value.trim();

  if (!isValidEmail(email)) {
    showError("identity-error", "Email chưa đúng định dạng rồi em non vậy em, kiểm tra lại dùm anh nha (ví dụ: 676767@gmail.com).");
    return false;
  }

  if (me.email && email.toLowerCase() !== me.email.trim().toLowerCase()) {
    showError(
      "identity-error",
      `Email này chưa khớp với email đã lưu của ${me.name}. Bro thực sự đang bị úng não... Kiểm tra lại hoặc chọn đúng tên mình i nhé!`
    );
    return false;
  }

  state.nickname = nick || me.name;
  state.email = email;
  showError("identity-error", "");
  saveDraft();
  return true;
}

/* ================= Render câu hỏi Phần 1 & 2 ================= */
function renderQuestionGroup(containerId, questions, storeKey) {
  const container = document.getElementById(containerId);
  container.innerHTML = questions.map((q) => {
    const val = state[storeKey][q.id] || "";
    const optTag = q.required ? "" : `<span class="q-optional">(không bắt buộc)</span>`;
    return `
      <div class="q-card">
        <label class="q-label" for="${escapeHtml(q.id)}">${escapeHtml(q.label)}${optTag}</label>
        <p class="q-helper">${escapeHtml(q.helper)}</p>
        <textarea
          id="${escapeHtml(q.id)}"
          class="text-area"
          rows="${escapeHtml(String(q.rows))}"
          placeholder="${escapeHtml(q.placeholder)}"
        >${escapeHtml(val)}</textarea>
        <div class="char-count" id="count-${escapeHtml(q.id)}">${val.length} ký tự</div>
      </div>
    `;
  }).join("");

  questions.forEach((q) => {
    const el = document.getElementById(q.id);
    const countEl = document.getElementById(`count-${q.id}`);
    el.addEventListener("input", () => {
      state[storeKey][q.id] = el.value;
      countEl.textContent = `${el.value.length} ký tự`;
      saveDraft();
    });
  });
}

function validateQuestionGroup(questions, storeKey, errorId) {
  const missing = questions.find((q) => q.required && !String(state[storeKey][q.id] || "").trim());
  if (missing) {
    showError(errorId, `Gái viết thêm đôi dòng cho câu "${missing.label}" trước khi qua trang nhé!`);
    const el = document.getElementById(missing.id);
    if (el) el.focus();
    return false;
  }
  showError(errorId, "");
  return true;
}

/* ================= Phần 3: Thư riêng từng người ================= */
function getPrivateEntry(recipientId) {
  if (!state.privateLetters[recipientId]) {
    state.privateLetters[recipientId] = {
      mood: MOODS[0],
      appreciate: "",
      memory: "",
      letter: ""
    };
  }
  return state.privateLetters[recipientId];
}

function renderPart3() {
  const recipients = getOtherMembers();
  if (!recipients.length) return;
  if (currentRecipientIndex >= recipients.length) currentRecipientIndex = 0;

  const r = recipients[currentRecipientIndex];
  const entry = getPrivateEntry(r.id);

  const tabsEl = document.getElementById("recipient-tabs");
  tabsEl.innerHTML = recipients.map((person, idx) => {
    const filled = Boolean((state.privateLetters[person.id]?.letter || "").trim());
    const cls = [
      "recipient-tab",
      idx === currentRecipientIndex ? "active" : "",
      filled ? "filled" : ""
    ].join(" ");
    const mark = filled ? "✓ " : "";
    return `<button type="button" class="${cls}" data-idx="${idx}">${mark}${escapeHtml(person.name)}</button>`;
  }).join("");

  tabsEl.querySelectorAll(".recipient-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentRecipientIndex = Number(btn.dataset.idx);
      showError("part3-error", "");
      renderPart3();
    });
  });

  const headerEl = document.getElementById("recipient-header");
  headerEl.style.background = r.color;
  headerEl.style.borderColor = r.accent;
  headerEl.innerHTML = `
    <div class="recipient-avatar">${escapeHtml(r.defaultAvatar)}</div>
    <div>
      <div style="font-size:0.78rem;font-weight:700;color:${escapeHtml(r.accent)};">
        Thư bí mật ${currentRecipientIndex + 1} / ${recipients.length}
      </div>
      <h2 style="margin:0;">Gửi riêng cho ${escapeHtml(r.name)}</h2>
      <div style="font-size:0.82rem;color:var(--text-soft);">${escapeHtml(r.role)}</div>
    </div>
  `;

  document.getElementById("lock-banner-text").textContent =
    `Bí mật tuyệt đối: Lá thư này chỉ gửi thẳng đến đúng email của ${r.name}. Mấy bé khác và người làm game đều không nhận được..(FR!)`;

  const moodGrid = document.getElementById("recipient-mood-grid");
  moodGrid.innerHTML = MOODS.map((mood) => `
    <button
      type="button"
      class="mood-btn ${entry.mood === mood ? "selected" : ""}"
      data-mood="${escapeHtml(mood)}"
    >${escapeHtml(mood)}</button>
  `).join("");

  moodGrid.querySelectorAll(".mood-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      entry.mood = btn.dataset.mood;
      saveDraft();
      renderPart3();
    });
  });

  const qWrap = document.getElementById("recipient-questions");
  qWrap.innerHTML = `
    <div class="q-card">
      <label class="q-label" for="priv-appreciate">1. Một điều mày luôn thích, trân trọng hoặc biết ơn ở ${escapeHtml(r.name)}:</label>
      <span class="q-optional">(không bắt buộc)</span>
      <textarea
        id="priv-appreciate"
        class="text-area"
        rows="2"
        placeholder="Tao luôn thích ở ${escapeHtml(r.name)} là..."
      >${escapeHtml(entry.appreciate)}</textarea>
    </div>

    <div class="q-card">
      <label class="q-label" for="priv-memory">2. Một kỷ niệm nhỏ hay điều gì làm mày nhớ đến ${escapeHtml(r.name)} trong năm 2026:</label>
      <span class="q-optional">(không bắt buộc)</span>
      <textarea
        id="priv-memory"
        class="text-area"
        rows="2"
        placeholder="Mỗi khi nhắc tới ${escapeHtml(r.name)} trong năm nay tao lại nhớ..."
      >${escapeHtml(entry.memory)}</textarea>
    </div>

    <div class="q-card">
      <label class="q-label" for="priv-letter">3. Tâm sự thật lòng mày chỉ muốn một mình ${escapeHtml(r.name)} đọc:</label>
      <p class="q-helper">Không ai khác nhìn thấy những dòng này đâu, cứ viết tự nhiên từ trái tim nhé hí hí..</p>
      <textarea
        id="priv-letter"
        class="text-area"
        rows="4"
        placeholder="Gửi ${escapeHtml(r.name)}..."
      >${escapeHtml(entry.letter)}</textarea>
      <div class="char-count" id="priv-letter-count">${entry.letter.length} ký tự</div>
    </div>
  `;

  document.getElementById("priv-appreciate").addEventListener("input", (e) => {
    entry.appreciate = e.target.value;
    saveDraft();
  });
  document.getElementById("priv-memory").addEventListener("input", (e) => {
    entry.memory = e.target.value;
    saveDraft();
  });
  document.getElementById("priv-letter").addEventListener("input", (e) => {
    entry.letter = e.target.value;
    document.getElementById("priv-letter-count").textContent = `${e.target.value.length} ký tự`;
    saveDraft();
    const tab = tabsEl.querySelector(`.recipient-tab[data-idx="${currentRecipientIndex}"]`);
    if (tab) {
      const filled = Boolean(entry.letter.trim());
      tab.classList.toggle("filled", filled);
      tab.textContent = `${filled ? "✓ " : ""}${r.name}`;
    }
  });

  const isLast = currentRecipientIndex === recipients.length - 1;
  document.getElementById("btn-part3-next").textContent = isLast
    ? "Xem lại & Niêm phong →"
    : `Lưu & viết cho ${recipients[currentRecipientIndex + 1].name} →`;
  document.getElementById("btn-part3-back").textContent = currentRecipientIndex === 0
    ? "← Về Phần 2"
    : `← Về ${recipients[currentRecipientIndex - 1].name}`;
}

/* ================= Tạo nội dung email ================= */
function buildPublicEmail() {
  const senderLabel = getSenderDisplayName();
  const me = getMember(state.memberId);

  const lines = [
    `Hế luu cả ${CONFIG.groupName} ơi!`,
    "",
    `${state.avatar} Đây là bài nhìn lại năm ${CONFIG.year} của ${senderLabel} (gửi chung cho cả 5 chị em).`,
    "",
    `━━━ PHẦN 1: NHÌN LẠI ${CONFIG.year} CỦA BẢN THÂN ━━━`,
    ""
  ];

  PART1_QUESTIONS.forEach((q) => {
    const ans = String(state.part1[q.id] || "").trim() || "(Bỏ qua)";
    lines.push(q.label);
    lines.push(`→ ${ans}`);
    lines.push("");
  });

  lines.push(`━━━ PHẦN 2: KÝ ỨC CHUNG CỦA 5 CHỊ EM TỤI MÌNH ━━━`, "");

  PART2_QUESTIONS.forEach((q) => {
    const ans = String(state.part2[q.id] || "").trim() || "(Bỏ qua)";
    lines.push(q.label);
    lines.push(`→ ${ans}`);
    lines.push("");
  });

  lines.push(
    `————————————————————`,
    `Gửi từ ${senderLabel} ${state.avatar}`,
    `(Lưu ý: Tâm tư riêng của Phần 3 đã được gửi mật vào đúng email từng người rồi nha!!!)`
  );

  const configuredEmails = CONFIG.members
    .map((m) => getEffectiveEmail(m))
    .filter((em) => isValidEmail(em));
  const uniqueEmails = [...new Set(configuredEmails)];
  const missingNames = CONFIG.members
    .filter((m) => !isValidEmail(getEffectiveEmail(m)))
    .map((m) => m.name);

  return {
    key: "public",
    type: "public",
    title: "Thư chung cả nhóm (Phần 1 & Phần 2)",
    recipientLabel: "Cả 5 chị em",
    toEmails: uniqueEmails.length ? uniqueEmails : (me ? [state.email] : []),
    missingNames,
    subject: `[Hộp thư ${CONFIG.year}] Nhìn lại năm cũ của ${senderLabel} 💌`,
    body: lines.join("\n")
  };
}

function buildPrivateEmail(recipient) {
  const senderLabel = getSenderDisplayName();
  const entry = getPrivateEntry(recipient.id);
  const toEmail = getEffectiveEmail(recipient);

  const lines = [
    `Gửi ${recipient.name} thương mến ${recipient.defaultAvatar},`,
    "",
    `Đây là lá thư bí mật cuối năm ${CONFIG.year} từ ${senderLabel} gửi RIÊNG cho mày - chỉ một mình mày nhận được thôi nha!!! XDD`,
    `Cảm xúc gửi kèm: ${entry.mood}`,
    ""
  ];

  if (String(entry.appreciate || "").trim()) {
    lines.push(`• Điều tao luôn thích & trân trọng ở ${recipient.name}:`);
    lines.push(entry.appreciate.trim());
    lines.push("");
  }

  if (String(entry.memory || "").trim()) {
    lines.push(`• Kỷ niệm nhỏ về ${recipient.name} trong năm ${CONFIG.year}:`);
    lines.push(entry.memory.trim());
    lines.push("");
  }

  lines.push(`• Tâm sự riêng gửi mày nè:`);
  lines.push(String(entry.letter || "").trim());
  lines.push(
    "",
    `————————————————————`,
    `Ôm gái thật chặt nhân dịp khép lại ${CONFIG.year} và chào đón ${CONFIG.nextYear}!!!`,
    `Từ ${senderLabel} ${state.avatar}`
  );

  return {
    key: `private_${recipient.id}`,
    type: "private",
    recipientId: recipient.id,
    title: `Thư bí mật cho ${recipient.name}`,
    recipientLabel: recipient.name,
    avatar: recipient.defaultAvatar,
    toEmails: isValidEmail(toEmail) ? [toEmail] : [],
    missingNames: isValidEmail(toEmail) ? [] : [recipient.name],
    subject: `[Thư mật ${CONFIG.year}] Lời nhắn riêng từ ${senderLabel} gửi ${recipient.name} 🔒`,
    body: lines.join("\n")
  };
}

function buildAllDispatches() {
  return [
    buildPublicEmail(),
    ...getOtherMembers().map((r) => buildPrivateEmail(r))
  ];
}

/* ================= Màn xem lại & chọn chế độ gửi ================= */
function renderReview() {
  const me = getMember(state.memberId);
  document.getElementById("review-sender-info").textContent =
    `${state.avatar} Người viết: ${getSenderDisplayName()} • Email nhận thư của mày: ${state.email}`;

  const publicDispatch = buildPublicEmail();
  const previewBox = document.getElementById("public-preview-box");
  previewBox.textContent = publicDispatch.body;
  previewBox.classList.add("hidden");
  document.getElementById("btn-toggle-public-preview").textContent = "Xem trước";

  const privGrid = document.getElementById("review-private-grid");
  privGrid.innerHTML = getOtherMembers().map((r, idx) => {
    const entry = getPrivateEntry(r.id);
    const words = countWords(entry.letter);
    const targetEmail = getEffectiveEmail(r);
    return `
      <div class="private-summary-card" style="background:${escapeHtml(r.color)};border-color:${escapeHtml(r.accent)};">
        <div>
          <span class="env-badge private">🔒 Chỉ riêng ${escapeHtml(r.name)}</span>
          <div class="private-summary-top">
            <span style="font-size:1.7rem;">${escapeHtml(r.defaultAvatar)}</span>
            <div>
              <strong>${escapeHtml(r.name)}</strong>
              <div class="private-summary-meta">${escapeHtml(entry.mood)} • ${words} từ</div>
            </div>
          </div>
          <div class="private-summary-meta" style="margin-top:6px;">
            Người nhận: ${targetEmail ? escapeHtml(targetEmail) : "<em>Chưa cài email trong script.js</em>"}
          </div>
        </div>
        <button type="button" class="btn btn-ghost btn-sm" data-edit-idx="${idx}">✏️ Sửa thư này</button>
      </div>
    `;
  }).join("");

  privGrid.querySelectorAll("[data-edit-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentRecipientIndex = Number(btn.dataset.editIdx);
      renderPart3();
      showScreen("screen-part3");
    });
  });

  const ready = isEmailJsReady();
  const emailJsNote = document.getElementById("emailjs-status-note");
  const modeEmailJsInput = document.getElementById("mode-emailjs");
  if (ready) {
    emailJsNote.textContent = "Đã kết nối EmailJS! Bấm gửi là tự động bay riêng từng lá thư. (Hãy tắt/hạn chế lưu lịch sử trên trang quản trị nếu muốn riêng tư tối đa nha)";
    modeEmailJsInput.disabled = false;
  } else {
    emailJsNote.textContent = "Chưa điền mã EmailJS trong script.js nên đang tạm dùng chế độ mở Gmail trực tiếp.";
    modeEmailJsInput.disabled = true;
    state.sendMode = "manual";
  }

  document.getElementById("mode-manual").checked = state.sendMode === "manual";
  document.getElementById("mode-emailjs").checked = state.sendMode === "emailjs";
  updateModeCardHighlight();
  showError("review-error", "");

  if (me && !ready && CONFIG.members.some((m) => !isValidEmail(getEffectiveEmail(m)))) {
    document.getElementById("emailjs-status-note").textContent +=
      " (Gái nhớ điền đủ 5 email trong CONFIG.members trước khi gửi link cho chị em nha!!!)";
  }
}

function updateModeCardHighlight() {
  const isManual = document.getElementById("mode-manual").checked;
  state.sendMode = isManual ? "manual" : "emailjs";
  document.getElementById("mode-card-manual").classList.toggle("active", isManual);
  document.getElementById("mode-card-emailjs").classList.toggle("active", !isManual);
  document.getElementById("btn-send-now").textContent = isManual
    ? "Tạo phong thư gửi qua Gmail 🔒"
    : "Niêm phong & Gửi tự động 💌";
}

/* ================= Gửi qua EmailJS ================= */
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function sendOneEmailJs(toEmail, toName, subject, message) {
  const res = await fetch(CONFIG.emailjs.endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: CONFIG.emailjs.serviceId,
      template_id: CONFIG.emailjs.templateId,
      user_id: CONFIG.emailjs.publicKey,
      template_params: {
        to_email: toEmail,
        to_name: toName,
        from_name: getSenderDisplayName(),
        reply_to: state.email,
        subject,
        message
      }
    })
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
}

async function handleAutoSendEmailJs() {
  const dispatches = buildAllDispatches();
  lastDispatches = dispatches;

  const missingEmails = CONFIG.members
    .filter((m) => !isValidEmail(getEffectiveEmail(m)))
    .map((m) => m.name);

  if (missingEmails.length > 0) {
    showError(
      "review-error",
      `Chưa đủ email để gửi tự động (thiếu: ${missingEmails.join(", ")}). Gái điền trong CONFIG.members ở file script.js hoặc chọn chế độ mở Gmail trực tiếp nhé!`
    );
    return;
  }

  // Tạo danh sách task: 5 email Phần 1+2 (riêng từng người nhận) + 4 email mật Phần 3
  const pub = dispatches[0];
  const tasks = [];
  CONFIG.members.forEach((m) => {
    const email = getEffectiveEmail(m);
    tasks.push({
      label: `Thư chung (Phần 1+2) → ${m.name}`,
      toEmail: email,
      toName: m.name,
      subject: pub.subject,
      message: `Uii ${m.name} ơi,\n\n${pub.body}`
    });
  });

  dispatches.slice(1).forEach((priv) => {
    tasks.push({
      label: `🔒 Thư bí mật → ${priv.recipientLabel}`,
      toEmail: priv.toEmails[0],
      toName: priv.recipientLabel,
      subject: priv.subject,
      message: priv.body
    });
  });

  showScreen("screen-sending");
  const listEl = document.getElementById("sending-list");
  listEl.innerHTML = tasks.map((t, idx) => `
    <li id="task-row-${idx}">
      <span>${escapeHtml(t.label)}</span>
      <span class="task-state">Đang chờ...</span>
    </li>
  `).join("");

  let failCount = 0;
  for (let i = 0; i < tasks.length; i += 1) {
    const t = tasks[i];
    const row = document.getElementById(`task-row-${i}`);
    document.getElementById("sending-status-text").textContent = `Đang gửi (${i + 1}/${tasks.length}): ${t.label}`;
    row.querySelector(".task-state").textContent = "Đang gửi...";

    try {
      await sendOneEmailJs(t.toEmail, t.toName, t.subject, t.message);
      row.classList.add("ok");
      row.querySelector(".task-state").textContent = "✓ Đã gửi";
    } catch {
      failCount += 1;
      row.classList.add("err");
      row.querySelector(".task-state").textContent = "✕ Lỗi";
    }

    const pct = Math.round(((i + 1) / tasks.length) * 100);
    document.getElementById("sending-progress-fill").style.width = `${pct}%`;
    await sleep(380);
  }

  document.getElementById("done-avatar").textContent = state.avatar || "🎉";
  document.getElementById("done-title").textContent = failCount === 0
    ? "Tất cả thư đã bay tới đúng chủ nhân hahahahahahha!!!!!!"
    : "Gửi xong nhưng có vài thư gặp trục trặc, wtf tại sao nhỉ..?";
  document.getElementById("done-subtitle").textContent = failCount === 0
    ? `Cảm ơn ${getSenderDisplayName()} đã gửi lại những lời yêu thương gay lọ cho cuối năm ${CONFIG.year}. Bản nháp trên máy này đã được xóa sạch để đảm bảo riêng tư nhaa!!`
    : "Đừng lo nhé, mày có thể bấm nút bên dưới để mở Gmail hoặc sao chép gửi nốt.";

  document.getElementById("done-auto-area").classList.remove("hidden");
  document.getElementById("done-manual-area").classList.add("hidden");
  document.getElementById("done-auto-list").innerHTML = listEl.innerHTML;
  document.getElementById("done-fallback-notice").classList.toggle("hidden", failCount === 0);

  if (failCount === 0) {
    clearDraft();
    fireConfetti();
  }
  showScreen("screen-done");
}

/* ================= Chế độ Gmail / Mail trực tiếp (100% riêng tư) ================= */
function buildGmailUrl(toEmails, subject, body) {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: toEmails.join(","),
    su: subject,
    body
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

function buildMailtoUrl(toEmails, subject, body) {
  return `mailto:${toEmails.join(",")}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`;
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Rơi về cách dự phòng bên dưới
  }

  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

function openManualDoneScreen() {
  lastDispatches = buildAllDispatches();
  sentManualMap = {};
  document.getElementById("done-avatar").textContent = state.avatar || "💌";
  document.getElementById("done-title").textContent = "5 phong thư đã được niêm phong sẵn sàng!";
  document.getElementById("done-subtitle").textContent =
    `Cảm ơn ${getSenderDisplayName()}! Giờ mày chỉ cần bấm gửi từng thư trực tiếp từ Gmail của mình - 100% riêng tư, không ai đọc trộm được, bố thề.`;

  document.getElementById("done-auto-area").classList.add("hidden");
  document.getElementById("done-manual-area").classList.remove("hidden");
  renderManualDispatchCards();
  fireConfetti();
  showScreen("screen-done");
}

function renderManualDispatchCards() {
  const listEl = document.getElementById("done-manual-list");
  listEl.innerHTML = lastDispatches.map((d) => {
    const isSent = Boolean(sentManualMap[d.key]);
    const isLong = d.body.length > 1400;
    const badgeCls = d.type === "public" ? "public" : "private";
    const badgeText = d.type === "public" ? "Gửi chung 5 người" : "🔒 Chỉ 1 người nhận";
    const toDisplay = d.toEmails.length ? d.toEmails.join(", ") : "(Chưa cài email - gái tự điền khi mở Gmail nhé)";
    const missingNote = d.missingNames && d.missingNames.length
      ? `<div class="dispatch-warning">Chưa cấu hình email của: ${escapeHtml(d.missingNames.join(", "))} (điền thêm trong file script.js hoặc tự gõ trong Gmail).</div>`
      : "";
    const longNote = isLong
      ? `<div class="dispatch-warning">Lá thư khá dài - nếu mở Gmail thấy bị cắt bớt chữ, mày bấm "Sao chép nội dung" rồi dán vào thư là đầy đủ nhất nhé!</div>`
      : "";

    const gmailHref = buildGmailUrl(d.toEmails, d.subject, d.body);
    const mailtoHref = buildMailtoUrl(d.toEmails, d.subject, d.body);

    return `
      <div class="dispatch-card ${isSent ? "sent" : ""}">
        <div class="dispatch-title-row">
          <div>
            <span class="env-badge ${badgeCls}">${badgeText}</span>
            <h3 style="font-size:1rem;">${escapeHtml(d.title)}</h3>
            <div class="dispatch-email"><strong>Tới:</strong> ${escapeHtml(toDisplay)}</div>
          </div>
          <button type="button" class="btn ${isSent ? "btn-mint" : "btn-ghost"} btn-sm" data-toggle-sent="${escapeHtml(d.key)}">
            ${isSent ? "✓ Đã gửi" : "Đánh dấu đã gửi"}
          </button>
        </div>
        ${missingNote}
        ${longNote}
        <div class="dispatch-buttons">
          <a class="btn btn-primary btn-sm" href="${escapeHtml(gmailHref)}" target="_blank" rel="noopener noreferrer">
            Mở Gmail ↗
          </a>
          <a class="btn btn-soft btn-sm" href="${escapeHtml(mailtoHref)}">
            Mở app Mail
          </a>
          <button type="button" class="btn btn-ghost btn-sm" data-copy-body="${escapeHtml(d.key)}">
            📋 Sao chép nội dung
          </button>
          <button type="button" class="btn btn-ghost btn-sm" data-copy-subject="${escapeHtml(d.key)}">
            Sao chép tiêu đề
          </button>
        </div>
      </div>
    `;
  }).join("");

  const doneCount = Object.values(sentManualMap).filter(Boolean).length;
  document.getElementById("done-manual-progress").textContent = `Đã gửi: ${doneCount} / ${lastDispatches.length} phong thư`;

  listEl.querySelectorAll("[data-toggle-sent]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.toggleSent;
      sentManualMap[key] = !sentManualMap[key];
      renderManualDispatchCards();
    });
  });

  listEl.querySelectorAll("[data-copy-body]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const target = lastDispatches.find((item) => item.key === btn.dataset.copyBody);
      if (!target) return;
      const ok = await copyText(target.body);
      showToast(ok ? "Đã sao chép nội dung thư! Dán vào Gmail nha 💌" : "Không sao chép tự động được, mày thử lại nhé..");
    });
  });

  listEl.querySelectorAll("[data-copy-subject]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const target = lastDispatches.find((item) => item.key === btn.dataset.copySubject);
      if (!target) return;
      const ok = await copyText(target.subject);
      showToast(ok ? "Đã sao chép tiêu đề thư!" : "Không sao chép được, mày thử lại nhé!");
    });
  });
}

/* ================= Pháo giấy chúc mừng ================= */
function fireConfetti() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#ff7b9c", "#ffc15e", "#b197fc", "#63c7a9", "#ff9f7a", "#74c0fc"];
  const pieces = Array.from({ length: 85 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * canvas.height * 0.4,
    w: 7 + Math.random() * 6,
    h: 5 + Math.random() * 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    vx: (Math.random() - 0.5) * 4,
    vy: 2.5 + Math.random() * 3.8,
    rot: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.16
  }));

  let frame = 0;
  function tick() {
    frame += 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    if (frame < 190) {
      requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  requestAnimationFrame(tick);
}

/* ================= Gắn sự kiện & Khởi động ================= */
function bindEvents() {
  document.getElementById("btn-start").addEventListener("click", () => {
    renderIdentityControls();
    showScreen("screen-identity");
  });

  document.getElementById("btn-resume-draft").addEventListener("click", () => {
    const draft = loadDraft();
    if (!draft) return;
    state = { ...createEmptyState(), ...draft };
    renderIdentityControls();
    renderQuestionGroup("part1-questions", PART1_QUESTIONS, "part1");
    renderQuestionGroup("part2-questions", PART2_QUESTIONS, "part2");
    if (state.lastScreen === "screen-part3") renderPart3();
    if (state.lastScreen === "screen-review") renderReview();
    showScreen(state.lastScreen || "screen-identity");
  });

  document.getElementById("btn-discard-draft").addEventListener("click", () => {
    clearDraft();
    state = createEmptyState();
    document.getElementById("draft-banner").classList.add("hidden");
    showToast("Đã xóa bản nháp cũ!");
  });

  document.getElementById("input-nickname").addEventListener("input", (e) => {
    state.nickname = e.target.value;
    saveDraft();
  });

  document.getElementById("input-email").addEventListener("input", (e) => {
    state.email = e.target.value;
    saveDraft();
  });

  document.getElementById("btn-identity-back").addEventListener("click", () => showScreen("screen-welcome"));
  document.getElementById("btn-identity-next").addEventListener("click", () => {
    if (!validateIdentity()) return;
    renderQuestionGroup("part1-questions", PART1_QUESTIONS, "part1");
    showScreen("screen-part1");
  });

  document.getElementById("btn-part1-back").addEventListener("click", () => showScreen("screen-identity"));
  document.getElementById("btn-part1-next").addEventListener("click", () => {
    if (!validateQuestionGroup(PART1_QUESTIONS, "part1", "part1-error")) return;
    renderQuestionGroup("part2-questions", PART2_QUESTIONS, "part2");
    showScreen("screen-part2");
  });

  document.getElementById("btn-part2-back").addEventListener("click", () => showScreen("screen-part1"));
  document.getElementById("btn-part2-next").addEventListener("click", () => {
    if (!validateQuestionGroup(PART2_QUESTIONS, "part2", "part2-error")) return;
    currentRecipientIndex = 0;
    renderPart3();
    showScreen("screen-part3");
  });

  document.getElementById("btn-quick-hug").addEventListener("click", () => {
    const r = getOtherMembers()[currentRecipientIndex];
    if (!r) return;
    const entry = getPrivateEntry(r.id);
    const hugLine = `Chúc ${r.name} năm ${CONFIG.nextYear} thật hạnh fuck, vui vẻ và rực rỡ! Gửi tới ${r.name} một cái ôm ấm áp thật chặt..(ewww)`;
    entry.letter = entry.letter.trim() ? `${entry.letter.trim()}\n${hugLine}` : hugLine;
    saveDraft();
    renderPart3();
    showToast(`Đã gửi thêm một cái ôm cho ${r.name} 🤗`);
  });

  document.getElementById("btn-part3-back").addEventListener("click", () => {
    showError("part3-error", "");
    if (currentRecipientIndex > 0) {
      currentRecipientIndex -= 1;
      renderPart3();
    } else {
      showScreen("screen-part2");
    }
  });

  document.getElementById("btn-part3-next").addEventListener("click", () => {
    const recipients = getOtherMembers();
    const current = recipients[currentRecipientIndex];
    const currentLetter = String(getPrivateEntry(current.id).letter || "").trim();
    if (!currentLetter) {
      showError("part3-error", `Viết ít nhất một lời chúc ngắn cho ${current.name} (hoặc bấm nút gửi cái ôm ở trên) nhé!`);
      const el = document.getElementById("priv-letter");
      if (el) el.focus();
      return;
    }

    showError("part3-error", "");
    if (currentRecipientIndex < recipients.length - 1) {
      currentRecipientIndex += 1;
      renderPart3();
    } else {
      renderReview();
      showScreen("screen-review");
    }
  });

  document.getElementById("btn-toggle-public-preview").addEventListener("click", (e) => {
    const box = document.getElementById("public-preview-box");
    const willOpen = box.classList.contains("hidden");
    box.classList.toggle("hidden", !willOpen);
    e.target.textContent = willOpen ? "Ẩn bớt" : "Xem trước";
  });

  document.getElementById("btn-edit-public").addEventListener("click", () => {
    renderQuestionGroup("part1-questions", PART1_QUESTIONS, "part1");
    showScreen("screen-part1");
  });

  document.getElementById("mode-manual").addEventListener("change", updateModeCardHighlight);
  document.getElementById("mode-emailjs").addEventListener("change", updateModeCardHighlight);

  document.getElementById("btn-review-back").addEventListener("click", () => {
    currentRecipientIndex = getOtherMembers().length - 1;
    renderPart3();
    showScreen("screen-part3");
  });

  document.getElementById("btn-send-now").addEventListener("click", () => {
    if (state.sendMode === "emailjs" && isEmailJsReady()) {
      handleAutoSendEmailJs();
    } else {
      openManualDoneScreen();
    }
  });

  document.getElementById("btn-switch-to-manual").addEventListener("click", () => {
    openManualDoneScreen();
  });

  document.getElementById("btn-wipe-draft").addEventListener("click", () => {
    clearDraft();
    showToast("Đã xóa sạch bản nháp trên thiết bị này cho an toàn, á hự..");
  });

  document.getElementById("btn-restart").addEventListener("click", () => {
    state = createEmptyState();
    currentRecipientIndex = 0;
    document.getElementById("draft-banner").classList.add("hidden");
    showScreen("screen-welcome");
  });
}

function init() {
  initFloatingBg();
  bindEvents();

  const saved = loadDraft();
  if (saved) {
    const who = getMember(saved.memberId);
    const nameLabel = who ? who.name : saved.nickname || "bạn";
    document.getElementById("draft-banner-text").textContent =
      `Phát hiện bản nháp viết dở của ${nameLabel}. Cưng muốn viết tiếp không?`;
    document.getElementById("draft-banner").classList.remove("hidden");
  }
}

init();