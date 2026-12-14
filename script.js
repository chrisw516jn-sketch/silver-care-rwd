// Navigation
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        btn.classList.add('active');
        const section = btn.dataset.section;
        document.getElementById(section).classList.add('active');
    });
});

// LocalStorage helpers
function getData(key) {
    return JSON.parse(localStorage.getItem(key) || '[]');
}
function setData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// ===== Medications =====
function loadMeds() {
    const meds = getData('meds');
    const container = document.getElementById('med-list');
    container.innerHTML = '';
    if (meds.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:#7f8c8d;">尚無用藥紀錄，請新增。</p>';
        return;
    }
    meds.forEach((med, index) => {
        const div = document.createElement('div');
        div.className = 'item-card' + (med.taken ? ' taken' : '');
        div.innerHTML = `
            <div class="item-info">
                <h3>${med.name}</h3>
                <p>劑量：${med.dose || '未填'} | 時間：${med.time}</p>
                ${med.taken ? '<p style="color:#27ae60;">✓ 已服用</p>' : ''}
            </div>
            <div class="item-actions">
                ${!med.taken ? `<button class="btn-small btn-taken" onclick="markTaken(${index})">已服用</button>` : ''}
                <button class="btn-small btn-delete" onclick="deleteMed(${index})">刪除</button>
            </div>
        `;
        container.appendChild(div);
    });
}

document.getElementById('med-form').addEventListener('submit', e => {
    e.preventDefault();
    const meds = getData('meds');
    meds.push({
        name: document.getElementById('med-name').value.trim(),
        dose: document.getElementById('med-dose').value.trim(),
        time: document.getElementById('med-time').value,
        taken: false,
        date: new Date().toLocaleDateString('zh-TW')
    });
    setData('meds', meds);
    e.target.reset();
    loadMeds();
});

function markTaken(index) {
    const meds = getData('meds');
    meds[index].taken = true;
    setData('meds', meds);
    loadMeds();
}

function deleteMed(index) {
    if (confirm('確定要刪除這筆用藥紀錄嗎？')) {
        const meds = getData('meds');
        meds.splice(index, 1);
        setData('meds', meds);
        loadMeds();
    }
}

// ===== Contacts =====
function loadContacts() {
    const contacts = getData('contacts');
    const container = document.getElementById('contact-list');
    container.innerHTML = '';
    if (contacts.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:#7f8c8d;">尚無聯絡人，請新增家人或照護者。</p>';
        return;
    }
    contacts.forEach((c, index) => {
        const div = document.createElement('div');
        div.className = 'item-card';
        div.innerHTML = `
            <div class="item-info">
                <h3>${c.name}</h3>
                <p>${c.rel || '聯絡人'} | <a href="tel:${c.phone}" style="color:#3498db;font-weight:bold;">${c.phone}</a></p>
            </div>
            <div class="item-actions">
                <a href="tel:${c.phone}" class="btn-small btn-taken" style="text-decoration:none;">撥打</a>
                <button class="btn-small btn-delete" onclick="deleteContact(${index})">刪除</button>
            </div>
        `;
        container.appendChild(div);
    });
}

document.getElementById('contact-form').addEventListener('submit', e => {
    e.preventDefault();
    const contacts = getData('contacts');
    contacts.push({
        name: document.getElementById('contact-name').value.trim(),
        phone: document.getElementById('contact-phone').value.trim(),
        rel: document.getElementById('contact-rel').value.trim()
    });
    setData('contacts', contacts);
    e.target.reset();
    loadContacts();
});

function deleteContact(index) {
    if (confirm('確定要刪除這位聯絡人嗎？')) {
        const contacts = getData('contacts');
        contacts.splice(index, 1);
        setData('contacts', contacts);
        loadContacts();
    }
}

// ===== Check-ins =====
function loadCheckins() {
    const checkins = getData('checkins');
    const container = document.getElementById('checkin-list');
    container.innerHTML = '';
    if (checkins.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:#7f8c8d;">尚無打卡紀錄。</p>';
        return;
    }
    // Show latest first
    [...checkins].reverse().slice(0, 10).forEach(c => {
        const div = document.createElement('div');
        div.className = 'item-card';
        div.innerHTML = `
            <div class="item-info">
                <h3>${c.date}</h3>
                <p>心情：${c.mood} | 喝水：${c.water} 杯 | 運動：${c.exercise}</p>
                ${c.note ? `<p>備註：${c.note}</p>` : ''}
            </div>
        `;
        container.appendChild(div);
    });
}

document.getElementById('checkin-form').addEventListener('submit', e => {
    e.preventDefault();
    const today = new Date().toLocaleDateString('zh-TW');
    const checkins = getData('checkins');
    // Avoid duplicate same day
    if (checkins.some(c => c.date === today)) {
        alert('今天已經打卡過囉！');
        return;
    }
    checkins.push({
        date: today,
        mood: document.getElementById('mood').value,
        water: document.getElementById('water').value,
        exercise: document.getElementById('exercise').value,
        note: document.getElementById('note').value.trim()
    });
    setData('checkins', checkins);
    e.target.reset();
    document.getElementById('water').value = 6;
    loadCheckins();
    alert('今日打卡完成！繼續保持健康習慣 👍');
});

// Initial load
document.addEventListener('DOMContentLoaded', () => {
    loadMeds();
    loadContacts();
    loadCheckins();
});
