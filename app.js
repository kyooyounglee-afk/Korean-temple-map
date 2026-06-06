/* ============================================================
   대한민국 유명 사찰 지도 - Application Logic
   ============================================================ */

// ============================================================
// 상태 관리
// ============================================================
const state = {
    map: null,
    markers: {},
    currentFilter: 'all',
    currentSearch: '',
    selectedId: null,
    markersGroup: null,
    activeInfoId: null
};

// DOM 요소 캐싱
const dom = {
    loading: document.getElementById('loading-screen'),
    map: document.getElementById('map'),
    detailPanel: document.getElementById('detail-panel'),
    dpRegion: document.getElementById('dp-region'),
    dpName: document.getElementById('dp-name'),
    dpAddress: document.getElementById('dp-address'),
    dpBasicInfo: document.getElementById('dp-basic-info'),
    dpHours: document.getElementById('dp-hours'),
    dpAdmission: document.getElementById('dp-admission'),
    dpPhone: document.getElementById('dp-phone'),
    dpDescription: document.getElementById('dp-description'),
    dpHighlights: document.getElementById('dp-highlights'),
    dpTreasures: document.getElementById('dp-treasures'),
    dpWebsite: document.getElementById('dp-website'),
    dpDirection: document.getElementById('dp-direction'),
    dpClose: document.getElementById('dp-close'),
    sidebar: document.getElementById('sidebar'),
    sidebarClose: document.getElementById('sidebar-close'),
    menuToggle: document.getElementById('menu-toggle'),
    listContainer: document.getElementById('list-container'),
    searchInput: document.getElementById('search-input'),
    searchClear: document.getElementById('search-clear'),
    resultCount: document.getElementById('result-count'),
    filterBtns: document.querySelectorAll('.filter-btn'),
    myLocationBtn: document.getElementById('my-location-btn'),
    modal: document.getElementById('detail-modal'),
    modalClose: document.querySelector('.modal-close'),
    modalBackdrop: document.querySelector('.modal-backdrop'),
    detailContent: document.getElementById('detail-content'),
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toast-message')
};

// ============================================================
// 유틸리티 함수
// ============================================================
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function highlightText(text, query) {
    if (!query.trim()) return escapeHtml(text);
    const q = query.trim().toLowerCase();
    const idx = text.toLowerCase().indexOf(q);
    if (idx === -1) return escapeHtml(text);
    
    const before = escapeHtml(text.substring(0, idx));
    const matched = escapeHtml(text.substring(idx, idx + q.length));
    const after = escapeHtml(text.substring(idx + q.length));
    
    return `${before}<span class="matched">${matched}</span>${after}`;
}

// ============================================================
// 지역 매핑 (데이터의 region 값을 필터 값에 매핑)
// ============================================================
function getRegionGroup(region) {
    const map = {
        '서울': '서울',
        '부산': '경상',
        '대구': '경상',
        '인천': '경기',
        '대전': '충청',
        '경기': '경기',
        '강원': '강원',
        '충북': '충청',
        '충남': '충청',
        '전북': '전라',
        '전남': '전라',
        '경북': '경상',
        '경남': '경상',
        '제주': '제주'
    };
    return map[region] || region;
}

function getRegionIcon(region) {
    const icons = {
        '서울': 'fa-city',
        '경기': 'fa-mountain',
        '강원': 'fa-snowflake',
        '충청': 'fa-tree',
        '전라': 'fa-leaf',
        '경상': 'fa-mountain-sun',
        '제주': 'fa-umbrella-beach'
    };
    return icons[region] || 'fa-map-pin';
}

function getRegionColor(region) {
    const colors = {
        '서울': '#E53935',
        '경기': '#43A047',
        '강원': '#1E88E5',
        '충청': '#8E24AA',
        '전라': '#FB8C00',
        '경상': '#00897B',
        '제주': '#5C6BC0'
    };
    return colors[region] || 'var(--primary)';
}

