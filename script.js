const modal = document.getElementById("moduleModal");
const modalTitle = document.getElementById("modalTitle");
const modalSubtitle = document.getElementById("modalSubtitle");
const modalBody = document.getElementById("modalBody");

const varsityRoster = [
    { game: "MLBB", ign: "MT.Bobet", name: "J. Lapuos (BSFM)", role: "Mid laner", main: "Nana / Zhask / odette", winrate: "71.4%", photo: "imagess/p3.jpeg" },
    { game: "MLBB", ign: "MT.Rene", name: "P. Marcon (BSCE)", role: "Jungler", main: "Balmond / Alucard / Zilong", winrate: "68.9%", photo: "imagess/p4.jpeg" },
    { game: "MLBB", ign: "MT.Asteria", name: "M. Palermo (BSFM)", role: "Roamer", main: "Kaja / Marcel / Minotaur", winrate: "70.2%", photo: "imagess/p2.jpeg" },
    { game: "MLBB", ign: "MT.Angelyn", name: "A. Reyes (BSA)", role: "Gold Laner", main: "Beatrix / Claude / Harith", winrate: "69.5%", photo: "imagess/p1.jpeg" },
    { game: "MLBB", ign: "MT.Izz Kyut", name: "C. Jenky (BSME)", role: "Mid laner", main: "selena / Kagura / Lunox", winrate: "99.9%", photo: "imagess/D1.jpeg" },
    { game: "MLBB", ign: "MT.Vegeta", name: "L. Bautista (BSED)", role: "Controller", main: "Omen / Clove / Brimstone", winrate: "1.14 KD", photo: "imagess/D2.jpeg" },
    { game: "CODM", ign: "MT.Raptor", name: "D. Alcantara (BSIT)", role: "Slayer / SMG", main: "QQ9 / Switchblade X9", winrate: "1.42 KD", photo: "imagess/D3.jpeg" },
    { game: "LoL", ign: "MT.Peak", name: "K. Soriano (BSBio)", role: "Top Laner", main: "Aatrox / K'Sante / Renekton", winrate: "66.0%", photo: "imagess/download (4).jpg" }
];

