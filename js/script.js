// Clock
function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    document.getElementById('clock').innerText = `${hours}:${minutes} ${ampm}`;
}
setInterval(updateClock, 1000);
updateClock();

// Window Management
let zIndexCounter = 100;
const windowArea = document.getElementById('window-area');
const taskbarApps = document.getElementById('taskbar-apps');

const appContent = {
    'my-computer': {
        title: 'My Computer',
        icon: 'https://win98icons.alexmeub.com/icons/png/computer_explorer-4.png',
        type: 'explorer',
        render: () => `
            <div class="menu-bar">
                <div class="menu-item">File</div>
                <div class="menu-item">Edit</div>
                <div class="menu-item">View</div>
                <div class="menu-item">Help</div>
            </div>
            <div class="address-bar">
                <span>Address</span>
                <div class="address-input">My Computer</div>
            </div>
            <div class="explorer-body">
                <div class="explorer-item">
                    <img src="https://win98icons.alexmeub.com/icons/png/hard_disk_drive-1.png">
                    <span>(C:)</span>
                </div>
                <div class="explorer-item">
                    <img src="https://win98icons.alexmeub.com/icons/png/cd_drive-0.png">
                    <span>(D:)</span>
                </div>
                <div class="explorer-item">
                    <img src="https://win98icons.alexmeub.com/icons/png/control_panel-1.png">
                    <span>Control Panel</span>
                </div>
            </div>
        `
    },
    'raijin-bio': {
        title: 'Notepad',
        icon: 'https://win98icons.alexmeub.com/icons/png/notepad-0.png',
        type: 'notepad',
        content: 'Raijin (雷神) is a god of lightning, thunder and storms in Japanese mythology\n\n(Select a file from the Lore folder to read more.)',
        render: function () {
            const textContent = this.content || '';
            return `
            <div class="menu-bar">
                <div class="menu-item">File</div>
                <div class="menu-item">Edit</div>
                <div class="menu-item">Search</div>
                <div class="menu-item">Help</div>
            </div>
            <div class="notepad-body" contenteditable="true">${textContent}</div>
        `}
    },
    'lore-folder': {
        title: 'Raijin Lore',
        icon: 'https://win98icons.alexmeub.com/icons/png/directory_open-0.png',
        type: 'explorer',
        render: () => `
            <div class="menu-bar">
                <div class="menu-item">File</div>
                <div class="menu-item">Edit</div>
                <div class="menu-item">View</div>
                <div class="menu-item">Help</div>
            </div>
            <div class="explorer-body">
                <div class="explorer-item" onclick="openNotepad('raijin_lore.txt')">
                    <img src="https://win98icons.alexmeub.com/icons/png/template_empty-2.png">
                    <span>raijin_lore.txt</span>
                </div>
                <div class="explorer-item" onclick="openNotepad('drums.txt')">
                    <img src="https://win98icons.alexmeub.com/icons/png/template_empty-2.png">
                    <span>drums.txt</span>
                </div>
                <div class="explorer-item" onclick="openNotepad('folklore.txt')">
                    <img src="https://win98icons.alexmeub.com/icons/png/template_empty-2.png">
                    <span>folklore.txt</span>
                </div>
            </div>
        `
    },
    'gallery': {
        title: 'Thunder_Gallery - Paint',
        icon: 'https://win98icons.alexmeub.com/icons/png/paint_file-2.png',
        type: 'generic',
        render: () => `
            <div style="padding:10px; text-align:center; background-color:#fff; height:100%; overflow-y:auto;">
                <p style="margin-top:0; color:#000;">Collection of sacred thunder imagery</p>
                <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: center;">
                    <div style="border: 2px solid #808080; padding: 2px;">
                        <img src="img/raijin_pixel.png" style="width: 150px; height: auto; display: block;" title="Raijin Sprite">
                        <p style="margin:2px 0 0; font-size:10px;">Classic Sprite</p>
                    </div>
                    <div style="border: 2px solid #808080; padding: 2px;">
                        <img src="img/raijin_drums.png" style="width: 150px; height: auto; display: block;" title="Thunder Drums">
                        <p style="margin:2px 0 0; font-size:10px;">Drum Detail</p>
                    </div>
                    <div style="border: 2px solid #808080; padding: 2px;">
                        <img src="img/raijin_descending.png" style="width: 150px; height: auto; display: block;" title="Descent">
                        <p style="margin:2px 0 0; font-size:10px;">Descent</p>
                    </div>
                    <div style="border: 2px solid #808080; padding: 2px;">
                        <img src="img/raijin_portrait.png" style="width: 150px; height: auto; display: block;" title="Portrait">
                        <p style="margin:2px 0 0; font-size:10px;">Portrait</p>
                    </div>
                    <div style="border: 2px solid #808080; padding: 2px;">
                        <img src="img/raijin_striking.png" style="width: 150px; height: auto; display: block;" title="Striking">
                        <p style="margin:2px 0 0; font-size:10px;">Action</p>
                    </div>
                </div>
            </div>
        `
    },
    'internet-explorer': {
        title: 'Microsoft Internet Explorer',
        icon: 'https://win98icons.alexmeub.com/icons/png/msie1-0.png',
        type: 'browser',
        render: () => `
            <div class="ie-toolbar-container">
                <div class="ie-menu-row">
                    <div class="ie-menu-bar">
                        <div class="menu-item">File</div>
                        <div class="menu-item">Edit</div>
                        <div class="menu-item">View</div>
                        <div class="menu-item">Favorites</div>
                        <div class="menu-item">Tools</div>
                        <div class="menu-item">Help</div>
                    </div>
                    <div class="ie-throbber">
                        <img src="https://win98icons.alexmeub.com/icons/png/windows-0.png" style="width:24px; height:24px;">
                    </div>
                </div>
                <div class="ie-standard-buttons">
                    <div class="ie-handle"></div>
                    <button class="ie-btn" title="Back">
                        <img src="https://win98icons.alexmeub.com/icons/png/arrow_left-0.png">
                        <span>Back</span>
                    </button>
                    <button class="ie-btn" title="Forward">
                        <img src="https://win98icons.alexmeub.com/icons/png/arrow_right-0.png">
                        <span>Forward</span>
                    </button>
                    <button class="ie-btn" title="Stop">
                        <img src="https://win98icons.alexmeub.com/icons/png/msg_error-0.png">
                        <span>Stop</span>
                    </button>
                    <button class="ie-btn" title="Refresh">
                        <img src="https://win98icons.alexmeub.com/icons/png/recycle_bin_full-0.png">
                        <span>Refresh</span>
                    </button>
                    <button class="ie-btn" title="Home">
                        <img src="https://win98icons.alexmeub.com/icons/png/house-0.png">
                        <span>Home</span>
                    </button>
                    <div class="ie-separator"></div>
                    <button class="ie-btn" title="Search">
                        <img src="https://win98icons.alexmeub.com/icons/png/search_file-0.png">
                        <span>Search</span>
                    </button>
                    <button class="ie-btn" title="Favorites">
                        <img src="https://win98icons.alexmeub.com/icons/png/directory_favorites-0.png">
                        <span>Favorites</span>
                    </button>
                    <button class="ie-btn" title="History">
                        <img src="https://win98icons.alexmeub.com/icons/png/history-0.png"> <!-- Fallback if not exact -->
                        <span>History</span>
                    </button>
                    
                    <div class="ie-btn" style="margin-left:auto; min-width: 20px;">
                        <span>»</span>
                    </div>
                </div>
                <div class="ie-address-row">
                    <div class="ie-handle"></div>
                    <span class="ie-address-label">Address</span>
                    <div class="ie-address-input-wrapper">
                        <img class="ie-page-icon" src="https://win98icons.alexmeub.com/icons/png/msie1-0.png">
                        <input type="text" class="ie-address-input" value="https://www.google.com/search?igu=1" onkeydown="if(event.key === 'Enter') navigateBrowser(this)">
                        <span style="font-size: 10px; color: #000;">▼</span>
                    </div>
                    <div class="ie-go-button" onclick="navigateBrowser(this.parentNode.querySelector('.ie-address-input'))">
                        <img src="https://win98icons.alexmeub.com/icons/png/arrow_right-0.png" style="width:12px; height:12px;">
                        <span>Go</span>
                    </div>
                    <div class="ie-links-container">
                        <div class="ie-handle"></div>
                        <span style="font-size: 11px;">Links</span>
                        <span style="font-size: 10px;">»</span>
                    </div>
                </div>
            </div>
            
            <div class="ie-body">
                <iframe id="browser-frame-internet-explorer" src="https://www.google.com/search?igu=1" style="width:100%; height:100%; border:none;"></iframe>
            </div>

            <div class="ie-status-bar">
                <div class="ie-status-field ie-status-main">
                    <img src="https://win98icons.alexmeub.com/icons/png/msie1-0.png" class="ie-status-icon">
                    <span>Done</span>
                </div>
                <div class="ie-status-field">
                     <div style="width: 10px; height: 100%;"></div>
                </div>
                <div class="ie-status-field">
                    <img src="https://win98icons.alexmeub.com/icons/png/world-0.png" class="ie-status-icon">
                    <span>Internet</span>
                </div>
            </div>
        `
    },
    'windows-update': {
        title: 'Windows Update',
        icon: 'https://win98icons.alexmeub.com/icons/png/windows_update_large-1.png',
        type: 'update',
        render: () => `
            <div style="padding: 15px; display: flex; flex-direction: column; background: #c0c0c0; height: 100%; width: 100%; box-sizing: border-box; font-family: 'Segoe UI', sans-serif;">
                <div style="display: flex; align-items: flex-start; margin-bottom: 20px;">
                    <img src="https://win98icons.alexmeub.com/icons/png/windows_update_large-1.png" style="width: 32px; height: 32px; margin-right: 15px;">
                    <div>
                        <h3 style="margin: 0 0 10px 0; font-size: 16px;">Windows Update</h3>
                        <p style="margin: 0; font-size: 12px;">Setup is checking for available updates on your computer.</p>
                        <p style="margin: 10px 0 0 0; font-size: 12px;">Please wait while Setup searches for updates. This will take several minutes.</p>
                    </div>
                </div>
                <div style="margin-top: 10px; width: 100%;">
                    <p style="font-size: 12px; margin-bottom: 5px;">Checking for updates...</p>
                    <div class="win98-progress-container">
                        <div class="win98-progress-inner">
                            <div class="win98-progress-fill" onanimationend="showUpdateComplete()"></div>
                        </div>
                    </div>
                </div>
                <div style="margin-top: auto; padding-top: 20px; display: flex; justify-content: flex-end; gap: 5px;">
                    <button class="win98-btn" disabled>&lt; Back</button>
                    <button class="win98-btn" disabled>Next &gt;</button>
                    <button class="win98-btn" onclick="closeWindow('windows-update')">Cancel</button>
                </div>
            </div>
        `
    },
    'korea-login': {
        title: 'Korea.exe - Log On',
        icon: 'https://win98icons.alexmeub.com/icons/png/key_win-0.png',
        type: 'dialog',
        render: () => `
            <form class="korea-login" onsubmit="event.preventDefault(); koreaLogin(this);">
                <div class="korea-login-top">
                    <img src="https://win98icons.alexmeub.com/icons/png/key_win-0.png" width="32" height="32">
                    <p>Type your e-mail address and password to open your Korea travel plans.</p>
                </div>
                <div class="korea-login-fields">
                    <label for="korea-email">E-mail:</label>
                    <input type="email" id="korea-email" name="email" autocomplete="username" required autofocus>
                    <label for="korea-password">Password:</label>
                    <input type="password" id="korea-password" name="password" autocomplete="current-password" required>
                </div>
                <p class="korea-login-status" aria-live="polite"></p>
                <div class="korea-login-buttons">
                    <button type="submit" class="win98-btn">OK</button>
                    <button type="button" class="win98-btn" onclick="closeWindow('korea-login')">Cancel</button>
                </div>
            </form>
        `
    },
    'korea-plans': {
        title: 'Korea.exe - Travel Plans',
        icon: 'https://win98icons.alexmeub.com/icons/png/world-0.png',
        type: 'notepad',
        render: () => `
            <div class="menu-bar">
                <div class="menu-item" onclick="saveKoreaPlans()">Save</div>
                <div class="menu-item" onclick="reloadKoreaPlans()">Reload</div>
                <div class="menu-item" onclick="koreaLogOff()">Log Off</div>
            </div>
            <div class="korea-planner">
                <div class="korea-side">
                    <div class="korea-map">${koreaMapSvg()}</div>
                    <div class="korea-places" role="listbox" aria-label="Locations">
                        ${KOREA_PLACES.map(p => `<div class="korea-place" role="option" data-place="${p.id}" onclick="selectKoreaPlace('${p.id}')">${p.name}</div>`).join('')}
                    </div>
                </div>
                <div class="korea-detail"><p class="korea-loading">Loading plans...</p></div>
            </div>
            <div class="korea-status-bar"><span class="korea-status">Loading plans...</span></div>
        `
    },
    'update-complete': {
        title: 'Windows Update',
        icon: 'https://win98icons.alexmeub.com/icons/png/msg_information-0.png',
        type: 'dialog',
        render: () => `
            <div style="padding: 15px; display: flex; flex-direction: column; background: #c0c0c0; height: 100%; width: 100%; box-sizing: border-box; font-family: 'Segoe UI', sans-serif;">
                <div style="display: flex; align-items: center; margin-bottom: 20px; gap: 15px;">
                    <img src="https://win98icons.alexmeub.com/icons/png/msg_information-0.png" style="width: 32px; height: 32px;">
                    <p style="margin: 0; font-size: 13px;">No updates found for your computer.</p>
                </div>
                <div style="margin-top: auto; display: flex; justify-content: center;">
                    <button class="win98-btn" onclick="closeWindow('update-complete')" style="width: 80px;">OK</button>
                </div>
            </div>
        `
    }
};