// ============================================================
// 초기화
// ============================================================
function init() {
    initMap();
    initMarkers();
    initEventListeners();
    initSidebar();
    
    // 로딩 화면 제거
    setTimeout(() => {
        dom.loading.classList.add('hidden');
    }, 800);
    
    updateResultCount();
}

// ============================================================
// 지도 초기화
// ============================================================
function initMap() {
    const center = [36.5, 127.8];
    
    state.map = L.map('map', {
        center: center,
        zoom: 7.5,
        zoomControl: false,
        attributionControl: false
    });
    
    L.control.zoom({ position: 'bottomright' }).addTo(state.map);
    L.control.attribution({ position: 'bottomleft', prefix: false }).addTo(state.map);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
        minZoom: 6
    }).addTo(state.map);
    
    state.markersGroup = L.layerGroup().addTo(state.map);
}

// ============================================================
// 마커 및 팝업 생성
// ============================================================
function createRegionLabel(region) {
    const regionGroup = getRegionGroup(region);
    return {
        icon: getRegionIcon(regionGroup),
        cls: `marker-${regionGroup}`,
        markerCls: regionGroup
    };
}

function createMarkerIcon(temple) {
    const regionGroup = getRegionGroup(temple.region);
    const label = createRegionLabel(temple.region);
    return L.divIcon({
        className: `custom-marker ${label.cls}`,
        html: `<i class="fas ${label.icon}"></i>`,
        iconSize: [36, 36],
        iconAnchor: [18, 36],
        popupAnchor: [0, -40]
    });
}

function createPopupContent(temple) {
    const regionGroup = getRegionGroup(temple.region);
    const hours = temple.hours.summer || '';
    
    return `
        <div class="popup-content">
            <h3>${escapeHtml(temple.name)}</h3>
            <span class="popup-category" style="background: ${getRegionColor(regionGroup)}22; color: ${getRegionColor(regionGroup)}">
                ${escapeHtml(temple.region)} | ${temple.order || ''}
            </span>
            <div class="popup-address">
                <i class="fas fa-map-pin" style="font-size:0.75rem;color:var(--text-light)"></i> 
                ${escapeHtml(temple.address)}
            </div>
            <div class="popup-hours">
                <i class="far fa-clock" style="font-size:0.75rem"></i> 
                ${hours}
                ${temple.hours.holiday ? `<br><span style="color:var(--accent)">${escapeHtml(temple.hours.holiday)}</span>` : ''}
            </div>
            <button class="popup-btn" onclick="showDetailPanel(${temple.id})">
                <i class="fas fa-info-circle"></i> 상세정보
            </button>
        </div>
    `;
}

function initMarkers() {
    temples.forEach(temple => {
        const marker = L.marker([temple.lat, temple.lng], {
            icon: createMarkerIcon(temple)
        });
        
        marker.bindPopup(createPopupContent(temple), {
            className: 'custom-popup',
            closeButton: true,
            maxWidth: 320,
            minWidth: 280
        });
        
        marker.on('click', function() {
            showDetailPanel(temple.id);
            highlightSidebarItem(temple.id);
            state.selectedId = temple.id;
        });
        
        temple._marker = marker;
        state.markers[temple.id] = marker;
        state.markersGroup.addLayer(marker);
    });
}

