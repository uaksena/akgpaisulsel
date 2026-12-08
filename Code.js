/**
 * ============================================================================
 * BACKEND SISTEM ASESMEN KOMPETENSI GURU PAI (AKG-PAI) SULSEL 2026
 * Bidang Pendidikan Agama Islam (PAIS) - Kanwil Kemenag Prov. Sulawesi Selatan
 * Copyright © uaksena 2026 | 2026 by MZH
 * ============================================================================
 */

const SHEET_MASTER = "Master_Responden";
const SHEET_MATRIKS = "Matriks_Pelatihan_TNA";
const SHEET_ADMINS = "Master_Admin_Akun";

const ALLOWED_ROLES = [
  "Guru PAI",
  "Pengawas PAI",
  "Admin",
  "Admin PAIS Kanwil"
];

// Daftar 24 Kabupaten/Kota di Provinsi Sulawesi Selatan
const KAB_KOTA_SULSEL_LIST = [
  "Kota Makassar", "Kota Parepare", "Kota Palopo", "Kab. Gowa", "Kab. Takalar",
  "Kab. Jeneponto", "Kab. Bantaeng", "Kab. Bulukumba", "Kab. Kepulauan Selayar",
  "Kab. Sinjai", "Kab. Bone", "Kab. Soppeng", "Kab. Wajo", "Kab. Maros",
  "Kab. Pangkajene dan Kepulauan", "Kab. Barru", "Kab. Pinrang", "Kab. Sidenreng Rappang",
  "Kab. Enrekang", "Kab. Tana Toraja", "Kab. Toraja Utara", "Kab. Luwu",
  "Kab. Luwu Utara", "Kab. Luwu Timur"
];

// Akun bawaan untuk Admin PAIS Kanwil (Super Admin), Admin Wilayah, dan 24 Pengawas PAI Kab/Kota
const DEFAULT_SEED_ACCOUNTS = [
  {
    id: "ADM-KANWIL-01",
    username: "superadmin_pais",
    nama: "Admin PAIS Kanwil Sulsel (Super Admin)",
    nip: "197501012000031001",
    email: "superadmin.pais@kemenag.go.id",
    role: "Admin PAIS Kanwil",
    wilayah: "Provinsi Sulawesi Selatan (Semua Kab/Kota)",
    passwordPlain: "KanwilPAIS@2026"
  },
  {
    id: "ADM-WIL-01",
    username: "admin_sulsel",
    nama: "Admin Bidang PAIS & Rekapitulasi Sulsel",
    nip: "198204122006041002",
    email: "admin.akgpai@kemenag.go.id",
    role: "Admin",
    wilayah: "Provinsi Sulawesi Selatan (Semua Kab/Kota)",
    passwordPlain: "AdminPAIS@2026"
  }
];

function buildAllSeedAccounts() {
  const list = DEFAULT_SEED_ACCOUNTS.slice();
  KAB_KOTA_SULSEL_LIST.forEach((kab, idx) => {
    const num = String(idx + 1).padStart(2, "0");
    const slug = kab
      .toLowerCase()
      .replace(/^(kota|kab\.)\s+/, "")
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_|_$/g, "");
    list.push({
      id: `PGW-${num}`,
      username: `pengawas_${slug}`,
      nama: `Pengawas PAI ${kab}`,
      nip: `1978${num}1520050110${num}`,
      email: `pengawas.${slug}@kemenag.go.id`,
      role: "Pengawas PAI",
      wilayah: kab,
      passwordPlain: `Pengawas${num}@2026`
    });
  });
  return list;
}