// Korea.exe: log in and store the travel plans with Supabase.
// Connection settings: js/korea-config.js. Database setup: tools/supabase_korea.sql.
// Locations on the map. Only geography lives here: this file is public,
// the actual plans are stored in Supabase.
const KOREA_PLACES = [
    { id: 'General', name: 'General notes' },
    { id: 'Seoul', name: 'Seoul', ko: '서울', color: '#d0293f', lon: 126.98, lat: 37.56, label: [12, -8, 'start'] },
    { id: 'Busan', name: 'Busan', ko: '부산', color: '#1c63c7', lon: 129.07, lat: 35.18, label: [14, -4, 'start'] },
    { id: 'Mokpo', name: 'Mokpo', ko: '목포', color: '#3c4048', lon: 126.45, lat: 34.81, label: [-12, 4, 'end'] },
    { id: 'Jeju', name: 'Jeju', ko: '제주', color: '#f29a00', lon: 126.53, lat: 33.5, label: [16, -2, 'start'] }
];
const KOREA_ROUTE = ['Seoul', 'Busan', 'Mokpo', 'Jeju', 'Mokpo', 'Seoul'];
// Simple text fields per location (accommodation and activities have their own blocks)
const KOREA_TEXT_FIELDS = [
    { id: 'food', label: 'Food & drink', rows: 3 },
    { id: 'notes', label: 'Notes', rows: 3 }
];
const KOREA_ACTIVITY_FIELDS = ['date', 'time', 'desc', 'url', 'notes'];
const KOREA_STAY_FIELDS = ['checkIn', 'checkOut', 'name', 'url'];
const KOREA_GENERAL_TEMPLATE = `Dates:      ...
Flights:    ...

TO DO / WISHLIST
  - ...
`;

let koreaData = null;          // { version: 2, general: '', places: { Seoul: { stays: [], activities: [], food, notes } } }
let koreaSelected = 'General';