function openModule(moduleKey) {
    modal.classList.add("active");

    if (moduleKey === "live-hub") {
        modalSubtitle.textContent = "OBJECTIVE 02 • REAL-TIME BROADCAST";
        modalTitle.textContent = "Live Event Hub & Tournament Stream";
        modalBody.innerHTML = `
            <div class="live-stream-wrapper">
                <div class="live-overlay-bar">
                    <span class="stream-badge"><span class="pulse-dot"></span> LIVE • CMU ARENA FEED</span>
                    <span class="viewer-count">1,248 Watching</span>
                </div>
                <video class="live-video-player" autoplay muted loop playsinline controls poster="imagess/team-huddle.jpg">
                    <source src="imagess/live.mp4" type="video/mp4">
                    Your browser does not support HTML5 video.
                </video>
            </div>
            <div class="scoreboard-banner">
                <span>MUSUAN TITANS (CMU)</span>
                <div><span class="score-num">2</span> : <span class="score-num">1</span></div>
                <span>MSU-IIT APEX</span>
            </div>
            <button class="hero-button" onclick="openModule('bracket-module')">VIEW FULL BRACKET &amp; SCHEDULE</button>
        `;
    }

    else if (moduleKey === "tryout-portal") {
        modalSubtitle.textContent = "OBJECTIVE 01 & MODULE 02 • STUDENT RECRUITMENT";
        modalTitle.textContent = "Automated Varsity Tryout & Registration";
        modalBody.innerHTML = `
            <form class="portal-form" onsubmit="handleTryoutSubmit(event)">
                <div class="form-row">
                    <div class="form-group"><label>Full Name</label><input type="text" id="tryoutName" placeholder="Juan Dela Cruz" required></div>
                    <div class="form-group"><label>CMU Student ID</label><input type="text" id="tryoutStudentId" placeholder="2024-01842" required></div>
                </div>
                <div class="form-row">
                    <div class="form-group"><label>Course &amp; Year</label><input type="text" id="tryoutCourse" placeholder="BSIT - 2nd Year" required></div>
                    <div class="form-group"><label>Esports Title</label>
                        <select id="tryoutGame">
                            <option>Mobile Legends: Bang Bang</option>
                            <option>Valorant</option>
                            <option>Call of Duty: Mobile</option>
                            <option>League of Legends</option>
                        </select>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group"><label>IGN &amp; Account ID</label><input type="text" id="tryoutIgn" placeholder="TitanSlayer #4021" required></div>
                    <div class="form-group"><label>Peak Rank &amp; Role</label><input type="text" id="tryoutRank" placeholder="Mythical Glory / Jungler" required></div>
                </div>
                <button type="submit" class="hero-button">SUBMIT TRYOUT APPLICATION</button>
            </form>
            <div id="tryoutFeedback"></div>
        `;
    }

    else if (moduleKey === "visibility-portal") {
        modalSubtitle.textContent = "OBJECTIVE 03 • UNIVERSITY & SPONSOR PROFILE";
        modalTitle.textContent = "Institutional Visibility & Guild Governance";
        modalBody.innerHTML = `
            <div class="news-item">
                <span class="module-tag">CENTRAL MINDANAO UNIVERSITY</span>
                <h4 style="margin:6px 0;">Official Student Esports Organization</h4>
                <p style="color:#c5ccda; font-size:14px;">Operating under CMU student organization guidelines, enforcing academic GWA eligibility for all varsity athletes.</p>
            </div>
            <button class="hero-button" onclick="openModule('sponsor-module')">REQUEST SPONSORSHIP PACKET</button>
        `;
    }

    else if (moduleKey === "bracket-module") {
        modalSubtitle.textContent = "MODULE 01 • TOURNAMENT TRACKER";
        modalTitle.textContent = "Tournament Bracket & Match Schedule";
        modalBody.innerHTML = `
            <div class="bracket-match">
                <div><span class="module-tag">LIVE NOW • MLBB</span><h4>Musuan Titans vs. MSU-IIT Apex</h4></div>
                <button class="ticker-btn" onclick="openModule('live-hub')">WATCH STREAM</button>
            </div>
            <div class="bracket-match">
                <div><span class="module-tag">DEC 12, 2026 • VALORANT</span><h4>Musuan Titans vs. Xavier Ateneo</h4></div>
                <span class="module-tag">UPCOMING</span>
            </div>
        `;
    }

    else if (moduleKey === "roster-module") {
        modalSubtitle.textContent = "MODULE 03 • VARSITY ATHLETES";
        modalTitle.textContent = "Varsity Roster Showcase";
        modalBody.innerHTML = `
            <div class="filter-tabs">
                <button class="tab-btn active" onclick="filterRoster('ALL', this)">All Teams</button>
                <button class="tab-btn" onclick="filterRoster('MLBB', this)">MLBB</button>
                <button class="tab-btn" onclick="filterRoster('Valorant', this)">Valorant</button>
                <button class="tab-btn" onclick="filterRoster('CODM', this)">CODM</button>
                <button class="tab-btn" onclick="filterRoster('LoL', this)">LoL</button>
            </div>
            <div id="rosterGridContainer" class="roster-grid"></div>
        `;
        renderRosterCards("ALL");
    }

    else if (moduleKey === "gallery-module") {
        modalSubtitle.textContent = "MODULE 04 • CHAMPIONSHIP ARCHIVE";
        modalTitle.textContent = "Media & Victory Gallery";
        modalBody.innerHTML = `
            <div class="gallery-container" style="grid-template-columns: repeat(3, 1fr); gap:12px;">
                <div class="gallery-card"><img src="imagess/guild-team-photo.jpg" style="height:200px;"><h3>2026 Lineup</h3></div>
<div class="gallery-card"><img src="imagess/team-huddle.jpg" style="height:200px;"><h3>LAN Huddle</h3></div>
<div class="gallery-card"><img src="imagess/final-match-champions.jpg" style="height:200px;"><h3>Champions</h3></div>
<div class="gallery-card"><img src="imagess/player-profiles.jpg" style="height:200px;"><h3>Player Profiles</h3></div>
<div class="gallery-card"><img src="imagess/team-green-banner.jpg" style="height:200px;"><h3>CMU Calayo Lineup</h3></div>
<div class="gallery-card"><img src="imagess/team-practice.jpg" style="height:200px;"><h3>Team Practice</h3></div>
<div class="gallery-card"><img src="imagess/team-roster-blue.jpg" style="height:200px;"><h3>MLBB Squad</h3></div>
<div class="gallery-card"><img src="imagess/jenky.jpeg" style="height:200px;"><h3>Neo X Babaylan</h3></div>
<div class="gallery-card"><img src="imagess/champions-women.jpg" style="height:200px;"><h3>Women's Champions</h3></div>
            </div>
        `;
    }

    else if (moduleKey === "news-module") {
        modalSubtitle.textContent = "MODULE 05 • OFFICIAL BULLETINS";
        modalTitle.textContent = "News & Announcement Board";
        modalBody.innerHTML = `
            <div class="news-item"><span class="module-tag">DEC 1, 2026</span><h4>Musuan Titans Web Portal Officially Live</h4><p style="color:#c5ccda; font-size:13px;">Centralized tryouts, match schedules, and sponsor inquiries are now open.</p></div>
            <div class="news-item"><span class="module-tag">NOV 24, 2026</span><h4>Midterm Grade Clearance Reminder</h4><p style="color:#c5ccda; font-size:13px;">Submit academic clearance before Dec 18 for National Collegiate Qualifiers.</p></div>
        `;
    }

    else if (moduleKey === "sponsor-module") {
        modalSubtitle.textContent = "MODULE 06 • PARTNERSHIPS & ADMIN";
        modalTitle.textContent = "Sponsor & Official Contact Portal";
        modalBody.innerHTML = `
            <form class="portal-form" onsubmit="handleSponsorSubmit(event)">
                <div class="form-row">
                    <div class="form-group"><label>Representative Name</label><input type="text" id="sponsorName" required></div>
                    <div class="form-group"><label>Company / Organization</label><input type="text" id="sponsorOrg" required></div>
                </div>
                <div class="form-group"><label>Message / Inquiry</label><textarea id="sponsorMessage" rows="3" required></textarea></div>
                <button type="submit" class="hero-button">SEND OFFICIAL INQUIRY</button>
            </form>
            <div id="sponsorFeedback"></div>
        `;
    }
}

