/* ============================================================
   ZDS OVERVIEW — SUPABASE READ
   File: js/zds/features/overview.js
   Fungsi: Seluruh lifecycle Overview: READ, CREATE, UPDATE, DELETE, validasi, modal, pencarian/pagination bila ditambahkan, dan tooltip. Tetap satu file saat ekstraksi awal karena fungsi-fungsinya berbagi scope.
   ============================================================ */

(function (window, document) {
  "use strict";

  function initializeOverview() {
    var tbody = document.getElementById("zds-service-tbody");
    var info = document.getElementById("zds-service-info");

    // Hanya bekerja pada Dashboard utama
    if (!tbody || !window.zdsSupabase) return;

    var tableBody = tbody;

    // GITHUB TARGET: js/zds/features/overview.js
    // FITUR: Pembukaan modal bersama untuk mode Tambah dan Edit.
    // GITHUB TARGET: js/zds/features/overview.js
    // FITUR: Modal bersama untuk mode Tambah dan Edit.
    // =========================================
    // ZDS OVERVIEW — BUKA MODAL TAMBAH / EDIT
    // =========================================

    var addButton = document.getElementById("zds-service-add");
    var serviceModalElement = document.getElementById("zds-service-modal");
    var serviceForm = document.getElementById("zds-service-form");
    var modalTitle = document.getElementById("zds-service-modal-title");
    var statusWrapper = document.getElementById("zds-service-status-wrapper");
    var statusField = document.getElementById("zds-service-status");
    var saveButton = document.getElementById("zds-service-save");

    var serviceModal = null;

    // Mode form dan ID layanan yang sedang diedit
    var serviceMode = "create";
    var editingServiceId = null;

    if (
      addButton &&
      serviceModalElement &&
      serviceForm &&
      window.bootstrap &&
      window.bootstrap.Modal
    ) {
      serviceModal = bootstrap.Modal.getOrCreateInstance(serviceModalElement);

      // =====================================
      // MODE TAMBAH LAYANAN
      // =====================================

      addButton.disabled = false;

      addButton.addEventListener("click", function () {
        serviceMode = "create";
        editingServiceId = null;

        serviceForm.reset();

        modalTitle.textContent = "Tambah Layanan";

        statusWrapper.classList.add("d-none");
        statusField.value = "true";

        document.getElementById("zds-service-interval").value = "30";

        saveButton.innerHTML =
          '<i class="mdi mdi-content-save me-1"></i> Simpan';

        saveButton.disabled = true;

        hideServiceFormMessage();

        fields.forEach(function (config) {
          var field = document.getElementById(config.id);
          var feedback = fieldFeedback[config.id];

          touchedFields[config.id] = false;

          if (field) {
            field.classList.remove("is-invalid");
            field.setCustomValidity("");
          }

          if (feedback) {
            feedback.textContent = "";
            feedback.style.display = "none";
          }
        });

        validateServiceForm();

        serviceModal.show();
      });
    } else {
      console.error(
        "[ZDS Overview] Komponen modal Tambah/Edit Layanan tidak tersedia.",
      );
    }

    // =====================================
    // MODE EDIT LAYANAN
    // =====================================

    function openEditService(item) {
      if (!serviceModal || !item || !item.id) {
        console.error("[ZDS EDIT] Modal atau ID layanan tidak tersedia.", item);
        return;
      }

      serviceMode = "edit";
      editingServiceId = item.id;

      serviceForm.reset();

      // Isi data layanan ke form
      document.getElementById("zds-service-name").value = item.layanan || "";

      document.getElementById("zds-service-email").value = item.email || "";

      document.getElementById("zds-service-description").value =
        item.deskripsi || "";

      document.getElementById("zds-service-url").value = item.url || "";

      document.getElementById("zds-service-last-accessed").value =
        item.terakhir_diakses || "";

      document.getElementById("zds-service-interval").value =
        item.interval_pemeriksaan_hari || 30;

      // Tampilkan status hanya pada mode Edit
      statusWrapper.classList.remove("d-none");

      statusField.value = item.status ? "true" : "false";

      modalTitle.textContent = "Edit Layanan";

      saveButton.innerHTML =
        '<i class="mdi mdi-content-save me-1"></i> Perbarui';

      hideServiceFormMessage();

      // Bersihkan status validasi sebelumnya
      fields.forEach(function (config) {
        var field = document.getElementById(config.id);
        var feedback = fieldFeedback[config.id];

        touchedFields[config.id] = false;

        if (field) {
          field.classList.remove("is-invalid");
          field.setCustomValidity("");
        }

        if (feedback) {
          feedback.textContent = "";
          feedback.style.display = "none";
        }
      });

      validateServiceForm();

      console.log(
        "[ZDS EDIT] Membuka layanan:",
        item.layanan,
        "| ID:",
        item.id,
      );

      serviceModal.show();
    }

    // GITHUB TARGET: js/zds/features/overview.js
    // FITUR: Validasi nama, email, deskripsi, URL, tanggal, dan interval.
    // GITHUB TARGET: js/zds/features/overview.js
    // FITUR: Validasi nama, email, deskripsi, URL, tanggal, dan interval.
    // =========================================
    // ZDS OVERVIEW — VALIDASI FORM
    // =========================================

    var saveButton = document.getElementById("zds-service-save");

    var fields = [
      {
        id: "zds-service-name",
        required: true,
        message: "Nama layanan wajib diisi.",
      },
      {
        id: "zds-service-email",
        required: true,
        message: "Email wajib diisi.",
      },
      {
        id: "zds-service-description",
        required: true,
        message: "Deskripsi layanan wajib diisi.",
      },
      {
        id: "zds-service-url",
        required: true,
        message: "URL layanan wajib diisi.",
      },
      {
        id: "zds-service-last-accessed",
        required: true,
        message: "Tanggal terakhir diakses wajib diisi.",
      },
      {
        id: "zds-service-interval",
        required: false,
        message: "Interval harus berupa bilangan bulat positif.",
      },
    ];

    var touchedFields = {};

    var fieldFeedback = {};

    fields.forEach(function (config) {
      var field = document.getElementById(config.id);

      if (!field) return;

      var feedback = document.createElement("div");

      feedback.className = "zds-field-error";

      var wrapper = field.closest(".input-group") || field;

      wrapper.insertAdjacentElement("afterend", feedback);

      fieldFeedback[config.id] = feedback;
    });

    function validateServiceField(config) {
      var field = document.getElementById(config.id);

      if (!field) return false;

      var value = field.value.trim();
      var message = "";

      field.setCustomValidity("");

      // Nama layanan dan deskripsi
      if (
        config.id === "zds-service-name" ||
        config.id === "zds-service-description"
      ) {
        if (!value) {
          message = config.message;
        }
      }

      // Email
      else if (config.id === "zds-service-email") {
        if (!value) {
          message = config.message;
        } else if (!field.validity.valid) {
          message = "Format alamat email tidak valid.";
        }
      }

      // URL
      else if (config.id === "zds-service-url") {
        if (!value) {
          message = config.message;
        } else {
          try {
            var parsedURL = new URL(value);

            if (
              parsedURL.protocol !== "http:" &&
              parsedURL.protocol !== "https:"
            ) {
              message = "URL harus menggunakan HTTP atau HTTPS.";
            }
          } catch (error) {
            message = "Masukkan URL yang valid.";
          }
        }
      }

      // Tanggal terakhir diakses
      else if (config.id === "zds-service-last-accessed") {
        var today = new Date();
        var todayString =
          today.getFullYear() +
          "-" +
          String(today.getMonth() + 1).padStart(2, "0") +
          "-" +
          String(today.getDate()).padStart(2, "0");

        field.max = todayString;

        if (!value) {
          message = config.message;
        } else if (value > todayString) {
          message = "Tanggal tidak boleh melebihi hari ini.";
        }
      }

      // Interval pemeriksaan
      else if (config.id === "zds-service-interval") {
        if (
          value !== "" &&
          (!/^[1-9]\d*$/.test(value) || !Number.isSafeInteger(Number(value)))
        ) {
          message = config.message;
        }
      }

      field.setCustomValidity(message);

      var isValid = field.checkValidity();

      field.classList.toggle(
        "is-invalid",
        touchedFields[config.id] === true && !isValid,
      );

      var feedback = fieldFeedback[config.id];

      if (feedback) {
        feedback.textContent = message;

        feedback.style.display =
          touchedFields[config.id] && !isValid ? "block" : "none";
      }

      return isValid;
    }

    function validateServiceForm() {
      var allValid = true;

      fields.forEach(function (config) {
        if (!validateServiceField(config)) {
          allValid = false;
        }
      });

      if (saveButton) {
        saveButton.disabled = !allValid;
      }

      return allValid;
    }

    // Validasi ketika pengguna mengetik atau mengubah nilai
    fields.forEach(function (config) {
      var field = document.getElementById(config.id);

      if (!field) return;

      function handleFieldChange() {
        touchedFields[config.id] = true;
        validateServiceForm();
      }

      field.addEventListener("input", handleFieldChange);
      field.addEventListener("change", handleFieldChange);
    });

    // Reset validasi ketika modal dibuka
    if (serviceModalElement) {
      serviceModalElement.addEventListener("show.bs.modal", function () {
        touchedFields = {};

        fields.forEach(function (config) {
          var field = document.getElementById(config.id);

          if (!field) return;

          field.classList.remove("is-invalid");
          field.setCustomValidity("");

          if (fieldFeedback[config.id]) {
            fieldFeedback[config.id].textContent = "";
            fieldFeedback[config.id].style.display = "none";
          }
        });

        validateServiceForm();
      });
    }

    // DELETE modal lama yang menggunakan markup statis dihapus.
    // Implementasi aktif berada pada blok DELETE dinamis di bawah
    // createActionButtons(), dengan satu modal yang dibuat satu kali.

    // GITHUB TARGET: js/zds/features/overview.js
    // FITUR: Insert/update, cek duplikasi, dan refresh tabel.
    // =========================================
    // ZDS OVERVIEW — CREATE / UPDATE LAYANAN
    // =========================================

    var formMessage = document.getElementById("zds-service-form-message");

    var isSavingService = false;

    // Normalisasi teks untuk pemeriksaan duplikasi
    function normalizeServiceValue(value) {
      return String(value || "")
        .trim()
        .toLowerCase();
    }

    // Tampilkan pesan kesalahan umum
    function showServiceFormMessage(message) {
      formMessage.classList.remove("alert-success");
      formMessage.classList.add("alert-danger");
      formMessage.textContent = message;
      formMessage.classList.remove("d-none");
    }

    // Tampilkan pesan keberhasilan
    function showServiceSuccessMessage(message) {
      formMessage.classList.remove("alert-danger");
      formMessage.classList.add("alert-success");
      formMessage.textContent = message;
      formMessage.classList.remove("d-none");
    }

    // Sembunyikan pesan umum
    function hideServiceFormMessage() {
      formMessage.textContent = "";
      formMessage.classList.add("d-none");
    }

    // Tampilkan kesalahan pada field tertentu
    function showServiceFieldError(fieldId, message) {
      var field = document.getElementById(fieldId);
      var feedback = fieldFeedback[fieldId];

      if (!field || !feedback) return;

      touchedFields[fieldId] = true;

      field.classList.add("is-invalid");

      feedback.textContent = message;
      feedback.style.display = "block";

      field.focus();
    }

    // Hapus pesan kesalahan lama saat pengguna memperbaiki input
    fields.forEach(function (config) {
      var field = document.getElementById(config.id);

      if (!field) return;

      field.addEventListener("input", hideServiceFormMessage);
      field.addEventListener("change", hideServiceFormMessage);
    });

    // Proses ketika tombol Simpan / Perbarui diklik
    saveButton.addEventListener("click", async function () {
      if (isSavingService) return;

      hideServiceFormMessage();

      // Pastikan seluruh input masih valid
      if (!validateServiceForm()) {
        return;
      }

      // Pastikan ID tersedia pada mode Edit
      if (serviceMode === "edit" && !editingServiceId) {
        showServiceFormMessage(
          "ID layanan tidak ditemukan. Tutup modal dan buka kembali layanan yang akan diedit.",
        );
        return;
      }

      var nameField = document.getElementById("zds-service-name");
      var emailField = document.getElementById("zds-service-email");
      var descriptionField = document.getElementById("zds-service-description");
      var urlField = document.getElementById("zds-service-url");
      var dateField = document.getElementById("zds-service-last-accessed");
      var intervalField = document.getElementById("zds-service-interval");

      // Ambil data form
      var serviceData = {
        layanan: nameField.value.trim(),
        deskripsi: descriptionField.value.trim(),
        email: emailField.value.trim(),
        url: urlField.value.trim(),
        terakhir_diakses: dateField.value,
        interval_pemeriksaan_hari:
          intervalField.value.trim() === "" ? 30 : Number(intervalField.value),
        status: serviceMode === "edit" ? statusField.value === "true" : true,
      };

      // Pengamanan tambahan interval
      if (
        !Number.isSafeInteger(serviceData.interval_pemeriksaan_hari) ||
        serviceData.interval_pemeriksaan_hari < 1
      ) {
        showServiceFieldError(
          "zds-service-interval",
          "Interval harus berupa bilangan bulat positif.",
        );
        return;
      }

      // Kunci proses
      isSavingService = true;

      var originalButtonHTML = saveButton.innerHTML;
      var duplicateField = null;
      var duplicateMessage = "";
      var operationSuccessful = false;
      var currentMode = serviceMode;

      saveButton.disabled = true;
      saveButton.innerHTML =
        '<span class="spinner-border spinner-border-sm me-2"></span>' +
        (currentMode === "edit" ? "Memperbarui..." : "Menyimpan...");

      // Cegah perubahan input selama proses
      var formControls = Array.from(
        serviceForm.querySelectorAll("input, textarea, select"),
      );

      formControls.forEach(function (field) {
        field.disabled = true;
      });

      try {
        // =====================================
        // PEMERIKSAAN DUPLIKASI
        // =====================================

        var duplicateResult = await window.zdsSupabase
          .from("layanan")
          .select("id,layanan,url");

        if (duplicateResult.error) {
          throw duplicateResult.error;
        }

        var existingRecords = duplicateResult.data || [];

        var normalizedName = normalizeServiceValue(serviceData.layanan);

        var normalizedURL = normalizeServiceValue(serviceData.url);

        // Abaikan record yang sedang diedit
        var otherRecords = existingRecords.filter(function (item) {
          return currentMode !== "edit" || item.id !== editingServiceId;
        });

        var duplicateName = otherRecords.some(function (item) {
          return normalizeServiceValue(item.layanan) === normalizedName;
        });

        var duplicateURL = otherRecords.some(function (item) {
          return normalizeServiceValue(item.url) === normalizedURL;
        });

        if (duplicateName) {
          duplicateField = "zds-service-name";
          duplicateMessage = "Nama layanan ini sudah terdaftar.";
          return;
        }

        if (duplicateURL) {
          duplicateField = "zds-service-url";
          duplicateMessage = "URL layanan ini sudah digunakan.";
          return;
        }

        // =====================================
        // CREATE ATAU UPDATE KE SUPABASE
        // =====================================

        var databaseResult;

        if (currentMode === "edit") {
          console.log("[ZDS UPDATE] Memperbarui layanan:", editingServiceId);

          databaseResult = await window.zdsSupabase
            .from("layanan")
            .update(serviceData)
            .eq("id", editingServiceId)
            .select("id")
            .single();
        } else {
          console.log("[ZDS CREATE] Menyimpan layanan baru...");

          databaseResult = await window.zdsSupabase
            .from("layanan")
            .insert([serviceData])
            .select("id")
            .single();
        }

        if (databaseResult.error) {
          throw databaseResult.error;
        }

        if (!databaseResult.data) {
          throw new Error("Database tidak mengembalikan ID layanan.");
        }

        operationSuccessful = true;

        console.group(
          currentMode === "edit"
            ? "[ZDS UPDATE] BERHASIL"
            : "[ZDS CREATE] BERHASIL",
        );

        console.log(
          currentMode === "edit"
            ? "Data layanan berhasil diperbarui."
            : "Data layanan berhasil ditambahkan.",
        );

        console.log("ID:", databaseResult.data.id);
        console.table(serviceData);

        console.groupEnd();

        // =====================================
        // MUAT ULANG DATA TABEL
        // =====================================

        var refreshSuccessful = true;

        try {
          await loadServices();
        } catch (refreshError) {
          refreshSuccessful = false;

          console.error(
            "[ZDS Overview] Data tersimpan, tetapi tabel gagal dimuat ulang:",
            refreshError,
          );
        }

        // =====================================
        // RESET FORM KHUSUS MODE CREATE
        // =====================================

        if (currentMode === "create") {
          serviceForm.reset();

          intervalField.value = "30";
          statusField.value = "true";

          fields.forEach(function (config) {
            var field = document.getElementById(config.id);
            var feedback = fieldFeedback[config.id];

            touchedFields[config.id] = false;

            if (field) {
              field.classList.remove("is-invalid");
              field.setCustomValidity("");
            }

            if (feedback) {
              feedback.textContent = "";
              feedback.style.display = "none";
            }
          });

          validateServiceForm();
        }

        // =====================================
        // PESAN KEBERHASILAN
        // =====================================

        if (refreshSuccessful) {
          showServiceSuccessMessage(
            currentMode === "edit"
              ? "Layanan berhasil diperbarui dan tabel telah diperbarui."
              : "Layanan berhasil ditambahkan dan tabel telah diperbarui.",
          );
        } else {
          showServiceSuccessMessage(
            currentMode === "edit"
              ? "Layanan berhasil diperbarui, tetapi tabel belum berhasil dimuat ulang. Silakan muat ulang halaman."
              : "Layanan berhasil disimpan, tetapi tabel belum berhasil dimuat ulang. Silakan muat ulang halaman.",
          );
        }
      } catch (error) {
        console.error("[ZDS Overview] Proses CREATE / UPDATE gagal:", error);

        // Tangani kemungkinan duplikasi dari database
        if (error && error.code === "23505") {
          var checkResult = await window.zdsSupabase
            .from("layanan")
            .select("id,layanan,url");

          if (!checkResult.error) {
            var currentRecords = checkResult.data || [];

            var otherCurrentRecords = currentRecords.filter(function (item) {
              return currentMode !== "edit" || item.id !== editingServiceId;
            });

            var nameExists = otherCurrentRecords.some(function (item) {
              return (
                normalizeServiceValue(item.layanan) ===
                normalizeServiceValue(serviceData.layanan)
              );
            });

            var urlExists = otherCurrentRecords.some(function (item) {
              return (
                normalizeServiceValue(item.url) ===
                normalizeServiceValue(serviceData.url)
              );
            });

            if (nameExists) {
              duplicateField = "zds-service-name";
              duplicateMessage = "Nama layanan ini sudah terdaftar.";
            } else if (urlExists) {
              duplicateField = "zds-service-url";
              duplicateMessage = "URL layanan ini sudah digunakan.";
            }
          }

          if (!duplicateField) {
            showServiceFormMessage(
              "Nama layanan atau URL sudah digunakan oleh data lain.",
            );
          }
        } else if (error && error.code === "42501") {
          showServiceFormMessage(
            "Akses penyimpanan ditolak. Periksa hak akses dan kebijakan RLS Supabase.",
          );
        } else {
          showServiceFormMessage(
            currentMode === "edit"
              ? "Layanan gagal diperbarui. Periksa koneksi dan hak akses database, lalu coba kembali."
              : "Layanan gagal disimpan. Periksa koneksi dan hak akses database, lalu coba kembali.",
          );
        }
      } finally {
        // Aktifkan kembali seluruh input
        formControls.forEach(function (field) {
          field.disabled = false;
        });

        // Pulihkan tombol
        saveButton.innerHTML = originalButtonHTML;

        isSavingService = false;

        // Periksa ulang validasi jika modal masih terbuka
        if (serviceModalElement.classList.contains("show")) {
          validateServiceForm();

          if (duplicateField) {
            showServiceFieldError(duplicateField, duplicateMessage);

            saveButton.disabled = true;
          }

          if (operationSuccessful && currentMode === "create") {
            saveButton.disabled = true;
          }
        } else {
          saveButton.disabled = true;
        }
      }
    });

    // GITHUB TARGET: js/zds/features/overview.js
    // FITUR: Tooltip usia untuk pointer, layar sentuh, dan keyboard.
    // GITHUB TARGET: js/zds/features/overview.js
    // FITUR: Tooltip indikator usia untuk pointer, sentuh, dan keyboard.
    // =========================================
    // TOOLTIP INFORMASI USIA
    // =========================================

    var tooltip = document.createElement("div");

    tooltip.className = "zds-age-tooltip";
    tooltip.setAttribute("role", "tooltip");

    document.body.appendChild(tooltip);

    var activeInfoButton = null;
    var tooltipTimer = null;

    function positionTooltip(button) {
      var rect = button.getBoundingClientRect();

      tooltip.style.left = "0px";
      tooltip.style.top = "0px";

      var tooltipRect = tooltip.getBoundingClientRect();

      var left = rect.left;
      var top = rect.bottom + 9;

      // Pastikan tooltip tidak keluar dari sisi layar
      left = Math.max(
        8,
        Math.min(left, window.innerWidth - tooltipRect.width - 8),
      );

      // Jika ruang di bawah tidak cukup, tampilkan di atas
      if (top + tooltipRect.height > window.innerHeight - 8) {
        top = rect.top - tooltipRect.height - 9;

        tooltip.classList.add("zds-tooltip-above");
      } else {
        tooltip.classList.remove("zds-tooltip-above");
      }

      tooltip.style.left = left + "px";
      tooltip.style.top = top + "px";
    }

    function showTooltip(button) {
      if (!button) return;

      clearTimeout(tooltipTimer);

      activeInfoButton = button;

      var tooltipContent = button.getAttribute("data-tooltip");

      tooltip.replaceChildren();

      var indicators = [
        {
          color: "green",
          label: "Hijau",
          description: "Usia kurang dari 70% interval pemeriksaan.",
        },
        {
          color: "yellow",
          label: "Kuning",
          description: "Usia mencapai 70% hingga 100% interval pemeriksaan.",
        },
        {
          color: "red",
          label: "Merah",
          description: "Usia sudah melebihi interval pemeriksaan.",
        },
      ];

      indicators.forEach(function (item) {
        var row = document.createElement("div");
        row.className = "zds-tooltip-row";

        var dot = document.createElement("span");
        dot.className = "zds-tooltip-dot zds-tooltip-" + item.color;

        var text = document.createElement("span");
        var label = document.createElement("strong");

        label.textContent = item.label + ": ";

        text.appendChild(label);
        text.appendChild(document.createTextNode(item.description));

        row.appendChild(dot);
        row.appendChild(text);

        tooltip.appendChild(row);
      });

      tooltip.classList.add("zds-tooltip-visible");

      button.setAttribute("aria-expanded", "true");

      positionTooltip(button);
    }

    function hideTooltip() {
      clearTimeout(tooltipTimer);

      tooltip.classList.remove("zds-tooltip-visible");

      if (activeInfoButton) {
        activeInfoButton.setAttribute("aria-expanded", "false");
      }

      activeInfoButton = null;
    }

    function scheduleHideTooltip() {
      clearTimeout(tooltipTimer);

      tooltipTimer = setTimeout(function () {
        hideTooltip();
      }, 120);
    }

    // Hover desktop
    document.addEventListener("pointerover", function (event) {
      var button = event.target.closest(".zds-age-info");

      if (!button || event.pointerType === "touch") return;

      showTooltip(button);
    });

    document.addEventListener("pointerout", function (event) {
      var button = event.target.closest(".zds-age-info");

      if (!button || event.pointerType === "touch") return;

      if (button.contains(event.relatedTarget)) return;

      scheduleHideTooltip();
    });

    // Klik untuk layar sentuh dan desktop
    document.addEventListener("click", function (event) {
      var button = event.target.closest(".zds-age-info");

      if (button) {
        event.preventDefault();

        if (activeInfoButton === button) {
          hideTooltip();
        } else {
          showTooltip(button);
        }

        return;
      }

      if (!tooltip.contains(event.target)) {
        hideTooltip();
      }
    });

    // Dukungan keyboard
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        hideTooltip();
        return;
      }

      if (
        (event.key === "Enter" || event.key === " ") &&
        event.target.closest(".zds-age-info")
      ) {
        event.preventDefault();

        var button = event.target.closest(".zds-age-info");

        if (activeInfoButton === button) {
          hideTooltip();
        } else {
          showTooltip(button);
        }
      }
    });

    // Tutup tooltip saat halaman digulir atau diubah ukurannya
    window.addEventListener("scroll", hideTooltip, true);
    window.addEventListener("resize", hideTooltip);

    function showMessage(message, className) {
      tableBody.replaceChildren();

      var row = document.createElement("tr");
      var cell = document.createElement("td");

      cell.colSpan = 9;
      cell.className = className || "text-center py-4";
      cell.textContent = message;

      row.appendChild(cell);
      tableBody.appendChild(row);
    }

    function formatDate(value) {
      if (!value) return "-";

      var parts = value.split("-");

      if (parts.length !== 3) return "-";

      var date = new Date(
        Number(parts[0]),
        Number(parts[1]) - 1,
        Number(parts[2]),
      );

      if (isNaN(date.getTime())) return "-";

      return new Intl.DateTimeFormat("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }).format(date);
    }

    function calculateAge(dateValue) {
      var parts = dateValue.split("-");

      if (parts.length !== 3) return null;

      var year = Number(parts[0]);
      var month = Number(parts[1]);
      var day = Number(parts[2]);

      var dateUTC = Date.UTC(year, month - 1, day);

      var now = new Date();

      var todayUTC = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());

      var age = Math.floor((todayUTC - dateUTC) / 86400000);

      if (
        !Number.isFinite(age) ||
        age < 0 ||
        new Date(year, month - 1, day).getFullYear() !== year ||
        new Date(year, month - 1, day).getMonth() !== month - 1 ||
        new Date(year, month - 1, day).getDate() !== day
      ) {
        return null;
      }

      return age;
    }

    function createCell(value, className) {
      var cell = document.createElement("td");

      if (className) {
        cell.className = className;
      }

      cell.textContent = value == null ? "-" : String(value);

      return cell;
    }

    function createBadge(value, active) {
      var badge = document.createElement("span");

      badge.className =
        "badge " + (active ? "zds-service-active" : "zds-service-inactive");

      badge.textContent = value;

      return badge;
    }

    function createAgeBadge(age, interval) {
      var badge = document.createElement("span");

      badge.className = "zds-age-indicator";

      if (age < interval * 0.7) {
        badge.classList.add("zds-age-green");
      } else if (age <= interval) {
        badge.classList.add("zds-age-yellow");
      } else {
        badge.classList.add("zds-age-red");
      }

      badge.textContent = age + " hari";

      return badge;
    }

    function createLink(url) {
      var cell = document.createElement("td");

      try {
        var parsed = new URL(url);

        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
          cell.textContent = "-";
          return cell;
        }

        var link = document.createElement("a");

        link.href = parsed.href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.className = "btn btn-outline-primary btn-sm";
        link.innerHTML = '<i class="mdi mdi-open-in-new"></i> Buka';

        cell.appendChild(link);
      } catch (error) {
        cell.textContent = "-";
      }

      return cell;
    }

    // GITHUB TARGET: js/zds/features/overview.js
    // FITUR: Membuat tombol aksi Edit dan Hapus per baris.
    // GITHUB TARGET: js/zds/features/overview.js
    // FITUR: Pembuatan tombol aksi Edit dan Hapus pada setiap baris.
    // ZDS OVERVIEW — TOMBOL AKSI EDIT / DELETE
    function createActionButtons(item) {
      var cell = document.createElement("td");

      var edit = document.createElement("button");
      edit.type = "button";
      edit.className = "btn btn-outline-primary btn-sm zds-action-button";
      edit.disabled = false;
      edit.title = "Edit layanan";
      edit.setAttribute("aria-label", "Edit layanan " + item.layanan);
      edit.innerHTML = '<i class="mdi mdi-pencil"></i>';

      edit.addEventListener("click", function () {
        openEditService(item);
      });

      var remove = document.createElement("button");
      remove.type = "button";
      remove.className = "btn btn-outline-danger btn-sm zds-action-button";
      remove.disabled = false;
      remove.title = "Hapus layanan";
      remove.setAttribute("aria-label", "Hapus layanan " + item.layanan);
      remove.innerHTML = '<i class="mdi mdi-delete"></i>';

      remove.addEventListener("click", function () {
        openDeleteService(item);
      });

      cell.appendChild(edit);
      cell.appendChild(remove);

      return cell;
    }

    // GITHUB TARGET: js/zds/features/overview.js
    // FITUR: Modal konfirmasi dinamis dan penghapusan record Supabase.
    // ============================================================
    // ZDS OVERVIEW — DELETE LAYANAN
    // ============================================================

    var deleteModalElement = null;
    var deleteModalInstance = null;
    var pendingDeleteService = null;
    var isDeletingService = false;

    function initializeDeleteModal() {
      if (deleteModalInstance) {
        return true;
      }

      if (!window.bootstrap || !window.bootstrap.Modal) {
        console.error("[ZDS DELETE] Bootstrap Modal tidak tersedia.");
        return false;
      }

      deleteModalElement = document.createElement("div");
      deleteModalElement.className = "modal fade";
      deleteModalElement.id = "zds-delete-modal";
      deleteModalElement.tabIndex = -1;
      deleteModalElement.setAttribute("aria-hidden", "true");

      deleteModalElement.innerHTML = `
          <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
              <div class="modal-header">
                <h5 class="modal-title">Konfirmasi Hapus</h5>
                <button type="button" class="btn-close"
                  data-bs-dismiss="modal" aria-label="Tutup"></button>
              </div>

              <div class="modal-body">
                <p class="mb-2">
                  Apakah kamu yakin ingin menghapus layanan ini?
                </p>

                <div class="alert alert-warning mb-0">
                  <strong id="zds-delete-service-name"></strong>
                  <div class="small mt-1">
                    Data yang dihapus tidak dapat dikembalikan.
                  </div>
                </div>

                <div id="zds-delete-message"
                  class="alert alert-danger d-none mt-3 mb-0"
                  role="alert"></div>
              </div>

              <div class="modal-footer">
                <button type="button"
                  class="btn btn-light"
                  data-bs-dismiss="modal"
                  id="zds-delete-cancel">
                  Batal
                </button>

                <button type="button"
                  class="btn btn-danger"
                  id="zds-delete-confirm">
                  <i class="mdi mdi-delete me-1"></i>
                  Hapus
                </button>
              </div>
            </div>
          </div>
        `;

      document.body.appendChild(deleteModalElement);

      deleteModalInstance =
        bootstrap.Modal.getOrCreateInstance(deleteModalElement);

      var confirmButton = deleteModalElement.querySelector(
        "#zds-delete-confirm",
      );

      var cancelButton = deleteModalElement.querySelector("#zds-delete-cancel");

      confirmButton.addEventListener("click", deleteService);

      deleteModalElement.addEventListener("hidden.bs.modal", function () {
        if (!isDeletingService) {
          pendingDeleteService = null;
        }
      });

      return true;
    }

    function openDeleteService(item) {
      if (!item || !item.id) {
        console.error("[ZDS DELETE] Data layanan tidak valid.");
        return;
      }

      if (!initializeDeleteModal()) {
        return;
      }

      pendingDeleteService = item;

      var serviceName = deleteModalElement.querySelector(
        "#zds-delete-service-name",
      );

      var message = deleteModalElement.querySelector("#zds-delete-message");

      var confirmButton = deleteModalElement.querySelector(
        "#zds-delete-confirm",
      );

      serviceName.textContent = item.layanan;
      message.textContent = "";
      message.classList.add("d-none");

      confirmButton.disabled = false;
      confirmButton.innerHTML = '<i class="mdi mdi-delete me-1"></i> Hapus';

      deleteModalInstance.show();

      console.log(
        "[ZDS DELETE] Konfirmasi penghapusan:",
        item.layanan,
        "| ID:",
        item.id,
      );
    }

    async function deleteService() {
      if (isDeletingService || !pendingDeleteService) {
        return;
      }

      var confirmButton = deleteModalElement.querySelector(
        "#zds-delete-confirm",
      );

      var cancelButton = deleteModalElement.querySelector("#zds-delete-cancel");

      var message = deleteModalElement.querySelector("#zds-delete-message");

      var serviceId = pendingDeleteService.id;
      var serviceName = pendingDeleteService.layanan;

      isDeletingService = true;
      confirmButton.disabled = true;
      cancelButton.disabled = true;

      confirmButton.innerHTML =
        '<span class="spinner-border spinner-border-sm me-1"></span> Menghapus...';

      message.classList.add("d-none");

      try {
        var result = await window.zdsSupabase
          .from("layanan")
          .delete()
          .eq("id", serviceId)
          .select("id")
          .single();

        if (result.error) {
          throw result.error;
        }

        if (!result.data) {
          throw new Error(
            "Data layanan tidak ditemukan atau tidak dapat dihapus.",
          );
        }

        console.log(
          "[ZDS DELETE] Berhasil menghapus:",
          serviceName,
          "| ID:",
          serviceId,
        );

        pendingDeleteService = null;

        deleteModalInstance.hide();

        await loadServices();
      } catch (error) {
        console.error("[ZDS DELETE] Gagal menghapus:", error);

        message.textContent =
          error.code === "42501"
            ? "Kamu tidak memiliki izin untuk menghapus layanan ini."
            : error.message || "Terjadi kesalahan saat menghapus layanan.";

        message.classList.remove("d-none");
      } finally {
        isDeletingService = false;

        confirmButton.disabled = false;
        cancelButton.disabled = false;

        confirmButton.innerHTML = '<i class="mdi mdi-delete me-1"></i> Hapus';
      }
    }

    // =========================================
    // ZDS OVERVIEW — SEARCH & PAGINATION
    // =========================================

    var allServices = [];
    var currentPage = 1;
    var pageSize = 10;

    var searchInput = document.getElementById("zds-service-search");
    var pageSizeSelect = document.getElementById("zds-service-page-size");
    var pagination = document.getElementById("zds-service-pagination");

    // =========================================
    // FILTER DATA BERDASARKAN PENCARIAN
    // =========================================

    function getFilteredServices() {
      var keyword = searchInput ? searchInput.value.trim().toLowerCase() : "";

      if (!keyword) {
        return allServices;
      }

      return allServices.filter(function (item) {
        return (
          String(item.layanan || "")
            .toLowerCase()
            .includes(keyword) ||
          String(item.deskripsi || "")
            .toLowerCase()
            .includes(keyword) ||
          String(item.email || "")
            .toLowerCase()
            .includes(keyword)
        );
      });
    }

    // =========================================
    // MEMBUAT ITEM PAGINATION
    // =========================================

    function createPaginationItem(label, page, options) {
      options = options || {};

      var item = document.createElement("li");
      item.className = "page-item";

      if (options.disabled) {
        item.classList.add("disabled");
      }

      if (options.active) {
        item.classList.add("active");
      }

      var button = document.createElement("button");
      button.type = "button";
      button.className = "page-link";
      button.textContent = label;

      if (options.disabled) {
        button.disabled = true;
      } else {
        button.setAttribute("data-page", String(page));
      }

      if (options.active) {
        button.setAttribute("aria-current", "page");
      }

      item.appendChild(button);
      return item;
    }

    // =========================================
    // RENDER PAGINATION DINAMIS
    // =========================================

    function renderPagination(totalPages) {
      if (!pagination) return;

      pagination.replaceChildren();

      // Tombol Sebelumnya
      pagination.appendChild(
        createPaginationItem("Sebelumnya", currentPage - 1, {
          disabled: currentPage <= 1,
        }),
      );

      // Maksimal lima nomor halaman ditampilkan
      var startPage = Math.max(1, currentPage - 2);
      var endPage = Math.min(totalPages, startPage + 4);

      startPage = Math.max(1, endPage - 4);

      for (var page = startPage; page <= endPage; page++) {
        pagination.appendChild(
          createPaginationItem(String(page), page, {
            active: page === currentPage,
          }),
        );
      }

      // Tombol Berikutnya
      pagination.appendChild(
        createPaginationItem("Berikutnya", currentPage + 1, {
          disabled: currentPage >= totalPages,
        }),
      );
    }

    // =========================================
    // RENDER DATA SESUAI FILTER DAN HALAMAN
    // =========================================

    function renderCurrentPage() {
      var filteredServices = getFilteredServices();

      var totalRecords = filteredServices.length;

      var totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));

      // Pastikan halaman aktif tetap valid
      if (currentPage > totalPages) {
        currentPage = totalPages;
      }

      var startIndex = (currentPage - 1) * pageSize;

      var endIndex = Math.min(startIndex + pageSize, totalRecords);

      var pageRecords = filteredServices.slice(startIndex, endIndex);

      renderPagination(totalPages);

      if (totalRecords === 0) {
        if (allServices.length === 0) {
          showMessage("Belum ada data layanan.", "zds-empty");
          info.textContent = "Menampilkan 0 data layanan";
        } else {
          showMessage(
            "Tidak ada layanan yang cocok dengan pencarian.",
            "zds-empty",
          );

          info.textContent =
            "Menampilkan 0 dari " + allServices.length + " data";
        }

        return;
      }

      renderRows(pageRecords, startIndex);

      info.textContent =
        "Menampilkan " +
        (startIndex + 1) +
        "–" +
        endIndex +
        " dari " +
        totalRecords +
        " data";
    }

    // =========================================
    // EVENT PENCARIAN
    // =========================================

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        currentPage = 1;
        renderCurrentPage();
      });
    }

    // =========================================
    // EVENT JUMLAH DATA PER HALAMAN
    // =========================================

    if (pageSizeSelect) {
      pageSizeSelect.addEventListener("change", function () {
        pageSize =
          pageSizeSelect.value === "all"
            ? Infinity
            : Math.max(1, Number(pageSizeSelect.value) || 10);

        currentPage = 1;
        renderCurrentPage();
      });
    }

    // =========================================
    // EVENT NAVIGASI HALAMAN
    // =========================================

    if (pagination) {
      pagination.addEventListener("click", function (event) {
        var button = event.target.closest("button[data-page]");

        if (!button || button.disabled) return;

        var requestedPage = Number(button.getAttribute("data-page"));

        if (!Number.isInteger(requestedPage) || requestedPage < 1) {
          return;
        }

        currentPage = requestedPage;
        renderCurrentPage();
      });
    }

    // =========================================
    // RENDER ROW TABEL
    // =========================================

    function renderRows(records, startIndex) {
      tableBody.replaceChildren();

      if (!records || records.length === 0) {
        showMessage("Belum ada data layanan.", "zds-empty");
        return;
      }

      records.forEach(function (item, index) {
        var row = document.createElement("tr");

        var age = calculateAge(item.terakhir_diakses);
        var interval = Number(item.interval_pemeriksaan_hari) || 30;

        row.appendChild(createCell(startIndex + index + 1));

        var nameCell = createCell(item.layanan, "zds-service-name");
        row.appendChild(nameCell);

        row.appendChild(createCell(item.deskripsi, "zds-service-description"));

        var statusCell = document.createElement("td");
        statusCell.appendChild(
          createBadge(item.status ? "Aktif" : "Nonaktif", item.status),
        );
        row.appendChild(statusCell);

        row.appendChild(createCell(item.email, "zds-service-email"));

        row.appendChild(createLink(item.url));

        row.appendChild(createCell(formatDate(item.terakhir_diakses)));

        var ageCell = document.createElement("td");

        if (age === null) {
          ageCell.textContent = "Tidak valid";
        } else {
          ageCell.appendChild(createAgeBadge(age, interval));
        }

        row.appendChild(ageCell);

        row.appendChild(createActionButtons(item));

        tableBody.appendChild(row);
      });
    }

    async function loadServices() {
      showMessage("Memuat data layanan...", "text-center py-4");
      info.textContent = "Memuat data...";

      try {
        var result = await window.zdsSupabase
          .from("layanan")
          .select(
            "id,layanan,deskripsi,status,email,url,terakhir_diakses,interval_pemeriksaan_hari",
          )
          .order("layanan", { ascending: true });

        if (result.error) {
          throw result.error;
        }

        // Simpan seluruh data hasil READ
        allServices = result.data || [];

        // Kembali ke halaman pertama setelah data dimuat ulang
        currentPage = 1;

        // Render mengikuti pencarian dan jumlah data per halaman
        renderCurrentPage();

        console.log(
          "[ZDS Overview] READ berhasil:",
          allServices.length,
          "data.",
        );
      } catch (error) {
        console.error("[ZDS Overview] Gagal mengambil data:", error);

        allServices = [];

        showMessage(
          "Data layanan gagal dimuat. Silakan muat ulang halaman atau periksa koneksi.",
          "zds-error",
        );

        info.textContent = "Gagal memuat data";

        if (pagination) {
          renderPagination(1);
        }
      }
    }

    loadServices();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeOverview);
  } else {
    initializeOverview();
  }
})(window, document);