function koreaMapSvg() {
    const P = (lon, lat) => [((lon - 125.55) * 60).toFixed(1), ((38.75 - lat) * 74 + 8).toFixed(1)];
    const coast = [[126.1, 37.7], [126.65, 37.15], [126.15, 36.7], [126.55, 36.05], [126.45, 35.55], [126.15, 34.95], [126.55, 34.35], [127.3, 34.55], [127.75, 34.7], [128.45, 34.85], [129.0, 35.05], [129.4, 35.5], [129.55, 36.1], [129.42, 36.9], [129.1, 37.55], [128.45, 38.55], [127.9, 38.3], [127.1, 38.25], [126.65, 37.85]];
    const cities = KOREA_PLACES.filter(p => p.lon);
    const at = id => { const c = cities.find(p => p.id === id); return P(c.lon, c.lat); };
    const [jx, jy] = P(126.55, 33.38);

    let svg = `<svg viewBox="0 0 310 450" role="img" aria-label="Route map of South Korea">
        <polygon points="${coast.map(c => P(...c).join(',')).join(' ')}" fill="#eceef1" stroke="#c9ccd1" stroke-width="1.5" stroke-linejoin="round"/>
        <ellipse cx="${jx}" cy="${jy}" rx="24" ry="11" fill="#eceef1" stroke="#c9ccd1" stroke-width="1.5"/>
        <path d="M${KOREA_ROUTE.map(id => at(id).join(' ')).join(' L')}" fill="none" stroke="#16181c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity=".8"/>`;
    for (const c of cities) {
        const [x, y] = at(c.id);
        const [dx, dy, anchor] = c.label;
        svg += `<g class="korea-city" data-place="${c.id}" onclick="selectKoreaPlace('${c.id}')" tabindex="0" role="button" aria-label="${c.name}">
            <circle cx="${x}" cy="${y}" r="18" fill="transparent"/>
            <circle class="korea-city-ring" cx="${x}" cy="${y}" r="14" fill="none" stroke="#000080" stroke-width="2" stroke-dasharray="3 2"/>
            <circle cx="${x}" cy="${y}" r="9" fill="${c.color}" stroke="#fff" stroke-width="3"/>
            <text x="${+x + dx}" y="${+y + dy}" text-anchor="${anchor}">${c.name}</text>
            <text class="korea-ko" x="${+x + dx}" y="${+y + dy + 14}" text-anchor="${anchor}">${c.ko}</text>
        </g>`;
    }
    return svg + '</svg>';
}

function newKoreaId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

// Normalise a stored location. Older versions kept one accommodation as
// stay/stayUrl text and activities as one text field.
function normalizeKoreaPlace(place, placeId = 'new') {
    place = place || {};

    let stays = place.stays;
    if (!Array.isArray(stays)) {
        stays = (place.stay || '').trim() || (place.stayUrl || '').trim()
            ? [{ checkIn: '', checkOut: '', name: place.stay || '', url: place.stayUrl || '' }]
            : [];
    }

    let activities = place.activities;
    if (typeof activities === 'string') {
        activities = activities.trim() ? [{ date: '', time: '', desc: activities, url: '' }] : [];
    }
    if (!Array.isArray(activities)) activities = [];

    // Items saved before they had ids get one from their position, so every
    // parse of the same stored text gives the same ids (needed for merging)
    const withFields = (item, fields, list, i) => {
        const out = { id: item.id || `legacy-${placeId}-${list}-${i}` };
        fields.forEach(f => { out[f] = item[f] || ''; });
        return out;
    };
    return {
        stays: stays.map((x, i) => withFields(x, KOREA_STAY_FIELDS, 'stay', i)),
        activities: activities.map((x, i) => withFields(x, KOREA_ACTIVITY_FIELDS, 'act', i)),
        food: place.food || '',
        notes: place.notes || ''
    };
}

function parseKoreaContent(content) {
    let data = { version: 2, general: KOREA_GENERAL_TEMPLATE, places: {} };
    if (content) {
        try {
            const obj = JSON.parse(content);
            data = obj && obj.version === 2
                ? { version: 2, general: obj.general || '', places: obj.places || {} }
                : { version: 2, general: content, places: {} };
        } catch (e) {
            data = { version: 2, general: content, places: {} }; // older plans were plain text
        }
    }
    for (const id of Object.keys(data.places)) data.places[id] = normalizeKoreaPlace(data.places[id], id);
    return data;
}

function getKoreaPlace(id) {
    if (!koreaData.places[id]) koreaData.places[id] = normalizeKoreaPlace();
    return koreaData.places[id];
}

function koreaPlaceHasContent(id) {
    if (!koreaData) return false;
    if (id === 'General') return !!koreaData.general.trim();
    const place = koreaData.places[id];
    if (!place) return false;
    const filled = (items, fields) => items.some(x => fields.some(f => x[f].trim()));
    return !!(place.food.trim() || place.notes.trim()) ||
        filled(place.stays, KOREA_STAY_FIELDS) || filled(place.activities, KOREA_ACTIVITY_FIELDS);
}

function updateKoreaPlaceMarks() {
    const win = document.getElementById('window-korea-plans');
    if (!win) return;
    win.querySelectorAll('[data-place]').forEach(el => {
        const id = el.dataset.place;
        el.classList.toggle('selected', id === koreaSelected);
        el.classList.toggle('filled', koreaPlaceHasContent(id));
    });
}

// Only http(s) links, so a stored value can never run script
function normalizeKoreaUrl(value) {
    let url = (value || '').trim();
    if (!url) return null;
    if (!/^[a-z][a-z0-9+.-]*:/i.test(url)) url = 'https://' + url;
    try {
        const parsed = new URL(url);
        return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.href : null;
    } catch (e) {
        return null;
    }
}

// Open a link in the site's own Internet Explorer window
// Sites that refuse to be shown inside another page (X-Frame-Options /
// frame-ancestors). Browsers do not tell a page when a frame is blocked, so
// these open in a new browser tab straight away.
// Entries with a dot match that domain; entries without a dot match the
// name with any extension (airbnb.com, airbnb.nl, ...).
const NO_EMBED_SITES = [
    'booking', 'airbnb', 'agoda', 'hotels.com', 'expedia', 'trip.com', 'tripadvisor',
    'hostelworld', 'kkday.com', 'klook.com', 'getyourguide', 'viator.com', 'yanolja.com',
    'marriott.com', 'hilton.com', 'ihg.com', 'accor.com', 'lottehotel.com', 'shillahotels.com',
    'naver.com', 'naver.me', 'kakao.com', 'visitkorea.or.kr',
    'instagram.com', 'facebook.com', 'youtube.com', 'youtu.be', 'goo.gl'
];

function blocksEmbedding(url) {
    const { hostname, pathname } = new URL(url);
    const host = hostname.toLowerCase();
    // Google Maps blocks framing; the default Google search page does not
    if (/(^|\.)google\.[a-z.]+$/.test(host) && (host.startsWith('maps.') || pathname.startsWith('/maps'))) return true;
    return NO_EMBED_SITES.some(site => site.includes('.')
        ? host === site || host.endsWith('.' + site)
        : new RegExp(`(^|\\.)${site}\\.[a-z.]+$`).test(host));
}

// Open a link in the site's own Internet Explorer window, or in a new
// browser tab when the site cannot be shown inside the page
function openInSiteBrowser(value) {
    const url = normalizeKoreaUrl(value);
    if (!url) {
        setKoreaStatus('That is not a valid web address.');
        return;
    }
    if (blocksEmbedding(url)) {
        window.open(url, '_blank', 'noopener');
        setKoreaStatus(`${new URL(url).hostname} cannot be shown inside this page; opened in a new tab.`);
        return;
    }

    openWindow('internet-explorer');
    bringToFront('internet-explorer');
    const win = document.getElementById('window-internet-explorer');
    win.style.display = 'flex';
    // Large enough to read a booking page, unless the user already resized it
    if (!win.style.width && !win.classList.contains('maximized')) {
        win.classList.add('ie-large');
    }
    win.querySelector('.ie-address-input').value = url;
    document.getElementById('browser-frame-internet-explorer').src = url;

    // Fallback for sites that are not on the list but still refuse
    const status = win.querySelector('.ie-status-main span');
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = 'Page not showing? Open in a new tab';
    status.replaceChildren('Done - ', link);
}

function openInNewTab(value) {
    const url = normalizeKoreaUrl(value);
    if (url) window.open(url, '_blank', 'noopener');
    else setKoreaStatus('That is not a valid web address.');
}

function koreaLinkButtons(inputSelector) {
    return `<button type="button" class="win98-btn korea-small-btn" title="Open in Internet Explorer"
                onclick="openInSiteBrowser(this.closest('.korea-link-row').querySelector('${inputSelector}').value)">Open</button>
            <button type="button" class="win98-btn korea-icon-btn" title="Open in a new browser tab"
                onclick="openInNewTab(this.closest('.korea-link-row').querySelector('${inputSelector}').value)">&#8599;</button>`;
}

let koreaEditSeq = 0;

function markKoreaDirty() {
    koreaEditSeq++;
    koreaDirty = true;
    setKoreaStatus('Unsaved changes');
    updateKoreaPlaceMarks();
}