// ============================================================
// 우측 상세 정보 패널
// ============================================================
function showDetailPanel(id) {
    const temple = temples.find(m => m.id === id);
    if (!temple) return;
    
    // 지역 배지
    dom.dpRegion.textContent = temple.region;
    dom.dpRegion.className = `region-badge`;
    dom.dpRegion.style.background = getRegionColor(getRegionGroup(temple.region));
    
    // 이름
    dom.dpName.textContent = temple.name;
    
    // 주소
    dom.dpAddress.querySelector('span').textContent = temple.address;
    
    // 기본 정보
    dom.dpBasicInfo.innerHTML = `
        <div class="info-grid">
            <div class="info-item">
                <span class="info-label">종파</span>
                <span class="info-value">${escapeHtml(temple.order)}</span>
            </div>
            <div class="info-item">
                <span class="info-label">창건</span>
                <span class="info-value">${escapeHtml(temple.founded)}</span>
            </div>
        </div>
    `;
    
    // 운영시간
    dom.dpHours.innerHTML = `
        <div class="hours-item"><span class="hours-label">하절기</span><span>${temple.hours.summer}</span></div>
        <div class="hours-item"><span class="hours-label">동절기</span><span>${temple.hours.winter}</span></div>
        <div class="hours-item"><span class="hours-label">휴무일</span><span style="color:var(--accent)">${temple.hours.holiday}</span></div>
    `;
    
    // 입장료
    dom.dpAdmission.textContent = temple.admission;
    
    // 전화
    dom.dpPhone.textContent = temple.phone;
    
    // 설명
    dom.dpDescription.textContent = temple.description;
    
    // 하이라이트
    if (temple.highlights && temple.highlights.length > 0) {
        dom.dpHighlights.innerHTML = temple.highlights.map(h => 
            `<span class="hl-tag">${escapeHtml(h)}</span>`
        ).join('');
    } else {
        dom.dpHighlights.innerHTML = '<span style="color:var(--text-light);font-size:0.8rem">정보 없음</span>';
    }
    
    // 문화재
    if (temple.treasures && temple.treasures.length > 0) {
        dom.dpTreasures.innerHTML = temple.treasures.map(tr => `
            <div class="tr-item">
                <div class="tr-name">${escapeHtml(tr.name)}</div>
                <div class="tr-desc">${escapeHtml(tr.description)}</div>
            </div>
        `).join('');
    } else {
        dom.dpTreasures.innerHTML = '<span style="color:var(--text-light);font-size:0.8rem">문화재 정보 없음</span>';
    }
    
    // 웹사이트
    dom.dpWebsite.href = temple.website || '#';
    if (!temple.website) {
        dom.dpWebsite.style.opacity = '0.5';
        dom.dpWebsite.style.pointerEvents = 'none';
    } else {
        dom.dpWebsite.style.opacity = '1';
        dom.dpWebsite.style.pointerEvents = 'auto';
    }
    
    // 길찾기 버튼
    dom.dpDirection.onclick = () => showDirection(temple.id);
    
    // 패널 표시
    dom.detailPanel.classList.remove('hidden');
}

function hideDetailPanel() {
    dom.detailPanel.classList.add('hidden');
    state.activeInfoId = null;
}

// ============================================================
// 사이드바 (목록)
// ============================================================
function getFilteredTemples() {
    let result = [...temples];
    
    if (state.currentFilter !== 'all') {
        result = result.filter(t => {
            const group = getRegionGroup(t.region);
            return group === state.currentFilter;
        });
    }
    
    if (state.currentSearch.trim()) {
        const q = state.currentSearch.trim().toLowerCase();
        result = result.filter(t => 
            t.name.toLowerCase().includes(q) || 
            t.address.toLowerCase().includes(q) ||
            (t.nameEn && t.nameEn.toLowerCase().includes(q)) ||
            (t.region && t.region.toLowerCase().includes(q)) ||
            (t.order && t.order.toLowerCase().includes(q))
        );
    }
    
    return result;
}

function initSidebar() {
    renderSidebarList(getFilteredTemples());
}

