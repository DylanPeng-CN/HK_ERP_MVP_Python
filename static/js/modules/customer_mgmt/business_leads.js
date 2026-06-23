(function () {
  const PAGE_SIZE = 10;

  let currentLeadType = "all";
  let currentPage = 1;
  let totalPages = 1;
  let initialized = false;

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function formatFollowLog(days, count) {
    return `[ ${days}天 / ${count}次 ]`;
  }

  function formatAppointment(isoOrStr) {
    if (!isoOrStr) {
      return { date: "-", time: "" };
    }
    const normalized = String(isoOrStr).replace(" ", "T");
    const dt = new Date(normalized);
    if (Number.isNaN(dt.getTime())) {
      return { date: String(isoOrStr), time: "" };
    }
    const pad = (n) => String(n).padStart(2, "0");
    const date = `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
    const time = `${pad(dt.getHours())}:${pad(dt.getMinutes())}:${pad(dt.getSeconds())}`;
    return { date, time };
  }

  function getRoot() {
    return document.getElementById("subpanel-business_leads");
  }

  function getEl(id) {
    const root = getRoot();
    return root ? root.querySelector(`#${id}`) : document.getElementById(id);
  }

  function setLoading(isLoading) {
    const statusEl = getEl("leads-status");
    const tableWrap = getRoot()?.querySelector(".leads-table-wrap");
    const pagination = getEl("leads-pagination");

    if (!statusEl || !tableWrap || !pagination) {
      return;
    }

    if (isLoading) {
      statusEl.hidden = false;
      statusEl.className = "leads-status";
      statusEl.textContent = "加载中…";
      tableWrap.hidden = true;
      pagination.hidden = true;
    } else {
      tableWrap.hidden = false;
      pagination.hidden = false;
    }
  }

  function showEmpty(message) {
    const statusEl = getEl("leads-status");
    const tbody = getEl("leads-table-body");
    const tableWrap = getRoot()?.querySelector(".leads-table-wrap");
    const pagination = getEl("leads-pagination");

    if (!statusEl || !tbody || !tableWrap || !pagination) {
      return;
    }

    tbody.innerHTML = "";
    statusEl.hidden = false;
    statusEl.className = "leads-status";
    statusEl.textContent = message;
    tableWrap.hidden = true;
    pagination.hidden = true;
  }

  function showError(message) {
    const statusEl = getEl("leads-status");
    const tbody = getEl("leads-table-body");
    const tableWrap = getRoot()?.querySelector(".leads-table-wrap");
    const pagination = getEl("leads-pagination");

    if (!statusEl || !tbody || !tableWrap || !pagination) {
      return;
    }

    tbody.innerHTML = "";
    statusEl.hidden = false;
    statusEl.className = "leads-status is-error";
    statusEl.textContent = message;
    tableWrap.hidden = true;
    pagination.hidden = true;
  }

  function renderTable(items) {
    const statusEl = getEl("leads-status");
    const tbody = getEl("leads-table-body");

    if (!statusEl || !tbody) {
      return;
    }

    statusEl.hidden = true;

    if (!items.length) {
      showEmpty("暂无业务线索数据");
      return;
    }

    tbody.innerHTML = items
      .map((lead) => {
        const appt = formatAppointment(lead.appointment_time);
        const timeHtml = appt.time
          ? `<span class="appointment-time">${escapeHtml(appt.time)}</span>`
          : "";

        return `<tr>
          <td>${escapeHtml(lead.customer_name)}</td>
          <td>${escapeHtml(lead.phone)}</td>
          <td class="col-building">${escapeHtml(lead.building_name)}</td>
          <td class="col-follow">${escapeHtml(formatFollowLog(lead.follow_days, lead.follow_count))}</td>
          <td>
            <span class="appointment-date">${escapeHtml(appt.date)}</span>
            ${timeHtml}
          </td>
          <td>${escapeHtml(lead.follow_department)}</td>
          <td>${escapeHtml(lead.follow_user)}</td>
        </tr>`;
      })
      .join("");
  }

  function updatePagination(total, page, pageSize) {
    totalPages = Math.max(1, Math.ceil(total / pageSize));
    currentPage = page;

    const prevBtn = getEl("leads-prev-btn");
    const nextBtn = getEl("leads-next-btn");
    const pageInfo = getEl("leads-page-info");

    if (!prevBtn || !nextBtn || !pageInfo) {
      return;
    }

    prevBtn.disabled = page <= 1;
    nextBtn.disabled = page >= totalPages;
    pageInfo.textContent = `第 ${page} 页 / 共 ${totalPages} 页（共 ${total} 条）`;
  }

  async function fetchLeads() {
    if (!getRoot()) {
      return;
    }

    setLoading(true);

    const params = new URLSearchParams({
      lead_type: currentLeadType,
      page: String(currentPage),
      page_size: String(PAGE_SIZE),
    });

    try {
      const response = await fetch(`/api/business-leads?${params.toString()}`);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      setLoading(false);
      renderTable(data.items || []);
      updatePagination(data.total || 0, data.page || 1, data.page_size || PAGE_SIZE);
    } catch (error) {
      console.error("Failed to load business leads:", error);
      showError("加载业务线索失败，请稍后重试");
    }
  }

  function setActiveTab(leadType) {
    currentLeadType = leadType;
    currentPage = 1;

    getRoot()?.querySelectorAll(".lead-tab").forEach((tab) => {
      const isActive = tab.dataset.leadType === leadType;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", isActive ? "true" : "false");
    });
  }

  function bindEvents() {
    const root = getRoot();
    if (!root) {
      return;
    }

    root.querySelectorAll(".lead-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        if (tab.dataset.leadType === currentLeadType) {
          return;
        }
        setActiveTab(tab.dataset.leadType);
        fetchLeads();
      });
    });

    const prevBtn = getEl("leads-prev-btn");
    const nextBtn = getEl("leads-next-btn");
    if (!prevBtn || !nextBtn) {
      return;
    }

    prevBtn.addEventListener("click", () => {
      if (currentPage > 1) {
        currentPage -= 1;
        fetchLeads();
      }
    });

    nextBtn.addEventListener("click", () => {
      if (currentPage < totalPages) {
        currentPage += 1;
        fetchLeads();
      }
    });
  }

  function initBusinessLeads() {
    if (initialized) {
      return;
    }
    initialized = true;
    bindEvents();
  }

  function onCustomerMgmtActivated() {
    initBusinessLeads();
    fetchLeads();
  }

  window.BusinessLeadsPage = {
    init: initBusinessLeads,
    onActivated: onCustomerMgmtActivated,
    refresh: fetchLeads,
  };
})();