const KOREA_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const KOREA_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatKoreaDate(iso) {
    if (!iso) return '';
    const [y, m, d] = iso.split('-').map(Number);
    const date = new Date(y, m - 1, d);
    return `${KOREA_DAYS[date.getDay()]} ${d} ${KOREA_MONTHS[m - 1]}`;
}

function koreaNights(stay) {
    if (!stay.checkIn || !stay.checkOut) return '';
    const n = Math.round((new Date(stay.checkOut) - new Date(stay.checkIn)) / 864e5);
    return n > 0 ? `${n} night${n > 1 ? 's' : ''}` : '';
}

// ---- Accommodation: entries with check-in and check-out dates ----

function renderKoreaStays() {
    const list = document.querySelector('#window-korea-plans .korea-stays');
    if (!list) return;
    const place = getKoreaPlace(koreaSelected);
    place.stays.sort((x, y) => (x.checkIn || '9999').localeCompare(y.checkIn || '9999'));

    if (!place.stays.length) {
        list.innerHTML = '<p class="korea-empty">No accommodation yet. Click "+ Add accommodation".</p>';
        return;
    }
    list.innerHTML = place.stays.map(stay => `
        <div class="korea-stay" data-id="${stay.id}">
            <label>Check-in <input type="date" data-stay="checkIn"></label>
            <label>Check-out <input type="date" data-stay="checkOut"></label>
            <span class="korea-nights"></span>
            <button type="button" class="win98-btn korea-icon-btn" title="Remove accommodation" onclick="removeKoreaStay('${stay.id}')">X</button>
            <input type="text" class="korea-stay-name" data-stay="name" placeholder="Name and address" aria-label="Accommodation name">
            <div class="korea-link-row">
                <input type="url" data-stay="url" placeholder="Website (e.g. booking link)" aria-label="Accommodation website">
                ${koreaLinkButtons('[data-stay=url]')}
            </div>
        </div>`).join('');
    // Values are set as properties, so nothing typed is ever parsed as HTML
    list.querySelectorAll('.korea-stay').forEach(row => {
        const stay = place.stays.find(x => x.id === row.dataset.id);
        row.querySelectorAll('[data-stay]').forEach(input => { input.value = stay[input.dataset.stay]; });
        row.querySelector('.korea-nights').textContent = koreaNights(stay);
    });
}

function addKoreaStay() {
    const place = getKoreaPlace(koreaSelected);
    const stay = { id: newKoreaId(), checkIn: '', checkOut: '', name: '', url: '' };
    place.stays.push(stay);
    renderKoreaStays();
    document.querySelector(`#window-korea-plans .korea-stay[data-id="${stay.id}"] [data-stay=checkIn]`).focus();
    markKoreaDirty();
}

function removeKoreaStay(id) {
    const place = getKoreaPlace(koreaSelected);
    const stay = place.stays.find(x => x.id === id);
    if (!stay) return;
    if (stay.name.trim() && !confirm(`Remove "${stay.name}"?`)) return;
    place.stays = place.stays.filter(x => x.id !== id);
    renderKoreaStays();
    markKoreaDirty();
}

// ---- Activities: a compact list; each activity opens in its own window ----

function sortKoreaActivities(place) {
    const key = a => a.date ? `${a.date} ${a.time || '99:99'}` : '9999';
    place.activities.sort((x, y) => key(x).localeCompare(key(y)));
}

function renderKoreaActivities() {
    const list = document.querySelector('#window-korea-plans .korea-activities');
    if (!list) return;
    const place = getKoreaPlace(koreaSelected);
    sortKoreaActivities(place);

    if (!place.activities.length) {
        list.innerHTML = '<p class="korea-empty">No activities yet. Click "+ Add activity".</p>';
        return;
    }
    list.innerHTML = place.activities.map(act => `
        <div class="korea-act-row" data-id="${act.id}" tabindex="0" role="button"
             onclick="openKoreaActivity('${koreaSelected}', '${act.id}')"
             onkeydown="if (event.key === 'Enter') openKoreaActivity('${koreaSelected}', '${act.id}')">
            <span class="korea-act-when"></span>
            <span class="korea-act-desc"></span>
            <span class="korea-act-link" title="Has a website"></span>
        </div>`).join('');
    list.querySelectorAll('.korea-act-row').forEach(row => {
        const act = place.activities.find(x => x.id === row.dataset.id);
        row.querySelector('.korea-act-when').textContent = [formatKoreaDate(act.date), act.time].filter(Boolean).join(' ') || 'No date';
        row.querySelector('.korea-act-desc').textContent = act.desc || '(no description)';
        row.querySelector('.korea-act-link').textContent = act.url.trim() ? '\u{1F517}' : '';
    });
}

function koreaActivityWindowId(actId) {
    return `korea-act-${actId}`;
}

function koreaActivityTitle(placeId, act) {
    const place = KOREA_PLACES.find(p => p.id === placeId);
    return `${act.desc.trim() || 'New activity'} - ${place.name}`;
}

function openKoreaActivity(placeId, actId) {
    const act = getKoreaPlace(placeId).activities.find(x => x.id === actId);
    if (!act) return;
    const appId = koreaActivityWindowId(actId);
    if (document.getElementById(`window-${appId}`)) {
        const existing = document.getElementById(`window-${appId}`);
        existing.style.display = 'flex';
        bringToFront(appId);
        return;
    }

    appContent[appId] = {
        title: koreaActivityTitle(placeId, act),
        icon: 'https://win98icons.alexmeub.com/icons/png/calendar-0.png',
        type: 'dialog',
        render: () => `
            <form class="korea-act-window" onsubmit="event.preventDefault(); closeWindow('${appId}');">
                <div class="korea-act-grid">
                    <label for="${appId}-date">Date:</label>
                    <div class="korea-act-datetime">
                        <input type="date" id="${appId}-date" data-actfield="date">
                        <label for="${appId}-time">Time:</label>
                        <input type="time" id="${appId}-time" data-actfield="time">
                    </div>
                    <label for="${appId}-desc">Description:</label>
                    <input type="text" id="${appId}-desc" data-actfield="desc" placeholder="What are you going to do?">
                    <label for="${appId}-url">Website:</label>
                    <div class="korea-link-row">
                        <input type="url" id="${appId}-url" data-actfield="url" placeholder="https://... (optional)">
                        ${koreaLinkButtons('[data-actfield=url]')}
                    </div>
                    <label for="${appId}-notes">Notes:</label>
                    <textarea class="korea-field" id="${appId}-notes" data-actfield="notes" rows="7" spellcheck="false" placeholder="Tickets, opening hours, how to get there..."></textarea>
                </div>
                <div class="korea-act-buttons">
                    <button type="button" class="win98-btn" onclick="removeKoreaActivity('${placeId}', '${actId}')">Delete</button>
                    <span class="korea-act-hint">Changes are saved with Save in Korea.exe (Ctrl+S)</span>
                    <button type="submit" class="win98-btn">OK</button>
                </div>
            </form>`
    };
    openWindow(appId);

    const win = document.getElementById(`window-${appId}`);
    win.classList.add('korea-act-dialog');
    win.dataset.place = placeId;
    win.dataset.actId = actId;
    // Open next to the Korea.exe window, slightly cascaded
    const main = document.getElementById('window-korea-plans');
    if (main) {
        const r = main.getBoundingClientRect();
        const offset = 24 * (document.querySelectorAll('.korea-act-dialog').length - 1);
        win.style.left = `${Math.max(0, Math.min(r.left + 300 + offset, window.innerWidth - 460))}px`;
        win.style.top = `${Math.max(0, r.top + 60 + offset)}px`;
    }
    win.querySelectorAll('[data-actfield]').forEach(input => { input.value = act[input.dataset.actfield]; });

    win.addEventListener('input', (e) => {
        const field = e.target.dataset && e.target.dataset.actfield;
        const act = getKoreaPlace(placeId).activities.find(x => x.id === actId);
        if (!field || !act) return;
        act[field] = e.target.value;
        if (field === 'desc') {
            const title = koreaActivityTitle(placeId, act);
            win.querySelector('.title-bar-text').lastChild.textContent = ` ${title}`;
            const task = document.getElementById(`taskbar-${appId}`);
            if (task) task.lastChild.textContent = ` ${title}`;
        }
        if (koreaSelected === placeId) renderKoreaActivities();
        markKoreaDirty();
    });
    win.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
            e.preventDefault();
            saveKoreaPlans();
        }
    });
    win.querySelector('[data-actfield=desc]').focus();
}

