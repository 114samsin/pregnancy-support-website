//--------------------------------------------------------
// 병원 데이터 로드
//--------------------------------------------------------
let allHospitals = [];
let filteredHospitals = [];

// 페이지네이션 상태
let currentPage = 1;
const itemsPerPage = 20; // 페이지당 20개 병원 표시

document.addEventListener("DOMContentLoaded", () => {
    loadHospitalData();
    renderHospitals(allHospitals);

    document.getElementById("regionFilter")?.addEventListener("change", filterHospitals);
    document.getElementById("typeFilter")?.addEventListener("change", filterHospitals);
    document.getElementById("categoryFilter")?.addEventListener("change", filterHospitals);
});

//--------------------------------------------------------
// 병원 데이터 로드
//--------------------------------------------------------
function loadHospitalData() {
    try {
        if (typeof hospitals !== "undefined" && Array.isArray(hospitals)) {
            allHospitals = hospitals;
            filteredHospitals = hospitals;
            console.log(`📌 병원 데이터 로드: ${hospitals.length}개`);
            console.log(`📸 사진 있는 병원: ${hospitals.filter(h => h.photo).length}개`);
        } else {
            console.error("❌ hospital-data.js 또는 hospital-data-with-photos.js 로드 실패");
            console.error("💡 HTML 파일에서 <script src='hospital-data-with-photos.js'></script>를 확인하세요");
            allHospitals = [];
            filteredHospitals = [];
        }
    } catch (err) {
        console.error("❌ 병원 데이터 오류:", err);
    }
}

//--------------------------------------------------------
// 컴팩트 병원 카드 생성 (선택 중심)
//--------------------------------------------------------
function createHospitalCard(h) {
    const name = h.name || "병원명 없음";
    const phone = h.phone || "";
    const address = h.address || h.road || "주소 없음";
    const type = h.type || h.keyword || "병원";
    const lat = h.lat || "";
    const lng = h.lng || "";

    // 지역 자동 추출
    let region = "";
    if (address) {
        const p = address.split(" ");
        if (p.length >= 2) region = `${p[0]} ${p[1]}`;
    }

    // 특징 (간단히)
    const feature = h.feature || "전문 진료";

    return `
        <div class="compact-hospital-card" onclick="openHospitalDetail('${name}', '${phone}', ${lat}, ${lng})">
            <div class="compact-hospital-header">
                <h3 class="compact-hospital-name">${name}</h3>
                <span class="compact-hospital-specialty">${type}</span>
            </div>
            <p class="compact-hospital-feature">${feature}</p>
            <div class="compact-hospital-footer">
                <span>📍 ${region}</span>
                <span style="color: var(--primary); font-weight: 600;">상세보기 →</span>
            </div>
        </div>
    `;
}

// 병원 상세 열기
function openHospitalDetail(name, phone, lat, lng) {
    // 상세 페이지로 이동
    window.location.href = `hospital-detail.html?name=${encodeURIComponent(name)}`;
}

//--------------------------------------------------------
// 지도 열기
//--------------------------------------------------------
function openMap(lat, lng, name) {
    if (!lat || !lng) return alert("위치 정보 없음");

    const url = `https://map.kakao.com/link/map/${encodeURIComponent(name)},${lat},${lng}`;
    window.open(url, "_blank");
}

//--------------------------------------------------------
// 전화 걸기
//--------------------------------------------------------
function callHospital(phone) {
    if (!phone) return;
    window.location.href = `tel:${phone}`;
}

