(() => {
  "use strict";

  const STORAGE_KEY = "lucky_a11y_prefs_v1";

  const htmlEl = document.documentElement;
  const announcerEl = document.getElementById("live-announcer");

  const fontButtons = document.querySelectorAll("[data-font-scale]");
  const toggleContrastBtn = document.getElementById("toggle-contrast");
  const toggleSpacingBtn = document.getElementById("toggle-spacing");
  const toggleMotionBtn = document.getElementById("toggle-motion");
  const resetA11yBtn = document.getElementById("btn-reset-a11y");

  const readPageBtn = document.getElementById("btn-read-page");
  const heroListenBtn = document.getElementById("btn-hero-listen");
  const readMenuBtn = document.getElementById("btn-read-menu");
  const stopSpeechBtn = document.getElementById("btn-stop-speech");

  const filterButtons = document.querySelectorAll("[data-filter]");
  const menuCards = Array.from(document.querySelectorAll(".menu-card"));

  const orderNoteInput = document.getElementById("order-note");
  const orderSummaryList = document.getElementById("order-summary-list");
  const orderTotalEl = document.getElementById("order-total");
  const copyOrderBtn = document.getElementById("btn-copy-order");
  const clearOrderBtn = document.getElementById("btn-clear-order");

  const defaultPrefs = {
    fontScale: "normal",
    highContrast: false,
    wideSpacing: false,
    reducedMotion: false,
  };

  let prefs = loadPrefs();
  const orderState = new Map();

  function announce(message) {
    if (!announcerEl) return;
    announcerEl.textContent = "";
    window.setTimeout(() => {
      announcerEl.textContent = message;
    }, 30);
  }

  function loadPrefs() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultPrefs };
      return { ...defaultPrefs, ...JSON.parse(raw) };
    } catch {
      return { ...defaultPrefs };
    }
  }

  function savePrefs() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage errors in private browsing or restricted contexts.
    }
  }

  function applyPrefs() {
    htmlEl.classList.remove("font-large", "font-xlarge");
    if (prefs.fontScale === "large") htmlEl.classList.add("font-large");
    if (prefs.fontScale === "xlarge") htmlEl.classList.add("font-xlarge");

    htmlEl.classList.toggle("is-high-contrast", Boolean(prefs.highContrast));
    htmlEl.classList.toggle("is-wide-spacing", Boolean(prefs.wideSpacing));
    htmlEl.classList.toggle("is-reduced-motion", Boolean(prefs.reducedMotion));

    fontButtons.forEach((btn) => {
      const active = btn.dataset.fontScale === prefs.fontScale;
      btn.setAttribute("aria-pressed", String(active));
    });

    if (toggleContrastBtn) {
      toggleContrastBtn.setAttribute("aria-pressed", String(prefs.highContrast));
    }
    if (toggleSpacingBtn) {
      toggleSpacingBtn.setAttribute("aria-pressed", String(prefs.wideSpacing));
    }
    if (toggleMotionBtn) {
      toggleMotionBtn.setAttribute("aria-pressed", String(prefs.reducedMotion));
    }
  }

  fontButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      prefs.fontScale = btn.dataset.fontScale || "normal";
      applyPrefs();
      savePrefs();
      const labels = {
        normal: "Đã chuyển về cỡ chữ chuẩn.",
        large: "Đã bật cỡ chữ lớn.",
        xlarge: "Đã bật cỡ chữ rất lớn.",
      };
      announce(labels[prefs.fontScale] || "Đã đổi cỡ chữ.");
    });
  });

  if (toggleContrastBtn) {
    toggleContrastBtn.addEventListener("click", () => {
      prefs.highContrast = !prefs.highContrast;
      applyPrefs();
      savePrefs();
      announce(prefs.highContrast ? "Đã bật chế độ tương phản cao." : "Đã tắt chế độ tương phản cao.");
    });
  }

  if (toggleSpacingBtn) {
    toggleSpacingBtn.addEventListener("click", () => {
      prefs.wideSpacing = !prefs.wideSpacing;
      applyPrefs();
      savePrefs();
      announce(prefs.wideSpacing ? "Đã bật chế độ giãn chữ dễ đọc." : "Đã tắt chế độ giãn chữ.");
    });
  }

  if (toggleMotionBtn) {
    toggleMotionBtn.addEventListener("click", () => {
      prefs.reducedMotion = !prefs.reducedMotion;
      applyPrefs();
      savePrefs();
      announce(prefs.reducedMotion ? "Đã bật giảm chuyển động." : "Đã tắt giảm chuyển động.");
    });
  }

  if (resetA11yBtn) {
    resetA11yBtn.addEventListener("click", () => {
      prefs = { ...defaultPrefs };
      applyPrefs();
      savePrefs();
      stopSpeech();
      announce("Đã đặt lại tất cả cài đặt hỗ trợ tiếp cận về mặc định.");
    });
  }

  // =========================================================================
  // Text-to-Speech (Vietnamese)
  // =========================================================================
  function getVietnameseVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    return voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("vi")) || null;
  }

  function setSpeakingUI(isSpeaking) {
    if (stopSpeechBtn) stopSpeechBtn.hidden = !isSpeaking;
    if (readPageBtn) readPageBtn.setAttribute("aria-pressed", String(isSpeaking));
  }

  function stopSpeech() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingUI(false);
  }

  function speakText(text) {
    if (!("speechSynthesis" in window)) {
      announce("Trình duyệt hiện tại không hỗ trợ đọc giọng nói tự động.");
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "vi-VN";
    utterance.rate = 0.96;

    const viVoice = getVietnameseVoice();
    if (viVoice) utterance.voice = viVoice;

    utterance.onstart = () => setSpeakingUI(true);
    utterance.onend = () => setSpeakingUI(false);
    utterance.onerror = () => setSpeakingUI(false);

    setSpeakingUI(true);
    window.speechSynthesis.speak(utterance);
  }

  const introSpeechText =
    "Quán Hủ Tiếu LUCKY. Địa chỉ: 126B Nguyễn Trung Trực, Phường Long An, Tỉnh Tây Ninh. " +
    "Giờ mở cửa: từ 6 giờ sáng đến khi hết, thường hết khoảng 7 giờ sáng. " +
    "Các món hủ tiếu ăn kèm gồm: Hủ tiếu Sườn 45 nghìn đồng, Hủ tiếu Hải sản 40 nghìn đồng, " +
    "Hủ tiếu Thập cẩm 40 nghìn đồng, Hủ tiếu Giò heo 45 nghìn đồng, và Hủ tiếu Lòng heo 45 nghìn đồng.";

  const menuSpeechText =
    "Thực đơn Quán Hủ Tiếu LUCKY gồm 5 món: " +
    "1, Hủ tiếu Sườn: 45 nghìn đồng. " +
    "2, Hủ tiếu Hải sản: 40 nghìn đồng. " +
    "3, Hủ tiếu Thập cẩm: 40 nghìn đồng. " +
    "4, Hủ tiếu Giò heo: 45 nghìn đồng. " +
    "5, Hủ tiếu Lòng heo: 45 nghìn đồng.";

  if (readPageBtn) {
    readPageBtn.addEventListener("click", () => speakText(introSpeechText));
  }
  if (heroListenBtn) {
    heroListenBtn.addEventListener("click", () => speakText(introSpeechText));
  }
  if (readMenuBtn) {
    readMenuBtn.addEventListener("click", () => speakText(menuSpeechText));
  }
  if (stopSpeechBtn) {
    stopSpeechBtn.addEventListener("click", () => {
      stopSpeech();
      announce("Đã dừng đọc nội dung.");
    });
  }

  document.querySelectorAll(".speak-item-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const text = btn.dataset.speech;
      if (text) speakText(text);
    });
  });

  // =========================================================================
  // Clipboard Helpers
  // =========================================================================
  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
  }

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    const originalText = btn.textContent.trim();
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copyText || "";
      const label = btn.dataset.copyLabel || "nội dung";
      try {
        await copyToClipboard(text);
        btn.textContent = "Đã sao chép!";
        announce(`Đã sao chép ${label}.`);
        window.setTimeout(() => {
          btn.textContent = originalText;
        }, 2000);
      } catch {
        announce(`Không thể sao chép tự động ${label}, vui lòng sao chép thủ công.`);
      }
    });
  });

  // =========================================================================
  // Menu Filter
  // =========================================================================
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";
      filterButtons.forEach((item) => {
        item.setAttribute("aria-pressed", String(item === btn));
      });

      let visibleCount = 0;
      menuCards.forEach((card) => {
        const match = filter === "all" || card.dataset.price === filter;
        card.hidden = !match;
        if (match) visibleCount += 1;
      });

      announce(`Đang hiển thị ${visibleCount} món trong thực đơn.`);
    });
  });

  // =========================================================================
  // Accessible Quick Order Helper
  // =========================================================================
  function formatCurrency(amount) {
    return `${amount.toLocaleString("vi-VN")}đ`;
  }

  function buildOrderMessage() {
    const lines = ["Xin chào Quán Hủ Tiếu LUCKY, tôi muốn đặt:"];
    let total = 0;

    menuCards.forEach((card) => {
      const id = card.dataset.id;
      const qty = orderState.get(id) || 0;
      if (qty > 0) {
        const name = card.dataset.name;
        const price = Number(card.dataset.price || 0);
        const subtotal = qty * price;
        total += subtotal;
        lines.push(`- ${qty} tô ${name} (${formatCurrency(subtotal)})`);
      }
    });

    const note = orderNoteInput ? orderNoteInput.value.trim() : "";
    if (note) {
      lines.push(`Ghi chú: ${note}`);
    }
    lines.push(`Tổng tạm tính: ${formatCurrency(total)}`);
    return { text: lines.join("\n"), total };
  }

  function renderOrderSummary() {
    if (!orderSummaryList || !orderTotalEl) return;

    const selectedItems = [];
    let total = 0;

    menuCards.forEach((card) => {
      const id = card.dataset.id;
      const qty = orderState.get(id) || 0;
      const countEl = card.querySelector(".stepper__count");
      if (countEl) countEl.textContent = String(qty);

      if (qty > 0) {
        const name = card.dataset.name;
        const price = Number(card.dataset.price || 0);
        const subtotal = qty * price;
        total += subtotal;
        selectedItems.push({ name, qty, subtotal });
      }
    });

    orderSummaryList.innerHTML = "";

    if (selectedItems.length === 0) {
      const p = document.createElement("p");
      p.className = "order-empty";
      p.textContent = "Chưa chọn món nào. Hãy nhấn dấu + ở thực đơn bên trên.";
      orderSummaryList.appendChild(p);
    } else {
      const ul = document.createElement("ul");
      selectedItems.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = `${item.qty} × ${item.name} — ${formatCurrency(item.subtotal)}`;
        ul.appendChild(li);
      });
      orderSummaryList.appendChild(ul);
    }

    orderTotalEl.textContent = formatCurrency(total);

    const hasItems = selectedItems.length > 0;
    if (copyOrderBtn) copyOrderBtn.disabled = !hasItems;
    if (clearOrderBtn) clearOrderBtn.disabled = !hasItems;
  }

  menuCards.forEach((card) => {
    const id = card.dataset.id;
    const name = card.dataset.name;
    const incBtn = card.querySelector('[data-action="increase"]');
    const decBtn = card.querySelector('[data-action="decrease"]');

    if (incBtn) {
      incBtn.addEventListener("click", () => {
        const next = Math.min(99, (orderState.get(id) || 0) + 1);
        orderState.set(id, next);
        renderOrderSummary();
        announce(`Đã chọn ${next} tô ${name}.`);
      });
    }

    if (decBtn) {
      decBtn.addEventListener("click", () => {
        const current = orderState.get(id) || 0;
        const next = Math.max(0, current - 1);
        orderState.set(id, next);
        renderOrderSummary();
        if (current !== next) {
          announce(`Số lượng ${name} còn ${next} tô.`);
        }
      });
    }
  });

  if (orderNoteInput) {
    orderNoteInput.addEventListener("input", renderOrderSummary);
  }

  if (copyOrderBtn) {
    const defaultLabel = copyOrderBtn.textContent.trim();
    copyOrderBtn.addEventListener("click", async () => {
      const { text } = buildOrderMessage();
      try {
        await copyToClipboard(text);
        copyOrderBtn.textContent = "Đã sao chép đơn hàng!";
        announce("Đã sao chép nội dung đơn hàng.");
        window.setTimeout(() => {
          copyOrderBtn.textContent = defaultLabel;
        }, 2200);
      } catch {
        announce("Không thể sao chép đơn hàng tự động.");
      }
    });
  }

  if (clearOrderBtn) {
    clearOrderBtn.addEventListener("click", () => {
      orderState.clear();
      if (orderNoteInput) orderNoteInput.value = "";
      renderOrderSummary();
      announce("Đã xóa toàn bộ món đã chọn.");
    });
  }

  // Initialize on load
  applyPrefs();
  renderOrderSummary();
})();