function closeKoreaActivityWindows() {
    document.querySelectorAll('.korea-act-dialog').forEach(win => {
        const appId = win.id.replace('window-', '');
        closeWindow(appId);
        delete appContent[appId];
    });
}

function addKoreaActivity() {
    const place = getKoreaPlace(koreaSelected);
    const act = { id: newKoreaId(), date: '', time: '', desc: '', url: '', notes: '' };
    place.activities.push(act);
    renderKoreaActivities();
    markKoreaDirty();
    openKoreaActivity(koreaSelected, act.id);
}

function removeKoreaActivity(placeId, actId) {
    const place = getKoreaPlace(placeId);
    const act = place.activities.find(x => x.id === actId);
    if (!act) return;
    if (act.desc.trim() && !confirm(`Remove "${act.desc}"?`)) return;
    place.activities = place.activities.filter(x => x.id !== actId);
    const appId = koreaActivityWindowId(actId);
    closeWindow(appId);
    delete appContent[appId];
    if (koreaSelected === placeId) renderKoreaActivities();
    markKoreaDirty();
}

function selectKoreaPlace(id) {
    if (!koreaData) return;
    koreaSelected = id;
    const detail = document.querySelector('#window-korea-plans .korea-detail');
    const place = KOREA_PLACES.find(p => p.id === id);

    if (id === 'General') {
        detail.innerHTML = `
            <h3 class="korea-detail-title">General notes</h3>
            <textarea class="korea-field korea-field-general" data-field="general" spellcheck="false"></textarea>`;
        detail.querySelector('textarea').value = koreaData.general;
        updateKoreaPlaceMarks();
        return;
    }

    const data = getKoreaPlace(id);
    detail.innerHTML = `
        <h3 class="korea-detail-title">${place.name} <span>${place.ko}</span></h3>
        <fieldset class="korea-group">
            <legend>Accommodation</legend>
            <div class="korea-stays"></div>
            <button type="button" class="win98-btn korea-add-btn" onclick="addKoreaStay()">+ Add accommodation</button>
        </fieldset>
        <fieldset class="korea-group">
            <legend>Activities</legend>
            <div class="korea-activities"></div>
            <button type="button" class="win98-btn korea-add-btn" onclick="addKoreaActivity()">+ Add activity</button>
        </fieldset>
        ${KOREA_TEXT_FIELDS.map(f => `
            <label for="korea-${f.id}">${f.label}:</label>
            <textarea class="korea-field" id="korea-${f.id}" data-field="${f.id}" rows="${f.rows}" spellcheck="false"></textarea>
        `).join('')}`;
    detail.querySelectorAll('[data-field]').forEach(el => { el.value = data[el.dataset.field] || ''; });
    renderKoreaStays();
    renderKoreaActivities();
    updateKoreaPlaceMarks();
}

function onKoreaInput(e) {
    if (!koreaData || !e.target.dataset) return;
    const { field, stay } = e.target.dataset;
    if (field === 'general') {
        koreaData.general = e.target.value;
    } else if (field) {
        getKoreaPlace(koreaSelected)[field] = e.target.value;
    } else if (stay) {
        const row = e.target.closest('.korea-stay');
        const item = getKoreaPlace(koreaSelected).stays.find(x => x.id === row.dataset.id);
        item[stay] = e.target.value;
        row.querySelector('.korea-nights').textContent = koreaNights(item);
    } else {
        return;
    }
    markKoreaDirty();
}

let koreaClient = null;
let koreaDirty = false;

function getKoreaClient() {
    if (koreaClient) return koreaClient;
    const cfg = window.KOREA_SUPABASE || {};
    if (!window.supabase || !cfg.url || !cfg.key || cfg.url.startsWith('YOUR_')) return null;
    koreaClient = window.supabase.createClient(cfg.url, cfg.key);
    return koreaClient;
}

function setKoreaStatus(text) {
    const el = document.querySelector('#window-korea-plans .korea-status');
    if (el) el.textContent = text;
}

function formatKoreaTime(iso) {
    return new Date(iso).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
}

// Desktop icon: go straight to the plans when already logged in
async function openKorea() {
    if (document.getElementById('window-korea-plans')) {
        bringToFront('korea-plans');
        return;
    }
    const client = getKoreaClient();
    if (client) {
        const { data } = await client.auth.getSession();
        if (data.session) {
            openKoreaPlans();
            return;
        }
    }
    openWindow('korea-login');
    if (!client) {
        document.querySelector('#window-korea-login .korea-login-status').textContent =
            window.supabase ? 'Korea.exe is not configured yet.' : 'Could not load the log on service.';
    }
}

async function koreaLogin(form) {
    const status = form.querySelector('.korea-login-status');
    const passwordInput = form.querySelector('input[name="password"]');
    const buttons = form.querySelectorAll('button');
    const client = getKoreaClient();

    if (!client) {
        status.textContent = window.supabase ? 'Korea.exe is not configured yet.' : 'Could not load the log on service.';
        return;
    }

    status.textContent = 'Logging on...';
    buttons.forEach(b => b.disabled = true);
    const { error } = await client.auth.signInWithPassword({
        email: form.querySelector('input[name="email"]').value.trim(),
        password: passwordInput.value
    });
    buttons.forEach(b => b.disabled = false);

    if (error) {
        status.textContent = error.code === 'invalid_credentials'
            ? 'The e-mail address or password is incorrect.'
            : `Could not log on: ${error.message}`;
        passwordInput.value = '';
        passwordInput.focus();
        return;
    }

    closeWindow('korea-login');
    openKoreaPlans();
}

async function openKoreaPlans() {
    koreaDirty = false;
    koreaData = null;
    koreaSelected = 'General';
    openWindow('korea-plans');
    const win = document.getElementById('window-korea-plans');

    win.addEventListener('input', onKoreaInput);
    win.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
            e.preventDefault();
            saveKoreaPlans();
        }
        // Keyboard support for the map markers
        if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('korea-city')) {
            e.preventDefault();
            selectKoreaPlace(e.target.dataset.place);
        }
    });

    await loadKoreaTrip();
}

// The trip is one shared row (id 1) that every account reads and edits.
// koreaVersion is its updated_at when we loaded or last saved it, so a save
// can detect that someone else saved in between.
let koreaVersion = null;
let koreaBase = null;      // the plans as last loaded/saved: the base for merging
let koreaSaving = false;

function cloneKorea(value) {
    return JSON.parse(JSON.stringify(value));
}

function koreaSavedText(row) {
    return `Last saved: ${formatKoreaTime(row.updated_at)}${row.updated_by_email ? ` by ${row.updated_by_email}` : ''}`;
}

async function fetchKoreaTrip() {
    return getKoreaClient()
        .from('korea_trip')
        .select('content, updated_at, updated_by_email')
        .eq('id', 1)
        .maybeSingle();
}

async function loadKoreaTrip() {
    const win = document.getElementById('window-korea-plans');
    closeKoreaActivityWindows(); // they point at the data being replaced
    const { data, error } = await fetchKoreaTrip();

    if (error) {
        setKoreaStatus(`Could not load plans: ${error.message}`);
        win.querySelector('.korea-detail').innerHTML = '<p class="korea-loading">Could not load the plans.</p>';
        return;
    }

    koreaVersion = data ? data.updated_at : null;
    koreaData = parseKoreaContent(data && data.content);
    koreaBase = cloneKorea(koreaData);
    koreaDirty = false;
    selectKoreaPlace(koreaSelected);
    setKoreaStatus(data ? koreaSavedText(data) : 'New plan - not saved yet');
}

async function reloadKoreaPlans() {
    if (koreaDirty && !confirm('Discard your unsaved changes and load the latest saved version?')) return;
    setKoreaStatus('Loading...');
    await loadKoreaTrip();
}

// ---- Merging: apply my changes on top of the latest saved version ----
// base = what I loaded, mine = what I have now (changed in place),
// theirs = what is saved now. Per field: what I changed wins, everything
// else is taken from theirs. Items (accommodation, activities) match by id:
// additions from both sides are kept; deleting something the other side
// changed (or the other way round) asks first.

