export default function ProfilePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-10">
      {/* 1. Header Banner & Profil Utama */}
      <div className="relative overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-sm">
        {/* Banner Background Decorative */}
        <div className="h-32 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600" />

        <div className="px-6 pb-6 pt-0 relative flex flex-col md:flex-row md:items-end justify-between gap-4">
          {/* Avatar & Info Singkat */}
          <div className="flex items-end gap-4 -mt-12">
            <div className="w-24 h-24 rounded-2xl bg-white p-1 shadow-md border-2 border-white">
              <div className="w-full h-full rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white text-3xl font-bold">
                🏡
              </div>
            </div>
            <div className="mb-1">
              <h1 className="text-xl font-bold text-slate-800">
                Keluarga Pratama
              </h1>
              <p className="text-xs font-medium text-slate-500 flex items-center gap-1">
                📍 Bandung, Jawa Barat • Joined Jan 2026
              </p>
            </div>
          </div>

          {/* Action Button */}
          <button className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold transition-all shadow-sm flex items-center gap-2 self-start md:self-auto">
            ✏️ Edit Profil
          </button>
        </div>
      </div>

      {/* 2. Grid Informasi Utama */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Detail Ringkas / Stats (Kiri) */}
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-slate-800 border-b pb-3 border-slate-100">
              📊 Ringkasan Keluarga
            </h2>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center text-slate-600">
                <span>Kepala Keluarga</span>
                <span className="font-semibold text-slate-800">
                  Budi Pratama
                </span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>Total Anggota</span>
                <span className="font-semibold text-slate-800">4 Orang</span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>Status Rumah</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 font-semibold text-[10px]">
                  Milik Sendiri
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Daftar Anggota Keluarga (Kanan - Span 2) */}
        <div className="md:col-span-2 space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b pb-3 border-slate-100">
              <h2 className="text-sm font-bold text-slate-800">
                👨‍👩‍👧‍👦 Anggota Keluarga
              </h2>
              <button className="text-xs text-blue-600 font-semibold hover:underline">
                + Tambah
              </button>
            </div>

            {/* List Anggota */}
            <div className="space-y-3">
              {[
                { name: "Budi Pratama", role: "Ayah / Kepala Keluarga", icon: "👨" },
                { name: "Siti Rahma", role: "Ibu", icon: "👩" },
                { name: "Amira Pratama", role: "Anak Pertama", icon: "👧" },
                { name: "Rizky Pratama", role: "Anak Kedua", icon: "👦" },
              ].map((member, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-xl border border-slate-50 bg-slate-50/50 hover:bg-slate-50 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white border border-slate-100 flex items-center justify-center text-lg shadow-xs">
                      {member.icon}
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-slate-800">
                        {member.name}
                      </h3>
                      <p className="text-[11px] text-slate-500">
                        {member.role}
                      </p>
                    </div>
                  </div>
                  <button className="text-xs text-slate-400 hover:text-slate-600">
                    •••
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}