// Daftar 15 Program Diklat Resmi (Bagian E & F)
const DAFTAR_DIKLAT = [
  { id: "D01", nama: "Diklat Penyusunan Perangkat Ajar & Asesmen HOTS Kurikulum Merdeka" },
  { id: "D02", nama: "Pelatihan Deep Learning dan Pemanfaatan AI dalam Pembelajaran PAI" },
  { id: "D03", nama: "Workshop Pembelajaran Inklusif Ramah ABK" },
  { id: "D04", nama: "Diklat Teknis Substantif Materi PAI & Tahsin Al-Qur'an" },
  { id: "D05", nama: "Pelatihan Integrasi Ekoteologi dalam Kurikulum PAI" },
  { id: "D06", nama: "Pelatihan Penelitian Tindakan Kelas (PTK) dan Publikasi Ilmiah" },
  { id: "D07", nama: "Workshop Penguatan Karakter dan Psikologi Perkembangan Remaja" },
  { id: "D08", nama: "Pelatihan Kecerdasan Emosional (EQ) dan Etika Profesi Guru" },
  { id: "D09", nama: "Pelatihan Penguatan Moderasi Beragama dan Wawasan Kebangsaan" },
  { id: "D10", nama: "Workshop Pencegahan Perundungan (Anti-Bullying) dan Sekolah Ramah Anak" },
  { id: "D11", nama: "Pelatihan Literasi Digital dan Public Speaking" },
  { id: "D12", nama: "Diklat Bimbingan Konseling Islami dan Kesehatan Mental Remaja" },
  { id: "D13", nama: "Pelatihan Manajemen Pembinaan Kerohanian Islam (Rohis)" },
  { id: "D14", nama: "Pelatihan Manajemen Program Keagamaan & Budaya Religius Sekolah" },
  { id: "D15", nama: "Workshop Kepemimpinan Pembelajaran & Agen Perubahan" }
];

// Pemetaan Indikator (Skor 1-2) ke ID Diklat (Bagian F)
const MAP_INDIKATOR_DIKLAT = {
  "PD-01": ["D01"],
  "PD-02": ["D02"],
  "PD-03": ["D02"],
  "PD-04": ["D01", "D03"],
  "PR-01": ["D04"],
  "PR-02": ["D04"],
  "PR-03": ["D05"],
  "PR-04": ["D06"],
  "KP-01": ["D07"],
  "KP-02": ["D07"],
  "KP-03": ["D08"],
  "KP-04": ["D08"],
  "SO-01": ["D11"],
  "SO-02": ["D09"],
  "SO-03": ["D10"],
  "SO-04": ["D11"],
  "SP-01": ["D13"],
  "SP-02": ["D13"],
  "SP-03": ["D12"],
  "SP-04": ["D05", "D13"],
  "KM-01": ["D14"],
  "KM-02": ["D14"],
  "KM-03": ["D14"],
  "KM-04": ["D15"]
};

const INDIKATOR_CODES = [
  "PD-01","PD-02","PD-03","PD-04","PR-01","PR-02","PR-03","PR-04",
  "KP-01","KP-02","KP-03","KP-04","SO-01","SO-02","SO-03","SO-04",
  "SP-01","SP-02","SP-03","SP-04","KM-01","KM-02","KM-03","KM-04"
];

/**
 * Inisialisasi Otomatis Sheet Database jika belum tersedia
 */
function setupSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let sAdmins = ss.getSheetByName(SHEET_ADMINS);
  if (!sAdmins) {
    sAdmins = ss.insertSheet(SHEET_ADMINS);
    const adminHeaders = [
      "ID_Admin", "Tanggal_Daftar", "Username", "Nama_Lengkap", "NIP_Akun",
      "Email_Resmi", "Role_Akses", "Wilayah_Kab_Kota", "Password_Hash", "Status_Akun"
    ];
    sAdmins.appendRow(adminHeaders);
    sAdmins.getRange(1, 1, 1, adminHeaders.length)
      .setFontWeight("bold")
      .setBackground("#1e1b4b")
      .setFontColor("#ffffff");
    sAdmins.setFrozenRows(1);
  }

  // Pastikan seluruh akun bawaan (Super Admin, Admin, dan 24 Pengawas PAI Kab/Kota) tersedia tanpa duplikasi
  seedDefaultAccounts(sAdmins);
  
  let sMaster = ss.getSheetByName(SHEET_MASTER);
  if (!sMaster) {
    sMaster = ss.insertSheet(SHEET_MASTER);
    const headers = [
      "ID_Responden", "Timestamp", "Nama", "NIP_NUPTK", "NIK", "TTL", "Pendidikan",
      "Status_Peg", "Golongan", "NRG", "Sekolah", "NPSN", "Jenjang", "Status_Sekolah",
      "Kab_Kota", "No_WA", "Email", "Nama_Pengawas", "NIP_Pengawas",
      ...INDIKATOR_CODES,
      "Nilai_Pedagogik", "Nilai_Profesional", "Nilai_Kepribadian",
      "Nilai_Sosial", "Nilai_Spiritual", "Nilai_Kepemimpinan",
      "Total_Skor", "Nilai_Akhir", "Klaster", "Status_Validasi",
      "Usulan_Diklat_D1", "Rencana_Penerapan_D3", "Preferensi_D4", "Catatan_Validasi"
    ];
    sMaster.appendRow(headers);
    sMaster.getRange(1, 1, 1, headers.length)
      .setFontWeight("bold")
      .setBackground("#0f2942")
      .setFontColor("#ffffff");
    sMaster.setFrozenRows(1);
  }

  let sMatriks = ss.getSheetByName(SHEET_MATRIKS);
  if (!sMatriks) {
    sMatriks = ss.insertSheet(SHEET_MATRIKS);
    const diklatHeaders = DAFTAR_DIKLAT.map(d => `${d.id}: ${d.nama}`);
    const mHeaders = [
      "ID_Responden", "Nama_Guru", "NIP_NUPTK", "Sekolah", "Jenjang", "Kab_Kota",
      "Klaster", "Status_Validasi", ...diklatHeaders, "Total_Kebutuhan_Diklat"
    ];
    sMatriks.appendRow(mHeaders);
    sMatriks.getRange(1, 1, 1, mHeaders.length)
      .setFontWeight("bold")
      .setBackground("#064e3b")
      .setFontColor("#ffffff");
    sMatriks.setFrozenRows(1);
  }
}

/**
 * Menyisipkan akun bawaan (Admin PAIS Kanwil, Admin, dan 24 Pengawas PAI Kab/Kota) jika belum ada
 */
function seedDefaultAccounts(sAdmins) {
  const existingRows = sAdmins.getDataRange().getValues();
  const existingUsers = new Set();
  for (let i = 1; i < existingRows.length; i++) {
    existingUsers.add(String(existingRows[i][2] || "").trim().toLowerCase());
  }

  const timestamp = Utilities.formatDate(new Date(), "Asia/Makassar", "yyyy-MM-dd HH:mm:ss");
  const seeds = buildAllSeedAccounts();
  seeds.forEach(acc => {
    const uKey = acc.username.toLowerCase();
    if (!existingUsers.has(uKey)) {
      sAdmins.appendRow([
        acc.id,
        timestamp,
        acc.username,
        acc.nama,
        "'" + acc.nip,
        acc.email,
        acc.role,
        acc.wilayah,
        hashPassword(acc.passwordPlain),
        "Aktif"
      ]);
      existingUsers.add(uKey);
    }
  });
}

/**
 * Mendaftarkan akun baru (Guru PAI, Pengawas PAI, Admin, Admin PAIS Kanwil) ke sheet Master_Admin_Akun
 */