function koreaItemLabel(placeId, list, item) {
    const place = KOREA_PLACES.find(p => p.id === placeId);
    const where = place ? place.name : placeId;
    return list === 'stays'
        ? `the accommodation "${item.name || item.checkIn || 'without a name'}" in ${where}`
        : `the activity "${item.desc || '(no description)'}" in ${where}`;
}

function mergeKoreaInto(base, mine, theirs, who) {
    let tookTheirs = false;
    const val = (obj, f) => (obj && obj[f]) || '';
    const FIELD_NAMES = {
        general: 'General notes', food: 'Food & drink', notes: 'Notes', checkIn: 'Check-in', checkOut: 'Check-out',
        name: 'Name and address', url: 'Website', date: 'Date', time: 'Time', desc: 'Description'
    };
    const short = text => (text.length > 120 ? `${text.slice(0, 120)}...` : text) || '(empty)';
    // what: description of where the field is, used when both sides changed it
    const takeField = (m, b, t, f, what) => {
        const mv = val(m, f), bv = val(b, f), tv = val(t, f);
        if (tv === mv || tv === bv) return;          // no change from them, or same as mine
        if (mv === bv) {                             // only they changed it
            m[f] = tv;
            tookTheirs = true;
            return;
        }
        // Both changed the same field to something different: ask
        const keepMine = confirm(
            `${who} also changed ${FIELD_NAMES[f] || f}${what ? ` of ${what}` : ''} after you opened the plans.\n\n` +
            `Yours: ${short(mv)}\nTheirs: ${short(tv)}\n\n` +
            `OK: keep your version.\nCancel: keep their version.`);
        if (!keepMine) {
            m[f] = tv;
            tookTheirs = true;
        }
    };

    takeField(mine, base, theirs, 'general');

    const placeIds = new Set([...Object.keys(mine.places), ...Object.keys(theirs.places)]);
    for (const pid of placeIds) {
        const m = mine.places[pid] || (mine.places[pid] = normalizeKoreaPlace(null, pid));
        const b = base.places[pid] || normalizeKoreaPlace(null, pid);
        const t = theirs.places[pid] || normalizeKoreaPlace(null, pid);
        const placeName = (KOREA_PLACES.find(p => p.id === pid) || { name: pid }).name;
        takeField(m, b, t, 'food', placeName);
        takeField(m, b, t, 'notes', placeName);

        for (const [list, fields] of [['stays', KOREA_STAY_FIELDS], ['activities', KOREA_ACTIVITY_FIELDS]]) {
            const B = new Map(b[list].map(x => [x.id, x]));
            const T = new Map(t[list].map(x => [x.id, x]));
            const M = new Map(m[list].map(x => [x.id, x]));
            const same = (x, y) => fields.every(f => val(x, f) === val(y, f));
            const result = [];

            for (const item of m[list]) {
                const bItem = B.get(item.id);
                const tItem = T.get(item.id);
                if (!bItem) { result.push(item); continue; }          // I added it
                if (!tItem) {                                          // someone else deleted it
                    if (same(item, bItem)) { tookTheirs = true; continue; }
                    const keep = confirm(
                        `${who} deleted ${koreaItemLabel(pid, list, item)}, but you changed it.\n\n` +
                        `OK: keep it with your changes.\nCancel: delete it.`);
                    if (keep) result.push(item); else tookTheirs = true;
                    continue;
                }
                fields.forEach(f => takeField(item, bItem, tItem, f, koreaItemLabel(pid, list, item))); // both have it
                result.push(item);
            }
            for (const bItem of b[list]) {                             // I deleted it
                const tItem = T.get(bItem.id);
                if (M.has(bItem.id) || !tItem || same(tItem, bItem)) continue;
                const del = confirm(
                    `${who} changed ${koreaItemLabel(pid, list, tItem)} after you opened the plans.\n\n` +
                    `OK: delete it anyway.\nCancel: keep their version.`);
                if (!del) { result.push(cloneKorea(tItem)); tookTheirs = true; }
            }
            for (const tItem of t[list]) {                             // someone else added it
                if (!B.has(tItem.id) && !M.has(tItem.id)) {
                    result.push(cloneKorea(tItem));
                    tookTheirs = true;
                }
            }
            m[list] = result;
        }
    }
    return tookTheirs;
}

// Show merged changes without losing the cursor of the field being edited
function refreshKoreaView() {
    const main = document.getElementById('window-korea-plans');
    if (!main) return;
    const active = document.activeElement;
    let restore = null;
    if (main.contains(active) && active.dataset) {
        const key = ['field', 'stay'].find(k => active.dataset[k]);
        if (key) {
            const row = active.closest('[data-id]');
            restore = { sel: `[data-${key}="${active.dataset[key]}"]`, rowId: row && row.dataset.id, start: active.selectionStart, end: active.selectionEnd };
        }
    }
    selectKoreaPlace(koreaSelected);
    if (restore) {
        const scope = restore.rowId ? main.querySelector(`[data-id="${restore.rowId}"]`) : main;
        const el = scope && scope.querySelector(restore.sel);
        if (el) {
            el.focus();
            try { el.setSelectionRange(restore.start, restore.end); } catch (e) { /* date inputs */ }
        }
    }

    document.querySelectorAll('.korea-act-dialog').forEach(win => {
        const act = koreaData.places[win.dataset.place] &&
            koreaData.places[win.dataset.place].activities.find(x => x.id === win.dataset.actId);
        const appId = win.id.replace('window-', '');
        if (!act) {                     // deleted by someone else
            closeWindow(appId);
            delete appContent[appId];
            return;
        }
        // Only fields whose data changed differ (typing updates the data at once),
        // so this never overwrites something the user is still typing
        win.querySelectorAll('[data-actfield]').forEach(input => {
            const value = act[input.dataset.actfield];
            if (input.value === value) return;
            const focused = input === document.activeElement;
            input.value = value;
            if (focused) {
                try { input.setSelectionRange(value.length, value.length); } catch (e) { /* date inputs */ }
            }
        });
    });
}

async function saveKoreaPlans() {
    if (!koreaData || koreaSaving) return;

    const client = getKoreaClient();
    const { data: sessionData } = await client.auth.getSession();
    if (!sessionData.session) {
        setKoreaStatus('Your session has expired. Copy your text, log off and log on again.');
        return;
    }

    koreaSaving = true;
    setKoreaStatus('Saving...');
    let mergedFrom = null;
    try {
        for (let attempt = 0; attempt < 3; attempt++) {
            // 1. Get the latest saved version
            const { data: latest, error: loadError } = await fetchKoreaTrip();
            if (loadError) {
                setKoreaStatus(`Could not save: ${loadError.message}`);
                return;
            }

            // 2. Someone else saved since we loaded: merge their changes in
            if (latest && latest.updated_at !== koreaVersion) {
                const who = latest.updated_by_email || 'Someone else';
                const theirs = parseKoreaContent(latest.content);
                if (mergeKoreaInto(koreaBase, koreaData, theirs, who)) mergedFrom = who;
                koreaBase = theirs;          // my changes now sit on top of theirs
                koreaVersion = latest.updated_at;
            }

            // 3. Write, but only over the version we just merged with
            const content = JSON.stringify(koreaData);
            const seq = koreaEditSeq;
            if (latest && content === latest.content) {
                koreaBase = cloneKorea(koreaData);
                koreaDirty = koreaEditSeq !== seq;
                refreshKoreaView();
                setKoreaStatus(koreaSavedText(latest) + (mergedFrom ? ' (loaded their changes)' : ''));
                return;
            }
            const query = latest
                ? client.from('korea_trip').update({ content }).eq('id', 1).eq('updated_at', latest.updated_at)
                : client.from('korea_trip').insert({ id: 1, content });
            const { data, error } = await query.select('updated_at, updated_by_email');

            const raced = (error && error.code === '23505') || (!error && data.length === 0);
            if (raced) continue;             // someone saved in the meantime: merge again
            if (error) {
                setKoreaStatus(`Could not save: ${error.message}`);
                return;
            }

            koreaVersion = data[0].updated_at;
            koreaBase = parseKoreaContent(content);
            koreaDirty = koreaEditSeq !== seq;   // still dirty if typed during the save
            if (mergedFrom) refreshKoreaView();
            setKoreaStatus(koreaSavedText(data[0]) + (mergedFrom ? ` (merged with changes by ${mergedFrom})` : ''));
            return;
        }
        setKoreaStatus('Could not save: the plans keep changing. Please try again.');
    } finally {
        koreaSaving = false;
    }
}

