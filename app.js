import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, query, orderBy, onSnapshot, doc, deleteDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCX1LPVtUF1UNzXKZYS11fKcvvD-aDi4ws",
    authDomain: "sunless-ff7b2.firebaseapp.com",
    projectId: "sunless-ff7b2",
    storageBucket: "sunless-ff7b2.firebasestorage.app",
    messagingSenderId: "271047316218",
    appId: "1:271047316218:web:5e3504c640310536f1af43",
    measurementId: "G-JHV578SZZN"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

document.addEventListener('DOMContentLoaded', () => {
    const role = localStorage.getItem('userRole');
    const adminSection = document.getElementById('adminSection');

    // 🛡️ ROLE-BASED HARD LOCK: If not Ashborn, delete console from DOM
    if (role !== 'ADMIN') {
        adminSection?.remove(); 
    }

    // ☁️ Cloud Data Post (Restricted to Admin)
    document.getElementById('uploadForm')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (role !== 'ADMIN') return;

        try {
            await addDoc(collection(db, "certificates"), {
                name: document.getElementById('eventName').value,
                date: document.getElementById('eventDate').value,
                place: document.getElementById('eventPlace').value,
                college: document.getElementById('eventCollege').value,
                url: document.getElementById('certUrl').value,
                timestamp: new Date()
            });
            alert("Archive Successfully Updated.");
            e.target.reset();
        } catch (err) { console.error("Cloud Error:", err); }
    });

    // 📢 Announcement Post (Restricted to Admin)
    document.getElementById('announcementForm')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (role !== 'ADMIN') return;

        try {
            await addDoc(collection(db, "announcements"), {
                title: document.getElementById('annTitle').value,
                description: document.getElementById('annDesc').value,
                date: document.getElementById('annDate').value,
                link: document.getElementById('annLink').value,
                timestamp: new Date()
            });
            alert("Project Broadcasted Successfully.");
            e.target.reset();
        } catch (err) { console.error("Cloud Error:", err); }
    });

    // 📡 Real-time Sync for Table and Roadmap
    const qCerts = query(collection(db, "certificates"), orderBy("date", "desc"));
    onSnapshot(qCerts, (snapshot) => {
        const certs = snapshot.docs.map(doc => doc.data());
        renderTable(certs);
        renderTimeline(certs);
    });

    // 📡 Real-time Sync for Announcements
    const qAnn = query(collection(db, "announcements"), orderBy("timestamp", "desc"));
    onSnapshot(qAnn, (snapshot) => {
        const announcements = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        renderAnnouncements(announcements, role);
    });
});

window.deleteAnnouncement = async (id) => {
    if (localStorage.getItem('userRole') !== 'ADMIN') return;
    if (confirm("Are you sure you want to delete this broadcast?")) {
        try {
            await deleteDoc(doc(db, "announcements", id));
        } catch(err) { console.error("Delete Error:", err); }
    }
};

function renderTable(certs) {
    const body = document.getElementById('certBody');
    if (!body) return;
    body.innerHTML = certs.map(c => `
        <tr>
            <td style="font-weight:700;" class="glow-accent">${c.name}</td>
            <td class="date-col">${c.date}</td>
            <td>${c.place}</td>
            <td style="color:var(--primary);">${c.college}</td>
            <td><a href="${c.url}" target="_blank" class="btn-view">GET PDF</a></td>
        </tr>`).join('');
}

function renderTimeline(certs) {
    const roadmap = document.getElementById('timelineContainer');
    if (!roadmap) return;
    roadmap.innerHTML = certs.map((c, i) => `
        <div class="timeline-item ${i % 2 === 0 ? 'left' : 'right'}">
            <div class="timeline-card">
                <small style="color:var(--accent); font-weight:bold;">${c.date}</small>
                <h4 style="margin:8px 0; font-size: 1.1rem;">${c.name}</h4>
                <p style="font-size:0.85rem; opacity:0.8; margin:0; color: var(--text-muted);">${c.college}</p>
            </div>
        </div>`).join('');
}

function renderAnnouncements(announcements, role) {
    const container = document.getElementById('annContainer');
    if (!container) return;
    container.innerHTML = announcements.map(a => `
        <div class="announcement-card">
            <div class="announcement-badge">${a.date}</div>
            <h3 class="announcement-title">${a.title}</h3>
            <p class="announcement-desc">${a.description}</p>
            <div class="announcement-footer">
                ${a.link ? "<a href='" + a.link + "' target='_blank' class='btn-view' style='font-size: 0.70rem;'>VIEW RESOURCE</a>" : ""}
                ${role === 'ADMIN' ? "<button onclick='deleteAnnouncement(\"" + a.id + "\")' class='btn-danger'>DELETE</button>" : ""}
            </div>
        </div>`).join('');
}