function renderSidebarList(items) {
    const container = dom.listContainer;
    
    if (items.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="padding:40px 20px;text-align:center">
                <i class="fas fa-search" style="font-size:2rem;color:var(--text-light);margin-bottom:12px;display:block"></i>
                <p style="color:var(--text-secondary);font-size:0.9rem">검색 결과가 없습니다.</p>
            </div>
        `;
        return;
    }
    
    let html = '';
    items.forEach(temple => {
        const regionGroup = getRegionGroup(temple.region);
        const label = createRegionLabel(temple.region);
        const isActive = state.selectedId === temple.id ? 'active' : '';
        const nameDisplay = state.currentSearch ? highlightText(temple.name, state.currentSearch) : escapeHtml(temple.name);
        const color = getRegionColor(regionGroup);
        
        html += `
            <div class="list-item ${isActive}" data-id="${temple.id}" onclick="onListItemClick(${temple.id})">
                <div class="list-item-icon" style="background:${color}">
                    <i class="fas ${label.icon}"></i>
                </div>
                <div class="list-item-info">
                    <div class="list-item-name">${nameDisplay}</div>
                    <div class="list-item-address">${escapeHtml(temple.address)}</div>
                </div>
                <span class="list-item-category" style="background:${color}22;color:${color}">${escapeHtml(temple.region)}</span>
            </div>
        `;
    });
    
    container.innerHTML = html;
    updateResultCount();
}

function onListItemClick(id) {
    const temple = temples.find(m => m.id === id);
    if (!temple) return;
    
    state.map.setView([temple.lat, temple.lng], 12, { animate: true });
    temple._marker.openPopup();
    
    showDetailPanel(temple.id);
    state.selectedId = id;
    highlightSidebarItem(id);
    
    if (window.innerWidth <= 768) {
        dom.sidebar.classList.add('collapsed');
    }
}

function highlightSidebarItem(id) {
    document.querySelectorAll('.list-item').forEach(el => {
        el.classList.toggle('active', parseInt(el.dataset.id) === id);
    });
}

function updateResultCount() {
    const filtered = getFilteredTemples();
    dom.resultCount.textContent = `총 ${filtered.length}곳`;
}

// ============================================================
// 상세 정보 모달 (전체 화면)
// ============================================================
function openDetail(id) {
    const temple = temples.find(m => m.id === id);
    if (!temple) return;
    
    const regionGroup = getRegionGroup(temple.region);
    
    const hoursHtml = `
        <div class="info-item">
            <span class="info-label">하절기</span>
            <span class="info-value">${temple.hours.summer}</span>
        </div>
        <div class="info-item">
            <span class="info-label">동절기</span>
            <span class="info-value">${temple.hours.winter}</span>
        </div>
        <div class="info-item">
            <span class="info-label">휴무일</span>
            <span class="info-value" style="color:var(--accent)">${temple.hours.holiday}</span>
        </div>
    `;
    
    const treasuresHtml = temple.treasures && temple.treasures.length > 0 
        ? temple.treasures.map(tr => `
            <div class="exhibition-item">
                <div class="exhibition-name">${escapeHtml(tr.name)}</div>
                <div class="exhibition-desc">${escapeHtml(tr.description)}</div>
            </div>
        `).join('')
        : '<div class="exhibition-item">문화재 정보가 없습니다.</div>';
    
    const highlightsHtml = temple.highlights && temple.highlights.length > 0
        ? temple.highlights.map(h => `<span class="highlight-tag">${escapeHtml(h)}</span>`).join('')
        : '';
    
    const content = `
        <div class="detail-banner" style="background: linear-gradient(135deg, ${getRegionColor(regionGroup)}, ${getRegionColor(regionGroup)}cc)">
            <div class="detail-banner-overlay"></div>
            <div class="detail-banner-content">
                <span class="detail-category">${escapeHtml(temple.region)} | ${escapeHtml(temple.order)}</span>
                <h2>${escapeHtml(temple.name)}</h2>
                <div class="detail-en">${temple.nameEn || ''}</div>
            </div>
        </div>
        <div class="detail-body">
            <div class="detail-section">
                <p class="detail-description">${escapeHtml(temple.description)}</p>
            </div>
            
            <div class="detail-section">
                <h3><i class="fas fa-info-circle"></i> 기본 정보</h3>
                <div class="info-grid">
                    <div class="info-item">
                        <span class="info-label">종파</span>
                        <span class="info-value">${escapeHtml(temple.order)}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">창건</span>
                        <span class="info-value">${escapeHtml(temple.founded)}</span>
                    </div>
                </div>
            </div>
            
            <div class="detail-section">
                <h3><i class="fas fa-clock"></i> 운영 정보</h3>
                <div class="info-grid">
                    ${hoursHtml}
                </div>
            </div>
            
            <div class="detail-section">
                <h3><i class="fas fa-map-pin"></i> 위치</h3>
                <div class="info-grid">
                    <div class="info-item">
                        <span class="info-label">주소</span>
                        <span class="info-value">${escapeHtml(temple.address)}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">입장료</span>
                        <span class="info-value">${escapeHtml(temple.admission)}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">전화</span>
                        <span class="info-value">${temple.phone}</span>
                    </div>
                    ${temple.website ? `
                    <div class="info-item">
                        <span class="info-label">웹사이트</span>
                        <span class="info-value"><a href="${temple.website}" target="_blank" rel="noopener">홈페이지 방문 <i class="fas fa-external-link-alt" style="font-size:0.75rem"></i></a></span>
                    </div>
                    ` : ''}
                </div>
            </div>
            
            <div class="detail-section">
                <h3><i class="fas fa-star"></i> 주요 볼거리</h3>
                ${highlightsHtml ? `<div class="highlights-list">${highlightsHtml}</div>` : '<p style="color:var(--text-light);font-size:0.85rem">정보 없음</p>'}
            </div>
            
            <div class="detail-section">
                <h3><i class="fas fa-gem"></i> 문화재</h3>
                <div class="exhibition-list">
                    ${treasuresHtml}
                </div>
            </div>
            
            <div class="detail-section">
                <h3><i class="fas fa-history"></i> 역사</h3>
                <p class="detail-description">${escapeHtml(temple.history)}</p>
            </div>
            
            <div class="detail-actions">
                ${temple.website ? `
                <a href="${temple.website}" target="_blank" rel="noopener" class="btn-primary">
                    <i class="fas fa-globe"></i> 공식 홈페이지
                </a>
                ` : ''}
                <button class="btn-secondary" onclick="showDirection(${temple.id})">
                    <i class="fas fa-directions"></i> 길찾기
                </button>
            </div>
        </div>
    `;
    
    dom.detailContent.innerHTML = content;
    dom.modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function showDirection(id) {
    const temple = temples.find(m => m.id === id);
    if (!temple) return;
    
    const url = `https://www.google.com/maps/dir/?api=1&destination=${temple.lat},${temple.lng}`;
    window.open(url, '_blank');
    showToast('Google Maps에서 길찾기를 시작합니다.');
}

function closeModal() {
    dom.modal.classList.add('hidden');
    document.body.style.overflow = '';
}

// ============================================================
// 필터링 기능
// ============================================================
function applyFilter(regionGroup) {
    state.currentFilter = regionGroup;
    state.selectedId = null;
    hideDetailPanel();
    
    dom.filterBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === regionGroup);
    });
    
    state.markersGroup.clearLayers();
    const filtered = getFilteredTemples();
    
    filtered.forEach(temple => {
        state.markersGroup.addLayer(state.markers[temple.id]);
    });
    
    renderSidebarList(filtered);
    
    const total = filtered.length;
    if (total === 0) {
        showToast('해당 지역에 검색 결과가 없습니다.');
    } else {
        showToast(`총 ${total}곳을 찾았습니다.`);
    }
}