async function koreaLogOff() {
    if (koreaDirty && !confirm('You have unsaved changes. Log off anyway?')) return;
    koreaDirty = false;
    closeWindow('korea-plans');
    koreaData = null;
    koreaBase = null;
    koreaVersion = null;
    const client = getKoreaClient();
    if (client) await client.auth.signOut();
}

function openWindow(appId) {
    // Check if already open
    if (document.getElementById(`window-${appId}`)) {
        bringToFront(appId);
        return;
    }

    const app = appContent[appId];
    const win = document.createElement('div');
    win.className = 'window-98';
    win.id = `window-${appId}`;
    win.style.zIndex = ++zIndexCounter;

    // Random initial position
    const randX = 50 + Math.random() * 50;
    const randY = 50 + Math.random() * 50;
    win.style.left = `${randX}px`;
    win.style.top = `${randY}px`;

    const contentHtml = app.render ? app.render() : app.content; // Fallback

    win.innerHTML = `
        <div class="title-bar" onmousedown="startDrag(event, '${appId}')">
            <div class="title-bar-text">
                <img src="${app.icon}" width="16" height="16">
                ${app.title}
            </div>
            <div class="title-bar-controls">
                <button aria-label="Minimize" onclick="minimizeWindow('${appId}')">_</button>
                <button aria-label="Maximize" onclick="maximizeWindow('${appId}')">□</button>
                <button aria-label="Close" onclick="closeWindow('${appId}')">X</button>
            </div>
        </div>
        <div class="window-body">
            ${contentHtml}
        </div>
        <div class="resize-handle" onmousedown="initResize(event, this.parentNode)"></div>
    `;

    win.addEventListener('mousedown', () => bringToFront(appId));
    windowArea.appendChild(win);

    // Add to Taskbar
    const taskbarItem = document.createElement('div');
    taskbarItem.className = 'taskbar-app active';
    taskbarItem.id = `taskbar-${appId}`;
    taskbarItem.innerHTML = `<img src="${app.icon}"> ${app.title}`;
    taskbarItem.onclick = () => toggleWindow(appId);
    taskbarApps.appendChild(taskbarItem);

    // autofocus is ignored for content inserted after page load
    const autofocusEl = win.querySelector('[autofocus]');
    if (autofocusEl) autofocusEl.focus();
}

function closeWindow(appId) {
    if (appId === 'korea-plans') {
        if (koreaDirty && !confirm('You have unsaved changes. Close anyway?')) return;
        koreaDirty = false;
        closeKoreaActivityWindows();
    }
    const win = document.getElementById(`window-${appId}`);
    if (win) win.remove();
    const taskItem = document.getElementById(`taskbar-${appId}`);
    if (taskItem) taskItem.remove();

    if (appId === 'update-complete') {
        closeWindow('windows-update');
    }
}

function showUpdateComplete() {
    openWindow('update-complete');
    const updateWin = document.getElementById('window-windows-update');
    if (updateWin) {
        const overlay = document.createElement('div');
        overlay.style.position = 'absolute';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.zIndex = '100';
        updateWin.appendChild(overlay);

        const completeWin = document.getElementById('window-update-complete');
        if (completeWin) {
            const rect = updateWin.getBoundingClientRect();
            completeWin.style.left = `${Math.max(0, rect.left + rect.width / 2 - 125)}px`;
            completeWin.style.top = `${Math.max(0, rect.top + rect.height / 2 - 60)}px`;
            completeWin.style.width = '250px';
            completeWin.style.height = 'auto';
        }
    }
}

function bringToFront(appId) {
    const win = document.getElementById(`window-${appId}`);
    if (win) {
        win.style.zIndex = ++zIndexCounter;
        updateTaskbarActiveState(appId);

        if (appId === 'windows-update') {
            const popup = document.getElementById('window-update-complete');
            if (popup) {
                popup.style.zIndex = ++zIndexCounter;
                updateTaskbarActiveState('update-complete');
            }
        }
    }
}

function toggleWindow(appId) {
    const win = document.getElementById(`window-${appId}`);
    if (win) {
        if (win.style.display === 'none') {
            win.style.display = 'flex';
            bringToFront(appId);
        } else {
            // If it's the top window, minimize it
            if (parseInt(win.style.zIndex) === zIndexCounter) {
                win.style.display = 'none';
                document.getElementById(`taskbar-${appId}`).classList.remove('active');
            } else {
                bringToFront(appId);
            }
        }
    }
}

function minimizeWindow(appId) {
    const win = document.getElementById(`window-${appId}`);
    if (!win) return;
    win.style.display = 'none';
    const taskItem = document.getElementById(`taskbar-${appId}`);
    if (taskItem) taskItem.classList.remove('active');
}

function maximizeWindow(appId) {
    const win = document.getElementById(`window-${appId}`);
    if (!win) return;
    const btn = win.querySelector('.title-bar-controls button[aria-label="Maximize"], .title-bar-controls button[aria-label="Restore"]');
    if (win.classList.contains('maximized')) {
        // Restore previous position and size
        win.classList.remove('maximized');
        win.style.left = win.dataset.prevLeft || '';
        win.style.top = win.dataset.prevTop || '';
        win.style.width = win.dataset.prevWidth || '';
        win.style.height = win.dataset.prevHeight || '';
        if (btn) { btn.setAttribute('aria-label', 'Maximize'); btn.textContent = '□'; }
    } else {
        win.dataset.prevLeft = win.style.left;
        win.dataset.prevTop = win.style.top;
        win.dataset.prevWidth = win.style.width;
        win.dataset.prevHeight = win.style.height;
        win.classList.add('maximized');
        win.style.left = '0px';
        win.style.top = '0px';
        win.style.width = '';
        win.style.height = '';
        if (btn) { btn.setAttribute('aria-label', 'Restore'); btn.textContent = '❐'; }
    }
    bringToFront(appId);
}

function updateTaskbarActiveState(activeAppId) {
    // Remove active class from all
    document.querySelectorAll('.taskbar-app').forEach(el => el.classList.remove('active'));
    // Add to current
    const activeItem = document.getElementById(`taskbar-${activeAppId}`);
    if (activeItem) activeItem.classList.add('active');
}

function minimizeAll() {
    const windows = document.querySelectorAll('.window-98');
    windows.forEach(win => {
        win.style.display = 'none';
        const appId = win.id.replace('window-', '');
        document.getElementById(`taskbar-${appId}`).classList.remove('active');
    });
}

// Icon Management
const desktopIcons = document.querySelectorAll('.desktop-icon');

function arrangeIcons() {
    let startTop = 10;
    let startLeft = 10;
    const gap = 100; // Vertical spacing

    desktopIcons.forEach((icon, index) => {
        icon.style.top = `${startTop + (index * gap)}px`;
        icon.style.left = `${startLeft}px`;

        // Add mousedown for dragging icons
        icon.addEventListener('mousedown', (e) => {
            e.preventDefault();
            selectIcon(icon);
            startDragElement(e, icon);
        });
    });
}
arrangeIcons();

function selectIcon(selectedIcon) {
    desktopIcons.forEach(icon => icon.classList.remove('selected'));
    selectedIcon.classList.add('selected');
}

document.getElementById('desktop').addEventListener('mousedown', (e) => {
    if (e.target.id === 'desktop') {
        desktopIcons.forEach(icon => icon.classList.remove('selected'));
    }
});

// Generic Drag Functionality
let isDragging = false;
let currentDragElement = null;
let dragOffsetX = 0;
let dragOffsetY = 0;

function startDrag(e, appId) {
    // Wrapper for window title bar drag
    if (e.target.tagName === 'BUTTON') return;
    e.preventDefault();
    const win = document.getElementById(`window-${appId}`);
    if (win.classList.contains('maximized')) { bringToFront(appId); return; }
    startDragElement(e, win);
    bringToFront(appId);
}

function startDragElement(e, element) {
    isDragging = true;
    currentDragElement = element;
    const rect = element.getBoundingClientRect();
    dragOffsetX = e.clientX - rect.left;
    dragOffsetY = e.clientY - rect.top;
}

document.addEventListener('mousemove', (e) => {
    if (isDragging && currentDragElement) {
        // Simple bounds check could go here
        currentDragElement.style.left = `${e.clientX - dragOffsetX}px`;
        currentDragElement.style.top = `${e.clientY - dragOffsetY}px`;
    }
});