//--------------------------------------------------------
// 병원 렌더링 (페이지네이션 적용)
//--------------------------------------------------------
function renderHospitals(list) {
    const grid = document.getElementById("hospitalGrid");
    const empty = document.getElementById("noHospitals");
    const count = document.getElementById("hospitalCount");

    grid.innerHTML = "";

    if (!list || list.length === 0) {
        empty.style.display = "flex";
        count.textContent = "총 0개의 병원";
        hidePagination();
        return;
    }

    empty.style.display = "none";

    // 페이지네이션 계산
    const totalPages = Math.ceil(list.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentItems = list.slice(startIndex, endIndex);

    // 현재 페이지 아이템만 렌더링
    currentItems.forEach(h => {
        grid.insertAdjacentHTML("beforeend", createHospitalCard(h));
    });

    count.textContent = `총 ${list.length}개의 병원 (${currentPage} / ${totalPages} 페이지)`;

    // 페이지네이션 UI 업데이트
    renderPagination(list.length, totalPages);
}

//--------------------------------------------------------
// 필터 적용 (최종 정상 작동 버전)
//--------------------------------------------------------
function filterHospitals() {
    const region = document.getElementById("regionFilter")?.value || "";
    const type = document.getElementById("typeFilter")?.value || "";
    const category = document.getElementById("categoryFilter")?.value || "";

    filteredHospitals = allHospitals.filter(h => {
        // 지역 필터: address와 road 필드에서만 검색 (region 필드는 신뢰할 수 없음)
        if (region) {
            const hospitalAddress = (h.address || "") + " " + (h.road || "");
            // 정확한 지역명 매칭을 위해 앞부분 검사
            const addressStart = hospitalAddress.trim();
            const matchRegion = addressStart.startsWith(region) || addressStart.includes(" " + region);
            if (!matchRegion) return false;
        }

        // 병원 종류 필터: type 또는 keyword 필드에서 매칭
        if (type) {
            const hospitalType = h.type || h.keyword || "";
            // 심야약국 필터는 24시약국도 포함
            if (type === "심야약국") {
                if (!hospitalType.includes("심야약국") && !hospitalType.includes("24시약국") && !hospitalType.includes("약국")) {
                    return false;
                }
            } else {
                if (hospitalType !== type && !hospitalType.includes(type)) return false;
            }
        }

        // 현재상태(카테고리) 필터
        if (category) {
            const hospitalCategory = h.category || "";
            const hospitalKeyword = h.keyword || "";
            const hospitalType = h.type || "";

            // 카테고리별 매칭 로직
            let matchCategory = false;
            switch(category) {
                case "난임":
                    matchCategory = hospitalKeyword.includes("난임") ||
                                   hospitalType.includes("난임") ||
                                   hospitalCategory.includes("난임");
                    break;
                case "임신":
                case "출산":
                    matchCategory = hospitalKeyword.includes("산부인과") ||
                                   hospitalType.includes("산부인과") ||
                                   hospitalKeyword.includes("여성") ||
                                   hospitalType.includes("여성");
                    break;
                case "응급":
                    matchCategory = hospitalKeyword.includes("심야약국") ||
                                   hospitalType.includes("심야약국") ||
                                   hospitalKeyword.includes("약국");
                    break;
                default:
                    matchCategory = hospitalCategory.includes(category);
            }
            if (!matchCategory) return false;
        }

        return true;
    });

    // 필터 적용 시 첫 페이지로 이동
    currentPage = 1;
    renderHospitals(filteredHospitals);
}

//--------------------------------------------------------
// 필터 초기화
//--------------------------------------------------------
function resetFilters() {
    document.getElementById("regionFilter").value = "";
    document.getElementById("typeFilter").value = "";
    document.getElementById("categoryFilter").value = "";

    filteredHospitals = [...allHospitals];
    currentPage = 1;
    renderHospitals(filteredHospitals);
}

//--------------------------------------------------------
// 페이지네이션 UI 렌더링
//--------------------------------------------------------
function renderPagination(totalItems, totalPages) {
    const paginationContainer = document.getElementById("paginationContainer");
    if (!paginationContainer) return;

    paginationContainer.style.display = "flex";

    if (totalPages <= 1) {
        paginationContainer.style.display = "none";
        return;
    }

    let paginationHTML = '';

    // 이전 버튼
    paginationHTML += `
        <button class="pagination-btn ${currentPage === 1 ? 'disabled' : ''}"
                onclick="changePage(${currentPage - 1})"
                ${currentPage === 1 ? 'disabled' : ''}>
            이전
        </button>
    `;

    // 페이지 번호 버튼 (최대 5개 표시)
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    // 시작 페이지 조정
    if (endPage - startPage < maxVisiblePages - 1) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    // 첫 페이지
    if (startPage > 1) {
        paginationHTML += `
            <button class="pagination-btn" onclick="changePage(1)">1</button>
        `;
        if (startPage > 2) {
            paginationHTML += `<span class="pagination-info">...</span>`;
        }
    }

    // 페이지 번호들
    for (let i = startPage; i <= endPage; i++) {
        paginationHTML += `
            <button class="pagination-btn ${i === currentPage ? 'active' : ''}"
                    onclick="changePage(${i})">
                ${i}
            </button>
        `;
    }

    // 마지막 페이지
    if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
            paginationHTML += `<span class="pagination-info">...</span>`;
        }
        paginationHTML += `
            <button class="pagination-btn" onclick="changePage(${totalPages})">${totalPages}</button>
        `;
    }

    // 다음 버튼
    paginationHTML += `
        <button class="pagination-btn ${currentPage === totalPages ? 'disabled' : ''}"
                onclick="changePage(${currentPage + 1})"
                ${currentPage === totalPages ? 'disabled' : ''}>
            다음
        </button>
    `;

    paginationContainer.innerHTML = paginationHTML;
}

//--------------------------------------------------------
// 페이지 변경
//--------------------------------------------------------
function changePage(page) {
    const totalPages = Math.ceil(filteredHospitals.length / itemsPerPage);

    if (page < 1 || page > totalPages) return;

    currentPage = page;
    renderHospitals(filteredHospitals);

    // 페이지 변경 시 상단으로 스크롤
    window.scrollTo({ top: 300, behavior: 'smooth' });
}

//--------------------------------------------------------
// 페이지네이션 숨기기
//--------------------------------------------------------
function hidePagination() {
    const paginationContainer = document.getElementById("paginationContainer");
    if (paginationContainer) {
        paginationContainer.style.display = "none";
    }
}
