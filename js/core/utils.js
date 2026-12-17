// ========================================
// UTILITY / HELPER
// ========================================

function escapeHTML(str) {
    if (str === null || str === undefined) return '';

    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

// nanti pindah ke export
function exportToCSV(filename, headers, rows) {
    const csvContent = "data:text/csv;charset=utf-8," 
        + [headers.join(','), ...rows.map(e => e.map(val => `"${String(val).replace(/"/g, '""')}"`).join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// 1. PERBAIKAN: FORMULA HAVERSINE (Kalkulasi Jarak GPS ke Kilometer)
function calculateHaversineDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radius Bumi dalam KM
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a = 
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * 
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Hasil dalam KM
}

function compressImage(file, maxWidth = 1200, quality = 0.7) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = function(e) {
            const img = new Image();

            img.onload = function() {
                let width = img.width;
                let height = img.height;

                if (width > maxWidth) {
                    height = Math.round((height * maxWidth) / width);
                    width = maxWidth;
                }

                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;

                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                resolve(canvas.toDataURL('image/jpeg', quality));
            };

            img.onerror = reject;
            img.src = e.target.result;
        };

        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function formatDateIndo(dateObj) {
    return dateObj.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
}

// =========================================================================
// SISTEM NOTIFIKASI TOAST GLOBAL
// =========================================================================
window.showToast = window.showToast || function(message, type = 'info') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }

    container.className = 'fixed top-5 right-5 z-[9999] flex flex-col gap-2.5 max-w-sm w-[calc(100%-2.5rem)] pointer-events-none';

    const themes = {
        success: {
            bg: 'bg-slate-900/95 border-emerald-500/60 text-white',
            iconWrap: 'bg-emerald-500/20 text-emerald-400',
            icon: 'fa-circle-check'
        },
        error: {
            bg: 'bg-slate-900/95 border-rose-500/60 text-white',
            iconWrap: 'bg-rose-500/20 text-rose-400',
            icon: 'fa-circle-exclamation'
        },
        warning: {
            bg: 'bg-slate-900/95 border-amber-500/60 text-white',
            iconWrap: 'bg-amber-500/20 text-amber-400',
            icon: 'fa-triangle-exclamation'
        },
        info: {
            bg: 'bg-slate-900/95 border-cyan-500/60 text-white',
            iconWrap: 'bg-cyan-500/20 text-cyan-400',
            icon: 'fa-circle-info'
        }
    };

    const t = themes[type] || themes.info;
    const toast = document.createElement('div');
    toast.className = `pointer-events-auto flex items-center gap-3 px-4 py-3.5 rounded-2xl border backdrop-blur-xl shadow-2xl transition-all duration-300 translate-x-6 opacity-0 ${t.bg}`;
    toast.innerHTML = `
        <div class="w-8 h-8 rounded-xl ${t.iconWrap} flex items-center justify-center shrink-0">
            <i class="fa-solid ${t.icon} text-sm"></i>
        </div>
        <p class="text-xs font-extrabold leading-snug flex-1">${String(message)}</p>
        <button type="button" class="text-slate-400 hover:text-white text-xs px-1" onclick="this.parentElement.remove()">
            <i class="fa-solid fa-xmark"></i>
        </button>
    `;

    container.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.remove('translate-x-6', 'opacity-0');
    });

    setTimeout(() => {
        toast.classList.add('translate-x-6', 'opacity-0');
        setTimeout(() => toast.remove(), 300);
    }, 3500);
};