document.addEventListener('mouseup', () => {
    isDragging = false;
    currentDragElement = null;
    isResizing = false;
    currentResizeElement = null;
});

// Resize Functionality
let isResizing = false;
let currentResizeElement = null;
let startWidth, startHeight, startX, startY;

function initResize(e, windowElement) {
    e.preventDefault();
    e.stopPropagation(); // Prevent drag start
    isResizing = true;
    currentResizeElement = windowElement;
    startX = e.clientX;
    startY = e.clientY;

    // Get current computed style dimensions (excluding borders if box-sizing is border-box, checking logic)
    // The .window-98 width is likely set in style or defaults.
    // CSS says width: 400px initially.
    const rect = windowElement.getBoundingClientRect();
    startWidth = rect.width;
    startHeight = rect.height;

    bringToFront(windowElement.id.replace('window-', ''));
}

document.addEventListener('mousemove', (e) => {
    if (isDragging && currentDragElement) {
        currentDragElement.style.left = `${e.clientX - dragOffsetX}px`;
        currentDragElement.style.top = `${e.clientY - dragOffsetY}px`;
    }
    if (isResizing && currentResizeElement) {
        const width = startWidth + (e.clientX - startX);
        const height = startHeight + (e.clientY - startY);

        // Minimum dictionary
        if (width > 200) currentResizeElement.style.width = `${width}px`;
        if (height > 150) currentResizeElement.style.height = `${height}px`;
    }
});

// Icon double click simulated by HTML ondblclick

// Prevent default native drag (ghost image)
document.addEventListener('dragstart', (e) => {
    e.preventDefault();
});


/* Start Menu & Shutdown Logic */
const startMenu = document.getElementById('start-menu');
const startButton = document.getElementById('start-button');
const shutdownDialog = document.getElementById('window-shutdown');
const shutdownScreen = document.getElementById('shutdown-screen');

function toggleStartMenu() {
    if (startMenu.style.display === 'flex') {
        startMenu.style.display = 'none';
        startButton.classList.remove('active');
    } else {
        startMenu.style.display = 'flex';
        startButton.classList.add('active');
    }
}

// Bind click to Start Button
startButton.onclick = (e) => {
    e.stopPropagation();
    toggleStartMenu();
};

// Text File Content Loading (Simulated fetch)
const fileSystem = {
    'raijin_lore.txt': `Raijin (雷神), also known as Kaminari-sama (雷様) or Raiden-sama (雷電様), is a god of lightning, thunder, and storms in Japanese mythology and the Shinto religion.

The name "Raijin" is derived from the Japanese words "rai" (thunder) and "shin" or "jin" (god). He is typically depicted as a demon-looking spirit beating drums to create thunder, usually with the symbol 'tomoe' drawn on the drums.

Origins:
According to the Kojiki, Raijin was born from the rotting corpse of Izanami no Mikoto specifically, from her chest, after she died giving birth to the fire god Kagutsuchi and descended into Yomi (the underworld). When her husband Izanagi went to retrieve her, he was horrified by her decaying appearance and fled, with Raijin and other thunder deities chasing him.

Appearance:
He is often portrayed as a muscular, fierce figure with red skin, a terrifying face, and wild hair blowing in the storm. Despite his frightening appearance, he is a protective figure who defends Japan against invaders and is credited with the "Divine Wind" (Kamikaze) that stopped the Mongol invasions in 1274 and 1281.

Companions:
He is often accompanied by Fujin (the god of wind) and his son Raitaro (Thunder Boy).`,

    'drums.txt': `The Drums of Thunder

Raijin's most distinctive attribute is his ring of drums, known as 'Taiko'. He carries these drums on his back or floats surrounded by them in a ring.

Thunder Creation:
By striking these drums with his hammers/drumsticks, Raijin creates the sound of thunder that rolls across the sky. Each drum beat sends a shockwave that we hear as the rumble of a storm.

Symbolism:
The drums are decorated with the 'Tomoe' (巴) symbol, usually a Mitsudomoe (three comma shapes swirling in a circle). This symbol represents the cycle of life, the play of forces in the cosmos, and the trinity of heaven, earth, and humanity. It is strongly associated with Shinto shrines and the thunder god himself.

Power:
The drums are not just instruments but weapons of divine power. They channel the raw energy of the storm. In some legends, the sound of his drums can summon rain to end droughts, making him a vital deity for agriculture and farmers.`,

    'folklore.txt': `Folklore & Superstitions

Raijin is a figure of both fear and respect in Japanese culture.

Hide Your Belly Button!
One of the most famous superstitions involving Raijin is the warning parents give to children during thunderstorms: "Hide your belly button!" (Kaminari-sama ga heso o tori ni kuru). It is said that Raijin loves to eat human navels (belly buttons), so you must cover your stomach to protect yourself. This folklore likely originated as a way to ensure children stayed warm and didn't expose their stomachs to the sudden temperature drops that accompany rainstorms.

The God Catcher
There is a legend about Sugaru, the "God Catcher," who was ordered by the Emperor to catch the Thunder God to stop a storm. Sugaru prayed and then, with divine help, managed to bind Raijin, bringing him to the palace only to have the Emperor release him in exchange for ending the storms.

Temples and Statues
Statues of Raijin (often paired with Fujin, the Wind God) guard the entrances of many shrines and temples in Japan, most famously the Kaminarimon (Thunder Gate) of Senso-ji Temple in Asakusa, Tokyo. Standing there, they protect the sacred space from evil spirits and storms.`
};

async function openNotepad(filename) {
    let content = "Loading...";
    try {
        const response = await fetch(filename);
        if (response.ok) {
            content = await response.text();
        } else {
            content = "Error loading file.";
        }
    } catch (e) {
        content = fileSystem[filename] || "File not found.";
    }

    // Reuse or create notepad window
    const appId = 'notepad-' + filename;

    // Quick hack to reuse the openWindow structure but override content
    // We'll define a temporary app entry
    appContent[appId] = {
        title: filename + ' - Notepad',
        icon: 'https://win98icons.alexmeub.com/icons/png/notepad-0.png',
        type: 'notepad',
        content: content,
        render: appContent['raijin-bio'].render
    };

    openWindow(appId);
}

// Close Start Menu when clicking outside
document.addEventListener('click', (e) => {
    if (startMenu.style.display === 'flex' &&
        !startMenu.contains(e.target) &&
        !startButton.contains(e.target)) {
        startMenu.style.display = 'none';
        startButton.classList.remove('active');
    }
});

function openRun() {
    toggleStartMenu();
    // Placeholder for Run dialog
    alert("Run dialog not implemented yet.");
}

function openShutdown() {
    toggleStartMenu();
    shutdownDialog.style.display = 'flex';

    // Center the window manually
    const rect = shutdownDialog.getBoundingClientRect();
    const x = (window.innerWidth - rect.width) / 2;
    const y = (window.innerHeight - rect.height) / 2;

    shutdownDialog.style.left = `${Math.max(0, x)}px`;
    shutdownDialog.style.top = `${Math.max(0, y)}px`;
}

function closeShutdown() {
    shutdownDialog.style.display = 'none';
}

function performShutdown() {
    const action = document.querySelector('input[name="shutdown-action"]:checked').value;

    closeShutdown();

    if (action === 'shutdown') {
        // Try to close the tab
        window.close();

        // Hide UI, show safe screen (fallback)
        document.getElementById('taskbar').style.display = 'none';
        document.getElementById('desktop').style.display = 'none';
        shutdownScreen.style.display = 'flex';

        // Optional: Enter full screen to make it immersive?
        // document.documentElement.requestFullscreen();

    } else if (action === 'restart' || action === 'restart-dos') {
        location.reload();
    }
}

function navigateBrowser(inputElement) {
    const url = inputElement.value;
    const iframe = document.getElementById('browser-frame-internet-explorer');
    if (iframe) {
        // Basic check to add protocol if missing
        let targetUrl = url;
        if (!targetUrl.startsWith('http://') && !targetUrl.startsWith('https://')) {
            targetUrl = 'https://' + targetUrl;
        }
        iframe.src = targetUrl;
        const status = document.querySelector('#window-internet-explorer .ie-status-main span');
        if (status) status.textContent = 'Done';
    }
}