function registerAdminAccount(data) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sAdmins = ss.getSheetByName(SHEET_ADMINS);
  const rows = sAdmins.getDataRange().getValues();

  const usernameClean = String(data.username || "").trim().toLowerCase();
  const nipClean = String(data.nip || "").replace(/^'/, "").trim();
  const emailClean = String(data.email || "").trim().toLowerCase();
  const roleClean = String(data.role || "").trim();

  if (!usernameClean || !data.nama || !nipClean || !emailClean || !data.password || !roleClean || !data.wilayah) {
    return { status: "error", message: "Semua field wajib registrasi akun (termasuk Role, Username & Password) harus diisi." };
  }
  if (ALLOWED_ROLES.indexOf(roleClean) === -1) {
    return { status: "error", message: "Pilihan peran/role akun tidak valid." };
  }
  if (!/^[a-z0-9._-]{4,30}$/.test(usernameClean)) {
    return { status: "error", message: "Username minimal 4 karakter (huruf kecil, angka, titik, underscore, atau strip)." };
  }
  if (String(data.password).length < 6) {
    return { status: "error", message: "Password minimal 6 karakter." };
  }

  for (let i = 1; i < rows.length; i++) {
    const existingUser = String(rows[i][2]).trim().toLowerCase();
    const existingNip = String(rows[i][4]).replace(/^'/, "").trim();
    const existingEmail = String(rows[i][5]).trim().toLowerCase();
    if (existingUser === usernameClean || existingNip === nipClean || existingEmail === emailClean) {
      return { status: "error", message: "Username, NIP, atau Email sudah terdaftar." };
    }
  }

  const idAdmin = "USR-" + new Date().getTime().toString().slice(-6);
  const timestamp = Utilities.formatDate(new Date(), "Asia/Makassar", "yyyy-MM-dd HH:mm:ss");
  const passHash = hashPassword(data.password);
  const statusAkun = "Aktif";

  sAdmins.appendRow([
    idAdmin,
    timestamp,
    usernameClean,
    String(data.nama).trim(),
    "'" + nipClean,
    emailClean,
    roleClean,
    String(data.wilayah).trim(),
    passHash,
    statusAkun
  ]);

  return {
    status: "success",
    message: `Registrasi akun ${roleClean} berhasil! Silakan masuk menggunakan Username "${usernameClean}" dan Password Anda.`,
    admin: {
      idAdmin,
      username: usernameClean,
      nama: String(data.nama).trim(),
      nip: nipClean,
      email: emailClean,
      role: roleClean,
      wilayah: String(data.wilayah).trim(),
      status: statusAkun
    }
  };
}

/**
 * Autentikasi Login berdasarkan Role, Username (atau Email/NIP), dan Password
 */
function loginAdminAccount(identifier, password, expectedRole) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sAdmins = ss.getSheetByName(SHEET_ADMINS);
  const rows = sAdmins.getDataRange().getValues();

  const idClean = String(identifier || "").replace(/^'/, "").trim().toLowerCase();
  const passHash = hashPassword(password || "");
  const roleFilter = String(expectedRole || "").trim();

  for (let i = 1; i < rows.length; i++) {
    const rowUser = String(rows[i][2]).trim().toLowerCase();
    const rowNip = String(rows[i][4]).replace(/^'/, "").trim().toLowerCase();
    const rowEmail = String(rows[i][5]).trim().toLowerCase();
    const rowRole = String(rows[i][6]).trim();
    const rowHash = String(rows[i][8]).trim();
    const rowStatus = String(rows[i][9]).trim();

    if ((rowUser === idClean || rowNip === idClean || rowEmail === idClean) && rowHash === passHash) {
      if (roleFilter && rowRole !== roleFilter) {
        return {
          status: "error",
          message: `Akun ini terdaftar sebagai "${rowRole}", bukan "${roleFilter}". Silakan pilih peran yang sesuai.`
        };
      }
      if (rowStatus !== "Aktif") {
        return { status: "error", message: "Akun belum aktif atau dinonaktifkan." };
      }
      return {
        status: "success",
        message: `Login ${rowRole} berhasil.`,
        admin: {
          idAdmin: rows[i][0],
          username: rows[i][2],
          nama: rows[i][3],
          nip: String(rows[i][4]).replace(/^'/, ""),
          email: rows[i][5],
          role: rowRole,
          wilayah: rows[i][7],
          status: rowStatus
        }
      };
    }
  }

  return { status: "error", message: "Peran, Username/Email/NIP, atau Password tidak sesuai." };
}

/**
 * Reset / Lupa Password dengan verifikasi Username + Email + NIP
 */
function resetAdminPassword(payload) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sAdmins = ss.getSheetByName(SHEET_ADMINS);
  const rows = sAdmins.getDataRange().getValues();

  const usernameClean = String(payload.username || "").trim().toLowerCase();
  const nipClean = String(payload.nip || "").replace(/^'/, "").trim();
  const emailClean = String(payload.email || "").trim().toLowerCase();
  const newPassword = String(payload.newPassword || "");

  if (!usernameClean || !nipClean || !emailClean || !newPassword) {
    return { status: "error", message: "Lengkapi Username, NIP, Email Resmi, dan Password Baru." };
  }
  if (newPassword.length < 6) {
    return { status: "error", message: "Password baru minimal 6 karakter." };
  }

  for (let i = 1; i < rows.length; i++) {
    const rowUser = String(rows[i][2]).trim().toLowerCase();
    const rowNip = String(rows[i][4]).replace(/^'/, "").trim();
    const rowEmail = String(rows[i][5]).trim().toLowerCase();

    if (rowUser === usernameClean && rowNip === nipClean && rowEmail === emailClean) {
      sAdmins.getRange(i + 1, 9).setValue(hashPassword(newPassword));
      return {
        status: "success",
        message: `Password untuk akun "${rowUser}" berhasil diperbarui. Silakan login menggunakan password baru.`
      };
    }
  }

  return {
    status: "error",
    message: "Kombinasi Username, NIP, dan Email Resmi tidak ditemukan atau tidak cocok."
  };
}

function hashPassword(plainText) {
  const raw = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(plainText || ""));
  return raw.map(b => {
    const v = (b + 256) % 256;
    return ("0" + v.toString(16)).slice(-2);
  }).join("");
}

/**
 * Verifikasi kredensial akun untuk akses data sensitif
 */
function verifyAdminCredentials(identifier, password, expectedRole) {
  const auth = loginAdminAccount(identifier, password, expectedRole);
  return auth.status === "success";
}

/**
 * Mengambil Statistik Publik Ringkas untuk Grafik Rekapitulasi di Halaman Home
 */
function getPublicOverviewStats() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const mSheet = ss.getSheetByName(SHEET_MASTER);
  const matSheet = ss.getSheetByName(SHEET_MATRIKS);
  const mData = mSheet ? mSheet.getDataRange().getValues() : [];
  const matData = matSheet ? matSheet.getDataRange().getValues() : [];

  const klasterCounts = {
    "Klaster Utama": 0,
    "Klaster Madya": 0,
    "Klaster Pratama": 0,
    "Klaster Dasar": 0
  };
  const aspekSums = [0, 0, 0, 0, 0, 0];
  const kabCounts = {};
  let validatedCount = 0;

  for (let i = 1; i < mData.length; i++) {
    const row = mData[i];
    const kab = String(row[14] || "Lainnya");
    kabCounts[kab] = (kabCounts[kab] || 0) + 1;

    const klasterStr = String(row[51] || "");
    if (klasterStr.includes("Utama")) klasterCounts["Klaster Utama"]++;
    else if (klasterStr.includes("Madya")) klasterCounts["Klaster Madya"]++;
    else if (klasterStr.includes("Pratama")) klasterCounts["Klaster Pratama"]++;
    else if (klasterStr.includes("Dasar")) klasterCounts["Klaster Dasar"]++;

    if (String(row[52] || "").includes("Tervalidasi")) validatedCount++;

    for (let a = 0; a < 6; a++) {
      aspekSums[a] += Number(row[43 + a] || 0);
    }
  }

  const totalResp = Math.max(0, mData.length - 1);
  const avgAspek = aspekSums.map(s => totalResp > 0 ? Math.round((s / totalResp) * 10) / 10 : 0);

  const diklatDemand = DAFTAR_DIKLAT.map(d => ({ id: d.id, nama: d.nama, count: 0 }));
  for (let j = 1; j < matData.length; j++) {
    const mRow = matData[j];
    DAFTAR_DIKLAT.forEach((d, idx) => {
      const val = String(mRow[8 + idx] || "-");
      if (val !== "-") diklatDemand[idx].count++;
    });
  }
  diklatDemand.sort((a, b) => b.count - a.count);

  const topKab = Object.entries(kabCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([wilayah, jumlah]) => ({ wilayah, jumlah }));

  return {
    status: "success",
    overview: {
      totalResponden: totalResp,
      tervalidasi: validatedCount,
      klaster: klasterCounts,
      avgAspek: avgAspek,
      topDiklat: diklatDemand.slice(0, 6),
      topKab: topKab
    }
  };
}

/**
 * HTTP GET: Mengambil Data Matriks Pelatihan atau Statistik Rekapitulasi Home
 */
function doGet(e) {
  setupSheets();
  const action = (e && e.parameter && e.parameter.action) ? e.parameter.action : "ping";

  if (action === "getOverview") {
    return jsonResponse(getPublicOverviewStats());
  }
  
  if (action === "getMatrix") {
    const idParam = e.parameter.id || "";
    const passParam = e.parameter.password || "";
    const roleParam = e.parameter.role || "";
    if (!verifyAdminCredentials(idParam, passParam, roleParam)) {
      return jsonResponse({ status: "error", message: "Autentikasi gagal! Silakan login ulang." });
    }
    return jsonResponse(getMatrixAndStats());
  }
  
  return jsonResponse({ status: "ok", message: "API AKG-PAI Sulsel 2026 Aktif" });
}

/**
 * HTTP POST: Menerima Submit Asesmen Mandiri, Registrasi/Login/Reset Akun, atau Validasi Pengawas PAI
 */
function doPost(e) {
  setupSheets();
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const payload = JSON.parse(e.postData.contents);
    const action = payload.action;

    if (action === "submitAsesmen") {
      return jsonResponse(saveAssessment(payload.data));
    } else if (action === "registerAdmin") {
      return jsonResponse(registerAdminAccount(payload.adminData || {}));
    } else if (action === "loginAdmin") {
      return jsonResponse(loginAdminAccount(payload.identifier, payload.password, payload.role));
    } else if (action === "resetPassword") {
      return jsonResponse(resetAdminPassword(payload));
    } else if (action === "validateAsesmen") {
      if (!verifyAdminCredentials(payload.identifier, payload.password, payload.role)) {
        return jsonResponse({ status: "error", message: "Autentikasi tidak valid untuk validasi skor!" });
      }
      return jsonResponse(validateAssessment(payload));
    }
    return jsonResponse({ status: "error", message: "Aksi tidak dikenali" });
  } catch (err) {
    return jsonResponse({ status: "error", message: err.toString() });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Mesin Perhitungan Nilai Aspek, Nilai Akhir, Klaster Berjenjang, dan Matriks Diklat
 */
function evaluateScoresAndMatrix(scoresObj, usulanD1Ids) {
  const getVal = (k) => Number(scoresObj[k] || 1);
  
  const sumAspek = (prefix) => getVal(prefix+"-01") + getVal(prefix+"-02") + getVal(prefix+"-03") + getVal(prefix+"-04");
  const roundNilai = (sum) => Math.round((sum / 16) * 100);

  const sPD = sumAspek("PD"), nPD = roundNilai(sPD);
  const sPR = sumAspek("PR"), nPR = roundNilai(sPR);
  const sKP = sumAspek("KP"), nKP = roundNilai(sKP);
  const sSO = sumAspek("SO"), nSO = roundNilai(sSO);
  const sSP = sumAspek("SP"), nSP = roundNilai(sSP);
  const sKM = sumAspek("KM"), nKM = roundNilai(sKM);

  const totalSkor = sPD + sPR + sKP + sSO + sSP + sKM;
  const nilaiAkhir = Math.round((totalSkor / 96) * 100);
  const skorBTQ = getVal("PR-02");
  const minAspek = Math.min(nPD, nPR, nKP, nSO, nSP, nKM);

  // Penentuan Klaster Berjenjang (Lampiran Bagian E)
  let klaster = "Klaster Dasar (Pembinaan Intensif)";
  if (skorBTQ === 1 || nilaiAkhir <= 55) {
    klaster = "Klaster Dasar (Pembinaan Intensif)";
  } else if (nilaiAkhir >= 86 && minAspek >= 75 && skorBTQ >= 3) {
    klaster = "Klaster Utama (Inovator)";
  } else if (nilaiAkhir >= 71 && minAspek >= 65 && skorBTQ >= 3) {
    klaster = "Klaster Madya (Pengembang)";
  } else if (nilaiAkhir >= 56 && skorBTQ >= 2) {
    klaster = "Klaster Pratama (Pelaksana)";
  }

  // Pemetaan Matriks Pelatihan (Bagian F + Usulan D.1)
  let matriksRow = {};
  DAFTAR_DIKLAT.forEach(d => matriksRow[d.id] = "-");

  Object.keys(MAP_INDIKATOR_DIKLAT).forEach(ind => {
    const val = getVal(ind);
    if (val === 1 || val === 2) {
      MAP_INDIKATOR_DIKLAT[ind].forEach(dId => {
        if (val === 1) {
          matriksRow[dId] = "P1 (Skor 1)";
        } else if (val === 2 && matriksRow[dId] !== "P1 (Skor 1)") {
          matriksRow[dId] = "P2 (Skor 2)";
        }
      });
    }
  });

  (usulanD1Ids || []).forEach(dId => {
    if (!matriksRow.hasOwnProperty(dId)) return;
    if (matriksRow[dId] === "-") {
      matriksRow[dId] = "Usulan (D.1)";
    } else if (!matriksRow[dId].includes("+Usulan")) {
      matriksRow[dId] += " +Usulan";
    }
  });

  const totalKebutuhan = Object.values(matriksRow).filter(v => v !== "-").length;

  return {
    aspek: { nPD, nPR, nKP, nSO, nSP, nKM },
    totalSkor,
    nilaiAkhir,
    klaster,
    matriksRow,
    totalKebutuhan
  };
}

/**
 * Menyimpan Data Asesmen Baru ke Master_Responden & Matriks_Pelatihan_TNA
 */
function saveAssessment(data) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sMaster = ss.getSheetByName(SHEET_MASTER);
  const sMatriks = ss.getSheetByName(SHEET_MATRIKS);

  // Cek duplikasi NIP/NUPTK
  const existingData = sMaster.getDataRange().getValues();
  for (let i = 1; i < existingData.length; i++) {
    const existingNip = String(existingData[i][3]).replace(/^'/, "").trim();
    if (existingNip === String(data.nip).trim() && data.nip !== "") {
      return { status: "error", message: `NIP/NUPTK ${data.nip} sudah terdaftar dalam sistem!` };
    }
  }

  const idResp = "AKG-" + new Date().getTime().toString().slice(-6);
  const timestamp = Utilities.formatDate(new Date(), "Asia/Makassar", "yyyy-MM-dd HH:mm:ss");
  const evalResult = evaluateScoresAndMatrix(data.scores, data.usulanD1Ids);
  const scoreValues = INDIKATOR_CODES.map(c => Number(data.scores[c]));

  const rowMaster = [
    idResp, timestamp, data.nama, "'" + data.nip, "'" + (data.nik || ""), data.ttl, data.pendidikan,
    data.statusPeg, data.golongan, data.nrg, data.sekolah, "'" + (data.npsn || ""), data.jenjang, data.statusSekolah,
    data.kabKota, "'" + data.noWa, data.email, data.namaPengawas, "'" + (data.nipPengawas || ""),
    ...scoreValues,
    evalResult.aspek.nPD, evalResult.aspek.nPR, evalResult.aspek.nKP,
    evalResult.aspek.nSO, evalResult.aspek.nSP, evalResult.aspek.nKM,
    evalResult.totalSkor, evalResult.nilaiAkhir, evalResult.klaster, "Menunggu Validasi",
    JSON.stringify(data.usulanD1Detail || []),
    JSON.stringify(data.rencanaD3 || ""),
    JSON.stringify(data.preferensiD4 || {}),
    ""
  ];
  sMaster.appendRow(rowMaster);

  const diklatCols = DAFTAR_DIKLAT.map(d => evalResult.matriksRow[d.id]);
  const rowMatriks = [
    idResp, data.nama, "'" + data.nip, data.sekolah, data.jenjang, data.kabKota,
    evalResult.klaster, "Menunggu Validasi", ...diklatCols, evalResult.totalKebutuhan
  ];
  sMatriks.appendRow(rowMatriks);

  return {
    status: "success",
    idResponden: idResp,
    hasil: evalResult
  };
}

/**
 * Memperbarui Skor Hasil Validasi Pengawas PAI & Sinkronisasi Ulang Matriks
 */
function validateAssessment(payload) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sMaster = ss.getSheetByName(SHEET_MASTER);
  const sMatriks = ss.getSheetByName(SHEET_MATRIKS);
  const mData = sMaster.getDataRange().getValues();
  const matData = sMatriks.getDataRange().getValues();

  for (let i = 1; i < mData.length; i++) {
    if (mData[i][0] === payload.idResponden) {
      let usulanIds = [];
      try {
        const usulanDetail = JSON.parse(mData[i][53] || "[]");
        usulanIds = usulanDetail.map(u => u.id);
      } catch (e) {}

      const evalResult = evaluateScoresAndMatrix(payload.validatedScores, usulanIds);

      // Update 24 skor indikator (kolom ke-20 s.d. 43)
      const valArray = [INDIKATOR_CODES.map(code => Number(payload.validatedScores[code]))];
      sMaster.getRange(i + 1, 20, 1, 24).setValues(valArray);

      // Update rekap nilai aspek, total, nilai akhir, klaster, dan status (kolom 44 s.d. 53)
      sMaster.getRange(i + 1, 44, 1, 10).setValues([[
        evalResult.aspek.nPD, evalResult.aspek.nPR, evalResult.aspek.nKP,
        evalResult.aspek.nSO, evalResult.aspek.nSP, evalResult.aspek.nKM,
        evalResult.totalSkor, evalResult.nilaiAkhir, evalResult.klaster, "Tervalidasi Pengawas"
      ]]);

      // Update catatan validasi (kolom ke-57)
      sMaster.getRange(i + 1, 57).setValue(payload.catatan || "Tervalidasi sesuai instrumen");

      // Sinkronisasi baris pada Matriks_Pelatihan_TNA
      for (let j = 1; j < matData.length; j++) {
        if (matData[j][0] === payload.idResponden) {
          const diklatCols = DAFTAR_DIKLAT.map(d => evalResult.matriksRow[d.id]);
          sMatriks.getRange(j + 1, 7, 1, 18).setValues([[
            evalResult.klaster, "Tervalidasi Pengawas", ...diklatCols, evalResult.totalKebutuhan
          ]]);
          break;
        }
      }
      return { status: "success", message: "Validasi Pengawas & Matriks Pelatihan berhasil diperbarui!" };
    }
  }
  return { status: "error", message: "ID Responden tidak ditemukan" };
}

/**
 * Mengambil Seluruh Data Matriks untuk Dasbor Web
 */
function getMatrixAndStats() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const mData = ss.getSheetByName(SHEET_MASTER).getDataRange().getValues();
  const matData = ss.getSheetByName(SHEET_MATRIKS).getDataRange().getValues();

  const rows = [];
  for (let i = 1; i < matData.length; i++) {
    const r = matData[i];
    const mRow = mData[i] || [];
    let scores = {};
    INDIKATOR_CODES.forEach((c, idx) => { scores[c] = Number(mRow[19 + idx] || 1); });

    let diklatMap = {};
    DAFTAR_DIKLAT.forEach((d, idx) => {
      diklatMap[d.id] = r[8 + idx];
    });

    rows.push({
      id: r[0],
      nama: r[1],
      nip: String(r[2]).replace(/^'/, ""),
      sekolah: r[3],
      jenjang: r[4],
      kabKota: r[5],
      klaster: r[6],
      statusValidasi: r[7],
      diklat: diklatMap,
      totalKebutuhan: r[23],
      nilaiAkhir: Number(mRow[50] || 0),
      namaPengawas: mRow[17] || "",
      catatan: mRow[56] || "",
      scores: scores
    });
  }

  return {
    status: "success",
    daftarDiklat: DAFTAR_DIKLAT,
    data: rows
  };
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}