// ============================================================
// 검색 기능
// ============================================================
function handleSearch() {
    state.currentSearch = dom.searchInput.value;
    state.selectedId = null;
    hideDetailPanel();
    
    if (state.currentSearch.trim()) {
        dom.searchClear.classList.remove('hidden');
    } else {
        dom.searchClear.classList.add('hidden');
    }
    
    state.markersGroup.clearLayers();
    const filtered = getFilteredTemples();
    
    filtered.forEach(temple => {
        state.markersGroup.addLayer(state.markers[temple.id]);
    });
    
    renderSidebarList(filtered);
}

function clearSearch() {
    dom.searchInput.value = '';
    dom.searchClear.classList.add('hidden');
    handleSearch();
}

// ============================================================
// 내 위치 찾기
// ============================================================
function goToMyLocation() {
    if (!navigator.geolocation) {
        showToast('이 브라우저는 위치 정보를 지원하지 않습니다.');
        return;
    }
    
    showToast('위치를 확인하는 중...');
    
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            state.map.setView([latitude, longitude], 13, { animate: true });
            
            state.map.eachLayer(layer => {
                if (layer._isMyLocation) {
                    state.map.removeLayer(layer);
                }
            });
            
            const myIcon = L.divIcon({
                className: 'my-location-marker',
                html: '<div style="width:16px;height:16px;background:#4285f4;border:3px solid white;border-radius:50%;box-shadow:0 2px 6px rgba(0,0,0,0.3)"></div>',
                iconSize: [16, 16],
                iconAnchor: [8, 8]
            });
            
            const myMarker = L.marker([latitude, longitude], { icon: myIcon }).addTo(state.map);
            myMarker._isMyLocation = true;
            
            showToast('현재 위치를 찾았습니다.');
        },
        (error) => {
            let msg = '위치를 찾을 수 없습니다.';
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    msg = '위치 권한이 거부되었습니다. 브라우저 설정을 확인해주세요.';
                    break;
                case error.POSITION_UNAVAILABLE:
                    msg = '위치 정보를 사용할 수 없습니다.';
                    break;
                case error.TIMEOUT:
                    msg = '위치 확인 시간이 초과되었습니다.';
                    break;
            }
            showToast(msg);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
}

