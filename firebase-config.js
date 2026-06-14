// Firebase config — safe to expose in frontend apps (rules protect the data)
const _fbConfig = {
    apiKey: "AIzaSyCRd3BofWywlUKGTAHM-iv6jG_KipvtVEM",
    authDomain: "race-training-lab.firebaseapp.com",
    projectId: "race-training-lab",
    storageBucket: "race-training-lab.firebasestorage.app",
    messagingSenderId: "169776998537",
    appId: "1:169776998537:web:40399b601d9cd5cf80be58",
    measurementId: "G-M96DTZEJLP"
};

firebase.initializeApp(_fbConfig);
const _auth = firebase.auth();
const _db   = firebase.firestore();

// ── Auth ─────────────────────────────────────────────────────────────────
function signInWithGoogle() {
    const provider = new firebase.auth.GoogleAuthProvider();
    _auth.signInWithPopup(provider).catch(e => console.error('Sign-in failed:', e));
}

function signOutUser() {
    _auth.signOut();
}

// ── Race config sync ──────────────────────────────────────────────────────
async function saveRaceConfigToCloud() {
    const user = _auth.currentUser;
    if (!user) return;
    const config = {
        id:        localStorage.getItem('race_id')        || 'Marathon',
        name:      localStorage.getItem('race_name')      || 'Marathon',
        km:        parseFloat(localStorage.getItem('race_km'))       || 42.195,
        weeks:     parseInt(localStorage.getItem('race_weeks'))      || 18,
        peakLong:  parseFloat(localStorage.getItem('race_peakLong')) || 35,
        goalHours: parseFloat(localStorage.getItem('marathonGoalHours')) || 4,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
    };
    await _db.collection('users').doc(user.uid).set({ raceConfig: config }, { merge: true });
    showToast('Plan saved to cloud ☁️');
}

async function loadRaceConfigFromCloud() {
    const user = _auth.currentUser;
    if (!user) return null;
    try {
        const doc = await _db.collection('users').doc(user.uid).get();
        if (!doc.exists) return null;
        const c = doc.data().raceConfig;
        if (!c) return null;
        localStorage.setItem('race_id',       c.id       || 'Marathon');
        localStorage.setItem('race_name',     c.name     || 'Marathon');
        localStorage.setItem('race_km',       c.km       || 42.195);
        localStorage.setItem('race_weeks',    c.weeks    || 18);
        localStorage.setItem('race_peakLong', c.peakLong || 35);
        if (c.goalHours) localStorage.setItem('marathonGoalHours', c.goalHours);
        return c;
    } catch(e) { console.error('Load config error:', e); return null; }
}

// ── Progress tracking (Activity 3) ────────────────────────────────────────
async function saveProgress(weekIdx, dayKey, done) {
    const user = _auth.currentUser;
    if (!user) return;
    await _db.collection('users').doc(user.uid)
        .collection('progress').doc(`week_${weekIdx}`)
        .set({ [dayKey]: done }, { merge: true });
}

async function loadAllProgress() {
    const user = _auth.currentUser;
    if (!user) return {};
    try {
        const snap = await _db.collection('users').doc(user.uid).collection('progress').get();
        const result = {};
        snap.forEach(doc => { result[doc.id] = doc.data(); });
        return result;
    } catch(e) { return {}; }
}

// ── Toast notification ────────────────────────────────────────────────────
function showToast(msg) {
    let t = document.getElementById('fbToast');
    if (!t) {
        t = document.createElement('div');
        t.id = 'fbToast';
        t.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9999;padding:10px 18px;border-radius:10px;background:#1e293b;border:1px solid #334155;color:#e2e8f0;font-size:13px;font-weight:600;box-shadow:0 8px 32px rgba(0,0,0,.4);transition:opacity .3s;';
        document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.opacity = '1';
    clearTimeout(t._timer);
    t._timer = setTimeout(() => { t.style.opacity = '0'; }, 2500);
}

// ── Auth state observer — updates every page's header ────────────────────
_auth.onAuthStateChanged(async (user) => {
    const bar = document.getElementById('authBar');
    if (!bar) return;

    if (user) {
        const avatar = user.photoURL
            ? `<img src="${user.photoURL}" alt="" class="w-7 h-7 rounded-full border-2 border-orange-500">`
            : `<div class="w-7 h-7 rounded-full border-2 border-orange-500 bg-orange-500/30 flex items-center justify-center text-xs font-black text-orange-400">${(user.displayName||'U')[0]}</div>`;

        bar.innerHTML = `
            <div class="flex items-center gap-2">
                ${avatar}
                <span class="text-xs font-semibold text-slate-300 hidden sm:block max-w-[120px] truncate">${user.displayName || user.email}</span>
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 border border-green-500/30">● Synced</span>
                <button onclick="signOutUser()" class="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 cursor-pointer transition-colors border border-slate-600">Sign out</button>
            </div>`;

        const config = await loadRaceConfigFromCloud();
        if (config) {
            if (typeof renderGoals   === 'function') renderGoals();
            if (typeof renderWeek    === 'function') renderWeek();
            if (typeof loadProgressUI === 'function') loadProgressUI();
        }
    } else {
        bar.innerHTML = `
            <button onclick="signInWithGoogle()" class="flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 cursor-pointer transition-colors">
                <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path fill="#EA4335" d="M5.26 9.77A7.5 7.5 0 0112 4.5c1.9 0 3.63.7 4.97 1.83l3.5-3.5A12 12 0 000 12c0 1.97.48 3.82 1.32 5.45l3.94-3.05A7.5 7.5 0 015.26 9.77z"/>
                    <path fill="#34A853" d="M12 19.5a7.48 7.48 0 01-6.74-4.18l-3.94 3.05A12 12 0 0012 24c3.22 0 6.14-1.2 8.37-3.17l-3.7-2.87A7.47 7.47 0 0112 19.5z"/>
                    <path fill="#4A90D9" d="M20.67 12.23c0-.77-.07-1.51-.19-2.23H12v4.23h4.86a4.17 4.17 0 01-1.82 2.74l3.7 2.87C20.1 17.95 20.67 15.2 20.67 12.23z"/>
                    <path fill="#FBBC05" d="M5.26 14.4A7.5 7.5 0 014.5 12c0-.84.14-1.66.4-2.4L1.32 6.55A12 12 0 000 12c0 1.97.48 3.82 1.32 5.45l3.94-3.05z"/>
                </svg>
                Sign in with Google
            </button>`;
    }
});