function renderRosterCards(filterGame) {
    const container = document.getElementById("rosterGridContainer");
    if (!container) return;
    const filtered = filterGame === "ALL" ? varsityRoster : varsityRoster.filter(p => p.game === filterGame);
    container.innerHTML = filtered.map(p => {
        const initials = p.ign.replace("MT.", "").substring(0, 2).toUpperCase();
        return `
        <div class="player-card">
            <div class="player-avatar">
                <img src="${p.photo}" alt="${p.ign} profile" onerror="this.remove(); this.parentElement.textContent='${initials}';">
            </div>
            <div>
                <span class="module-tag">${p.game} • ${p.role}</span>
                <h4 style="color:#e5b52e; margin:4px 0;">${p.ign}</h4>
                <p style="font-size:12px;">${p.name} — Mains: ${p.main} (${p.winrate})</p>
            </div>
        </div>
    `;
    }).join("");
}

function filterRoster(game, btn) {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderRosterCards(game);
}

function handleTryoutSubmit(e) {
    e.preventDefault();
    const name = document.getElementById("tryoutName").value;
    const game = document.getElementById("tryoutGame").value;
    document.getElementById("tryoutFeedback").innerHTML = `<div class="form-success-msg">Application received for <strong>${name}</strong> (${game})!</div>`;
    e.target.reset();
}

function handleSponsorSubmit(e) {
    e.preventDefault();
    const org = document.getElementById("sponsorOrg").value;
    document.getElementById("sponsorFeedback").innerHTML = `<div class="form-success-msg">Official inquiry sent for <strong>${org}</strong>!</div>`;
    e.target.reset();
}

function closeModal() {
    modal.classList.remove("active");
    modalBody.innerHTML = "";
}

function closeModalOnOutside(e) {
    if (e.target === modal) closeModal();
}
/* =====================================
   TITANS MERCHANDISE ORDER LOGIC
===================================== */
function scrollMerch(direction) {
    const track = document.getElementById("merchTrack");
    if (track) {
        track.scrollBy({ left: direction * 342, behavior: "smooth" });
    }
}

function openMerchOrder(itemName, price) {
    modal.classList.add("active");
    modalSubtitle.textContent = "OFFICIAL GUILD MERCHANDISE • PRE-ORDER";
    modalTitle.textContent = itemName + " (" + price + ")";

    modalBody.innerHTML = `
        <form class="portal-form" onsubmit="handleMerchSubmit(event, '${itemName}')">
            <div class="form-row">
                <div class="form-group">
                    <label>Player Full Name</label>
                    <input type="text" id="merchBuyerName" placeholder="Juan Dela Cruz" required>
                </div>
                <div class="form-group">
                    <label>Size</label>
                    <select id="merchSize" required>
                        <option value="Small (S)">Small (S)</option>
                        <option value="Medium (M)" selected>Medium (M)</option>
                        <option value="Large (L)">Large (L)</option>
                        <option value="XL">Extra Large (XL)</option>
                        <option value="2XL">2XL</option>
                    </select>
                </div>
            </div>
            <div class="form-group">
                <label>Name to Put on Jersey / Item</label>
                <input type="text" id="merchCustomName" placeholder="e.g., MT.TITAN" maxlength="16" required>
            </div>
            <button type="submit" class="hero-button">SUBMIT ORDER</button>
        </form>
        <div id="merchFeedback"></div>
    `;
}

function handleMerchSubmit(e, itemName) {
    e.preventDefault();
    const customName = document.getElementById("merchCustomName").value;
    const size = document.getElementById("merchSize").value;
    document.getElementById("merchFeedback").innerHTML = `
        <div class="form-success-msg">
            Order submitted for <strong>${itemName}</strong> (Size: <strong>${size}</strong>, Name on Item: <strong>${customName}</strong>).<br>
            <strong>Please wait for 2 days to claim your order.</strong>
        </div>
    `;
    e.target.reset();
}