// =========================================================================
// KOMPRESI OTOMATIS GAMBAR (PREVENT LOCALSTORAGE QUOTA EXCEEDED)
// =========================================================================
window.compressImage = function(file, maxWidth = 800, maxHeight = 800, quality = 0.65) {
    return new Promise((resolve, reject) => {
        if (!file || !file.type || !file.type.startsWith('image/')) {
            return reject(new Error('File yang dipilih bukan gambar valid (JPG/PNG).'));
        }

        const reader = new FileReader();
        reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
        reader.onload = function(event) {
            const img = new Image();
            img.onerror = () => reject(new Error('Format gambar tidak didukung browser.'));
            img.onload = function() {
                let width = img.width;
                let height = img.height;

                if (width > maxWidth || height > maxHeight) {
                    const ratio = Math.min(maxWidth / width, maxHeight / height);
                    width = Math.round(width * ratio);
                    height = Math.round(height * ratio);
                }

                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;

                const ctx = canvas.getContext('2d');
                ctx.fillStyle = '#FFFFFF';
                ctx.fillRect(0, 0, width, height);
                ctx.drawImage(img, 0, 0, width, height);

                const compressedBase64 = canvas.toDataURL('image/jpeg', quality);
                resolve(compressedBase64);
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
    });
};

// =========================================================================
// LIGHTBOX PRATINJAU GAMBAR & INTERCEPTOR DATA:IMAGE (ANTI BLANK TAB)
// =========================================================================
window.openImagePreview = function(src, title = 'Pratinjau Bukti Foto') {
    if (!src) return;

    const existing = document.getElementById('fb-image-lightbox');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'fb-image-lightbox';
    overlay.className = 'fixed inset-0 z-[10000] bg-slate-950/90 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-6 animate-fadeIn';

    overlay.innerHTML = `
        <div class="w-full max-w-4xl flex items-center justify-between gap-3 mb-3 text-white">
            <div class="flex items-center gap-2.5 min-w-0">
                <div class="w-8 h-8 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                    <i class="fa-solid fa-image text-sm"></i>
                </div>
                <span class="text-xs sm:text-sm font-black truncate">${String(title)}</span>
            </div>
            <div class="flex items-center gap-2 shrink-0">
                <button type="button" id="fb-lb-newtab" class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] font-extrabold text-slate-200 transition-all flex items-center gap-1.5">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i> Tab Baru
                </button>
                <a id="fb-lb-download" href="${src}" download="bukti-latihan-${Date.now()}.jpg" class="px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-[11px] font-extrabold text-white transition-all flex items-center gap-1.5">
                    <i class="fa-solid fa-download"></i> Unduh
                </a>
                <button type="button" id="fb-lb-close" class="w-9 h-9 rounded-xl bg-rose-600/90 hover:bg-rose-500 text-white flex items-center justify-center transition-all">
                    <i class="fa-solid fa-xmark text-sm"></i>
                </button>
            </div>
        </div>

        <div id="fb-lb-stage" class="relative max-w-4xl max-h-[82vh] overflow-auto rounded-2xl border border-slate-700/80 bg-slate-900 shadow-2xl flex items-center justify-center p-2">
            <img id="fb-lb-img" src="${src}" alt="Pratinjau" class="max-h-[78vh] w-auto object-contain rounded-xl cursor-zoom-in transition-transform duration-200">
        </div>
        <p class="text-[11px] text-slate-400 font-semibold mt-2.5">Klik gambar untuk memperbesar • Tekan ESC atau klik area gelap untuk menutup</p>
    `;

    document.body.appendChild(overlay);

    const closeModal = () => {
        document.removeEventListener('keydown', escHandler);
        overlay.remove();
    };
    const escHandler = (ev) => {
        if (ev.key === 'Escape') closeModal();
    };

    document.addEventListener('keydown', escHandler);
    overlay.querySelector('#fb-lb-close').onclick = closeModal;
    overlay.addEventListener('click', (ev) => {
        if (ev.target === overlay) closeModal();
    });

    // Toggle zoom saat gambar diklik
    const imgEl = overlay.querySelector('#fb-lb-img');
    let zoomed = false;
    imgEl.onclick = (ev) => {
        ev.stopPropagation();
        zoomed = !zoomed;
        if (zoomed) {
            imgEl.classList.remove('max-h-[78vh]', 'w-auto', 'cursor-zoom-in');
            imgEl.classList.add('max-w-none', 'w-[140%]', 'cursor-zoom-out');
        } else {
            imgEl.classList.add('max-h-[78vh]', 'w-auto', 'cursor-zoom-in');
            imgEl.classList.remove('max-w-none', 'w-[140%]', 'cursor-zoom-out');
        }
    };

    // Konversi data:image ke Blob URL agar aman dibuka di tab baru tanpa blank screen
    overlay.querySelector('#fb-lb-newtab').onclick = () => {
        try {
            if (src.startsWith('data:image/')) {
                const parts = src.split(',');
                const mimeMatch = parts[0].match(/:(.*?);/);
                const mime = mimeMatch ? mimeMatch[1] : 'image/jpeg';
                const bstr = atob(parts[1]);
                const u8arr = new Uint8Array(bstr.length);
                for (let i = 0; i < bstr.length; i++) u8arr[i] = bstr.charCodeAt(i);
                const blobUrl = URL.createObjectURL(new Blob([u8arr], { type: mime }));
                window.open(blobUrl, '_blank');
            } else {
                window.open(src, '_blank');
            }
        } catch (err) {
            console.warn('Gagal membuka Blob tab baru:', err);
        }
    };
};

// Tangkap otomatis klik pada <a href="data:image/...">
document.addEventListener('click', function(e) {
    const anchor = e.target.closest('a[href^="data:image/"]');
    if (anchor) {
        e.preventDefault();
        e.stopPropagation();
        const imgInside = anchor.querySelector('img');
        const label = anchor.getAttribute('title') || (imgInside && imgInside.getAttribute('alt')) || 'Pratinjau Bukti Foto';
        window.openImagePreview(anchor.getAttribute('href'), label);
    }
}, true);

// Tangkap otomatis panggilan window.open("data:image/...")
if (!window._wrappedDataImageOpen) {
    window._wrappedDataImageOpen = true;
    const origWindowOpen = window.open;
    window.open = function(url, target, features) {
        if (typeof url === 'string' && url.startsWith('data:image/')) {
            window.openImagePreview(url, 'Pratinjau Bukti Foto');
            return null;
        }
        return origWindowOpen.call(window, url, target, features);
    };
}