// ============================================================
// 토스트 메시지
// ============================================================
let toastTimer = null;

function showToast(message) {
    dom.toastMessage.textContent = message;
    dom.toast.classList.remove('hidden');
    
    if (toastTimer) clearTimeout(toastTimer);
    
    toastTimer = setTimeout(() => {
        dom.toast.classList.add('hidden');
    }, 3000);
}

// ============================================================
// 이벤트 리스너
// ============================================================
function initEventListeners() {
    // 사이드바 토글
    dom.menuToggle.addEventListener('click', () => {
        dom.sidebar.classList.toggle('collapsed');
    });
    
    dom.sidebarClose.addEventListener('click', () => {
        dom.sidebar.classList.add('collapsed');
    });
    
    // 필터 버튼
    dom.filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            applyFilter(btn.dataset.filter);
        });
    });
    
    // 검색
    dom.searchInput.addEventListener('input', handleSearch);
    dom.searchClear.addEventListener('click', clearSearch);
    
    // 내 위치
    dom.myLocationBtn.addEventListener('click', goToMyLocation);
    
    // 상세 패널 닫기
    dom.dpClose.addEventListener('click', () => {
        hideDetailPanel();
        state.selectedId = null;
        highlightSidebarItem(-1);
    });
    
    // 모달 닫기
    dom.modalClose.addEventListener('click', closeModal);
    dom.modalBackdrop.addEventListener('click', closeModal);
    
    // ESC 키로 모달 닫기
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
    
    // 지도 클릭 시 패널 닫기
    state.map.on('click', () => {
        hideDetailPanel();
        state.selectedId = null;
        highlightSidebarItem(-1);
    });
    
    // 반응형 처리
    if (window.innerWidth <= 768) {
        dom.sidebar.classList.add('collapsed');
    }
    
    window.addEventListener('resize', () => {
        if (window.innerWidth <= 768) {
            dom.sidebar.classList.add('collapsed');
        }
    });
}

// ============================================================
// 전역 함수
// ============================================================
window.openDetail = openDetail;
window.showDirection = showDirection;
window.onListItemClick = onListItemClick;
window.showDetailPanel = showDetailPanel;

// ============================================================
// 앱 시작
// ============================================================
document.addEventListener('DOMContentLoaded', init);