// ====================================
// 회원가입 3단계 위자드 공통 모듈
// ====================================

// 회원가입 모달 HTML 삽입
function insertSignupModal() {
    const signupModalHTML = `
    <!-- 회원가입 모달 (페이지화) -->
    <div id="signupModal" class="modal">
        <div class="modal-content gov-modal signup-wizard-modal">
            <span class="modal-close" onclick="closeModal('signupModal')">&times;</span>

            <!-- 진행 상태 표시 -->
            <div class="signup-progress">
                <div class="progress-step active" data-step="1">
                    <span class="step-num">1</span>
                    <span class="step-label">기본 정보</span>
                </div>
                <div class="progress-line"></div>
                <div class="progress-step" data-step="2">
                    <span class="step-num">2</span>
                    <span class="step-label">맞춤 정보</span>
                </div>
                <div class="progress-line"></div>
                <div class="progress-step" data-step="3">
                    <span class="step-num">3</span>
                    <span class="step-label">완료</span>
                </div>
            </div>

            <!-- Step 1: 기본 정보 -->
            <div class="signup-step active" id="signupStep1">
                <h2 class="modal-title">기본 정보</h2>
                <p class="step-desc">서비스 이용을 위한 기본 정보를 입력해주세요</p>

                <form class="gov-form signup-form">
                    <!-- 프로필 사진 -->
                    <div class="form-group profile-upload-group">
                        <label>프로필 사진 <span class="optional">(선택)</span></label>
                        <div class="profile-upload">
                            <div class="profile-preview" id="profilePreview">
                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                                    <circle cx="12" cy="7" r="4"/>
                                </svg>
                            </div>
                            <div class="upload-actions">
                                <input type="file" id="profileImage" accept="image/*" hidden onchange="previewProfileImage(this)">
                                <button type="button" class="upload-btn" onclick="document.getElementById('profileImage').click()">사진 선택</button>
                                <button type="button" class="skip-btn" onclick="goToSignupStep(2)">건너뛰기</button>
                            </div>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label>이름 <span class="required">*</span></label>
                            <input type="text" id="signupName" placeholder="실명을 입력하세요" required>
                        </div>
                        <div class="form-group">
                            <label>닉네임 <span class="required">*</span></label>
                            <input type="text" id="signupNickname" placeholder="닉네임을 입력하세요" required>
                        </div>
                    </div>

                    <div class="form-group">
                        <label>이메일 <span class="required">*</span></label>
                        <input type="email" id="signupEmail" placeholder="이메일을 입력하세요" required>
                    </div>

                    <div class="form-group">
                        <label>휴대폰 번호 <span class="required">*</span></label>
                        <input type="tel" id="signupPhone" placeholder="010-0000-0000" required>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label>거주 지역 (시/도) <span class="required">*</span></label>
                            <select id="signupRegion" required onchange="updateDistricts()">
                                <option value="">선택하세요</option>
                                <option value="서울">서울특별시</option>
                                <option value="부산">부산광역시</option>
                                <option value="대구">대구광역시</option>
                                <option value="인천">인천광역시</option>
                                <option value="광주">광주광역시</option>
                                <option value="대전">대전광역시</option>
                                <option value="울산">울산광역시</option>
                                <option value="세종">세종특별자치시</option>
                                <option value="경기">경기도</option>
                                <option value="강원">강원도</option>
                                <option value="충북">충청북도</option>
                                <option value="충남">충청남도</option>
                                <option value="전북">전라북도</option>
                                <option value="전남">전라남도</option>
                                <option value="경북">경상북도</option>
                                <option value="경남">경상남도</option>
                                <option value="제주">제주특별자치도</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>구/군 <span class="required">*</span></label>
                            <select id="signupDistrict" required>
                                <option value="">시/도를 먼저 선택하세요</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label>생년월일 <span class="required">*</span></label>
                            <input type="date" id="signupBirthdate" required>
                        </div>
                        <div class="form-group">
                            <label>성별 <span class="required">*</span></label>
                            <div class="radio-group">
                                <label class="radio-label">
                                    <input type="radio" name="signupGender" value="female" checked> 여성
                                </label>
                                <label class="radio-label">
                                    <input type="radio" name="signupGender" value="male"> 남성
                                </label>
                            </div>
                        </div>
                    </div>

                    <div class="form-group">
                        <label>비밀번호 <span class="required">*</span></label>
                        <input type="password" id="signupPassword" placeholder="비밀번호 (6자 이상)" required>
                    </div>

                    <div class="form-group">
                        <label>비밀번호 확인 <span class="required">*</span></label>
                        <input type="password" id="signupPasswordConfirm" placeholder="비밀번호 확인" required>
                    </div>

                    <div class="signup-actions">
                        <button type="button" class="gov-submit-btn" onclick="validateStep1AndNext()">다음</button>
                    </div>

                    <div class="auth-divider"><span>또는</span></div>
                    <button type="button" class="google-btn" onclick="loginWithGoogle()">
                        <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google">
                        Google로 회원가입
                    </button>
                    <p class="auth-footer">이미 계정이 있으신가요? <a href="#" onclick="switchToLogin()">로그인</a></p>
                </form>
            </div>

            <!-- Step 2: 맞춤 정보 -->
            <div class="signup-step" id="signupStep2">
                <h2 class="modal-title">맞춤 정보</h2>
                <p class="step-desc">더 정확한 맞춤 정보를 위해 입력해주세요</p>

                <form class="gov-form signup-form">
                    <div class="form-group">
                        <label>현재 단계 <span class="required">*</span></label>
                        <div class="status-select-grid">
                            <label class="status-option">
                                <input type="radio" name="signupStatus" value="준비" onchange="onStatusChange(this.value)">
                                <span class="status-card">
                                    <span class="status-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                                        </svg>
                                    </span>
                                    <span class="status-name">임신 준비</span>
                                </span>
                            </label>
                            <label class="status-option">
                                <input type="radio" name="signupStatus" value="난임" onchange="onStatusChange(this.value)">
                                <span class="status-card">
                                    <span class="status-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                                        </svg>
                                    </span>
                                    <span class="status-name">난임</span>
                                </span>
                            </label>
                            <label class="status-option">
                                <input type="radio" name="signupStatus" value="임신" onchange="onStatusChange(this.value)">
                                <span class="status-card">
                                    <span class="status-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                            <circle cx="12" cy="12" r="10"/>
                                            <path d="M12 8v8M8 12h8"/>
                                        </svg>
                                    </span>
                                    <span class="status-name">임신 중</span>
                                </span>
                            </label>
                            <label class="status-option">
                                <input type="radio" name="signupStatus" value="출산" onchange="onStatusChange(this.value)">
                                <span class="status-card">
                                    <span class="status-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                            <path d="M9 12h.01M15 12h.01M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/>
                                            <path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/>
                                        </svg>
                                    </span>
                                    <span class="status-name">출산</span>
                                </span>
                            </label>
                            <label class="status-option">
                                <input type="radio" name="signupStatus" value="육아" onchange="onStatusChange(this.value)">
                                <span class="status-card">
                                    <span class="status-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                                            <circle cx="9" cy="7" r="4"/>
                                            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                                            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                                        </svg>
                                    </span>
                                    <span class="status-name">육아</span>
                                </span>
                            </label>
                        </div>
                    </div>

                    <!-- 임신 선택 시 표시 -->
                    <div class="conditional-fields" id="pregnancyFields" style="display: none;">
                        <div class="form-group">
                            <label>임신 주차</label>
                            <div class="range-input-group">
                                <input type="range" id="pregnancyWeek" min="1" max="42" value="12" oninput="updateWeekDisplay(this.value)">
                                <span class="range-value" id="weekDisplay">12주</span>
                            </div>
                        </div>
                    </div>

                    <!-- 육아 선택 시 표시 -->
                    <div class="conditional-fields" id="childcareFields" style="display: none;">
                        <div class="form-group">
                            <label>자녀 수</label>
                            <div class="number-input-group">
                                <button type="button" class="num-btn" onclick="adjustChildCount(-1)">-</button>
                                <input type="number" id="childCount" value="1" min="1" max="10" readonly>
                                <button type="button" class="num-btn" onclick="adjustChildCount(1)">+</button>
                            </div>
                        </div>
                    </div>

                    <!-- 난임 선택 시 표시 -->
                    <div class="conditional-fields" id="infertilityFields" style="display: none;">
                        <div class="form-group">
                            <label>병원 이용 여부</label>
                            <div class="radio-group horizontal">
                                <label class="radio-label">
                                    <input type="radio" name="hospitalUse" value="yes" onchange="toggleHospitalDetails(true)"> 예
                                </label>
                                <label class="radio-label">
                                    <input type="radio" name="hospitalUse" value="no" onchange="toggleHospitalDetails(false)" checked> 아니오
                                </label>
                            </div>
                        </div>

                        <div id="hospitalDetails" style="display: none;">
                            <div class="form-group">
                                <label>치료 단계</label>
                                <select id="treatmentStage">
                                    <option value="">선택하세요</option>
                                    <option value="검사">검사 단계</option>
                                    <option value="약물">약물 치료</option>
                                    <option value="인공수정">인공수정 (IUI)</option>
                                    <option value="시험관">시험관 (IVF)</option>
                                    <option value="기타">기타</option>
                                </select>
                            </div>

                            <div class="form-group">
                                <label>검사 여부</label>
                                <div class="checkbox-group">
                                    <label class="checkbox-label">
                                        <input type="checkbox" name="testDone" value="여성검사"> 여성 검사 완료
                                    </label>
                                    <label class="checkbox-label">
                                        <input type="checkbox" name="testDone" value="남성검사"> 남성 검사 완료
                                    </label>
                                </div>
                            </div>

                            <div class="form-group">
                                <label>난임 치료 횟수</label>
                                <select id="treatmentCount">
                                    <option value="0">없음</option>
                                    <option value="1">1회</option>
                                    <option value="2">2회</option>
                                    <option value="3">3회</option>
                                    <option value="4">4회</option>
                                    <option value="5+">5회 이상</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div class="form-group">
                        <label>혼인 여부 <span class="required">*</span></label>
                        <div class="radio-group horizontal">
                            <label class="radio-label">
                                <input type="radio" name="signupMarriage" value="기혼" checked> 기혼
                            </label>
                            <label class="radio-label">
                                <input type="radio" name="signupMarriage" value="미혼"> 미혼
                            </label>
                            <label class="radio-label">
                                <input type="radio" name="signupMarriage" value="예비부부"> 예비부부
                            </label>
                        </div>
                    </div>

                    <div class="signup-actions dual">
                        <button type="button" class="gov-secondary-btn" onclick="goToSignupStep(1)">이전</button>
                        <button type="button" class="gov-submit-btn" onclick="validateStep2AndNext()">다음</button>
                    </div>
                </form>
            </div>

            <!-- Step 3: 완료 -->
            <div class="signup-step" id="signupStep3">
                <div class="signup-complete">
                    <div class="complete-icon">
                        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                            <polyline points="22 4 12 14.01 9 11.01"/>
                        </svg>
                    </div>
                    <h2 class="modal-title">가입 완료!</h2>
                    <p class="complete-desc">
                        <span id="signupUserName">회원</span>님, 환영합니다!<br>
                        맞춤 지원금 정보를 확인해보세요.
                    </p>
                    <div class="complete-summary">
                        <div class="summary-item">
                            <span class="summary-label">현재 단계</span>
                            <span class="summary-value" id="summaryStatus">-</span>
                        </div>
                        <div class="summary-item">
                            <span class="summary-label">거주 지역</span>
                            <span class="summary-value" id="summaryRegion">-</span>
                        </div>
                    </div>
                    <button type="button" class="gov-submit-btn" onclick="completeSignup()">시작하기</button>
                </div>
            </div>
        </div>
    </div>
    `;

    // 기존 signupModal 제거
    const existingModal = document.getElementById('signupModal');
    if (existingModal) {
        existingModal.remove();
    }

    // body 끝에 모달 삽입
    document.body.insertAdjacentHTML('beforeend', signupModalHTML);
}

// 지역별 구/군 데이터
window.districtData = {
    '서울': ['강남구', '강동구', '강북구', '강서구', '관악구', '광진구', '구로구', '금천구', '노원구', '도봉구', '동대문구', '동작구', '마포구', '서대문구', '서초구', '성동구', '성북구', '송파구', '양천구', '영등포구', '용산구', '은평구', '종로구', '중구', '중랑구'],
    '부산': ['강서구', '금정구', '남구', '동구', '동래구', '부산진구', '북구', '사상구', '사하구', '서구', '수영구', '연제구', '영도구', '중구', '해운대구', '기장군'],
    '대구': ['남구', '달서구', '동구', '북구', '서구', '수성구', '중구', '달성군'],
    '인천': ['계양구', '남동구', '동구', '미추홀구', '부평구', '서구', '연수구', '중구', '강화군', '옹진군'],
    '광주': ['광산구', '남구', '동구', '북구', '서구'],
    '대전': ['대덕구', '동구', '서구', '유성구', '중구'],
    '울산': ['남구', '동구', '북구', '중구', '울주군'],
    '세종': ['세종시'],
    '경기': ['수원시', '성남시', '고양시', '용인시', '부천시', '안산시', '안양시', '남양주시', '화성시', '평택시', '의정부시', '시흥시', '파주시', '광명시', '김포시', '군포시', '광주시', '이천시', '양주시', '오산시', '구리시', '안성시', '포천시', '의왕시', '하남시', '여주시', '양평군', '동두천시', '과천시', '가평군', '연천군'],
    '강원': ['춘천시', '원주시', '강릉시', '동해시', '태백시', '속초시', '삼척시', '홍천군', '횡성군', '영월군', '평창군', '정선군', '철원군', '화천군', '양구군', '인제군', '고성군', '양양군'],
    '충북': ['청주시', '충주시', '제천시', '보은군', '옥천군', '영동군', '증평군', '진천군', '괴산군', '음성군', '단양군'],
    '충남': ['천안시', '공주시', '보령시', '아산시', '서산시', '논산시', '계룡시', '당진시', '금산군', '부여군', '서천군', '청양군', '홍성군', '예산군', '태안군'],
    '전북': ['전주시', '군산시', '익산시', '정읍시', '남원시', '김제시', '완주군', '진안군', '무주군', '장수군', '임실군', '순창군', '고창군', '부안군'],
    '전남': ['목포시', '여수시', '순천시', '나주시', '광양시', '담양군', '곡성군', '구례군', '고흥군', '보성군', '화순군', '장흥군', '강진군', '해남군', '영암군', '무안군', '함평군', '영광군', '장성군', '완도군', '진도군', '신안군'],
    '경북': ['포항시', '경주시', '김천시', '안동시', '구미시', '영주시', '영천시', '상주시', '문경시', '경산시', '군위군', '의성군', '청송군', '영양군', '영덕군', '청도군', '고령군', '성주군', '칠곡군', '예천군', '봉화군', '울진군', '울릉군'],
    '경남': ['창원시', '진주시', '통영시', '사천시', '김해시', '밀양시', '거제시', '양산시', '의령군', '함안군', '창녕군', '고성군', '남해군', '하동군', '산청군', '함양군', '거창군', '합천군'],
    '제주': ['제주시', '서귀포시']
};

// 구/군 업데이트
window.updateDistricts = function() {
    const region = document.getElementById('signupRegion').value;
    const districtSelect = document.getElementById('signupDistrict');

    districtSelect.innerHTML = '<option value="">선택하세요</option>';

    if (region && window.districtData[region]) {
        window.districtData[region].forEach(district => {
            const option = document.createElement('option');
            option.value = district;
            option.textContent = district;
            districtSelect.appendChild(option);
        });
    }
};

// 프로필 이미지 미리보기
window.previewProfileImage = function(input) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById('profilePreview');
            preview.innerHTML = `<img src="${e.target.result}" alt="프로필">`;
        };
        reader.readAsDataURL(input.files[0]);
    }
};

// 스텝 이동
window.goToSignupStep = function(step) {
    // 모든 스텝 비활성화
    document.querySelectorAll('.signup-step').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.progress-step').forEach(s => {
        s.classList.remove('active');
        s.classList.remove('completed');
    });

    // 현재 스텝 활성화
    document.getElementById(`signupStep${step}`).classList.add('active');

    // 진행 상태 업데이트
    for (let i = 1; i <= 3; i++) {
        const progressStep = document.querySelector(`.progress-step[data-step="${i}"]`);
        if (i < step) {
            progressStep.classList.add('completed');
        } else if (i === step) {
            progressStep.classList.add('active');
        }
    }

    // 모달 상단으로 스크롤
    const modal = document.querySelector('.signup-wizard-modal');
    if (modal) modal.scrollTop = 0;
};

// Step 1 검증 후 다음으로
window.validateStep1AndNext = function() {
    const name = document.getElementById('signupName').value.trim();
    const nickname = document.getElementById('signupNickname').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const phone = document.getElementById('signupPhone').value.trim();
    const region = document.getElementById('signupRegion').value;
    const district = document.getElementById('signupDistrict').value;
    const birthdate = document.getElementById('signupBirthdate').value;
    const password = document.getElementById('signupPassword').value;
    const passwordConfirm = document.getElementById('signupPasswordConfirm').value;

    if (!name) { alert('이름을 입력해주세요.'); return; }
    if (!nickname) { alert('닉네임을 입력해주세요.'); return; }
    if (!email) { alert('이메일을 입력해주세요.'); return; }
    if (!phone) { alert('휴대폰 번호를 입력해주세요.'); return; }
    if (!region) { alert('거주 지역을 선택해주세요.'); return; }
    if (!district) { alert('구/군을 선택해주세요.'); return; }
    if (!birthdate) { alert('생년월일을 입력해주세요.'); return; }
    if (!password || password.length < 6) { alert('비밀번호는 6자 이상 입력해주세요.'); return; }
    if (password !== passwordConfirm) { alert('비밀번호가 일치하지 않습니다.'); return; }

    // 중복 이메일/전화번호 체크
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const emailExists = users.some(u => u.email === email && !u.isWithdrawn);
    if (emailExists) {
        alert('이미 가입된 이메일입니다.\n다른 이메일을 사용해주세요.');
        return;
    }
    const phoneExists = users.some(u => u.phone === phone && !u.isWithdrawn);
    if (phoneExists) {
        alert('이미 가입된 전화번호입니다.\n다른 전화번호를 사용해주세요.');
        return;
    }

    goToSignupStep(2);
};

// Step 2 검증 후 다음으로
window.validateStep2AndNext = function() {
    const status = document.querySelector('input[name="signupStatus"]:checked');
    if (!status) { alert('현재 단계를 선택해주세요.'); return; }

    // 완료 화면에 정보 표시
    const name = document.getElementById('signupName').value.trim();
    const region = document.getElementById('signupRegion').value;
    const district = document.getElementById('signupDistrict').value;

    document.getElementById('signupUserName').textContent = name;
    document.getElementById('summaryStatus').textContent = status.value;
    document.getElementById('summaryRegion').textContent = `${region} ${district}`;

    goToSignupStep(3);
};

// 상태 변경 시 조건부 필드 표시
window.onStatusChange = function(value) {
    document.getElementById('pregnancyFields').style.display = 'none';
    document.getElementById('childcareFields').style.display = 'none';
    document.getElementById('infertilityFields').style.display = 'none';

    if (value === '임신') {
        document.getElementById('pregnancyFields').style.display = 'block';
    } else if (value === '육아') {
        document.getElementById('childcareFields').style.display = 'block';
    } else if (value === '난임') {
        document.getElementById('infertilityFields').style.display = 'block';
    }
};

// 임신 주차 표시 업데이트
window.updateWeekDisplay = function(value) {
    document.getElementById('weekDisplay').textContent = `${value}주`;
};

// 자녀 수 조절
window.adjustChildCount = function(delta) {
    const input = document.getElementById('childCount');
    let value = parseInt(input.value) + delta;
    if (value < 1) value = 1;
    if (value > 10) value = 10;
    input.value = value;
};

// 병원 상세 정보 토글
window.toggleHospitalDetails = function(show) {
    document.getElementById('hospitalDetails').style.display = show ? 'block' : 'none';
};

// 회원가입 완료
window.completeSignup = function() {
    const name = document.getElementById('signupName').value.trim();
    const nickname = document.getElementById('signupNickname').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const phone = document.getElementById('signupPhone').value.trim();
    const region = document.getElementById('signupRegion').value;
    const district = document.getElementById('signupDistrict').value;
    const birthdate = document.getElementById('signupBirthdate').value;
    const password = document.getElementById('signupPassword').value;
    const gender = document.querySelector('input[name="signupGender"]:checked').value;
    const status = document.querySelector('input[name="signupStatus"]:checked').value;
    const marriage = document.querySelector('input[name="signupMarriage"]:checked').value;

    // 추가 정보
    let additionalInfo = {};
    if (status === '임신') {
        additionalInfo.pregnancyWeek = document.getElementById('pregnancyWeek').value;
    } else if (status === '육아') {
        additionalInfo.childCount = document.getElementById('childCount').value;
    } else if (status === '난임') {
        const hospitalUse = document.querySelector('input[name="hospitalUse"]:checked').value;
        additionalInfo.hospitalUse = hospitalUse;
        if (hospitalUse === 'yes') {
            additionalInfo.treatmentStage = document.getElementById('treatmentStage').value;
            additionalInfo.treatmentCount = document.getElementById('treatmentCount').value;
            const testsDone = Array.from(document.querySelectorAll('input[name="testDone"]:checked')).map(cb => cb.value);
            additionalInfo.testsDone = testsDone;
        }
    }

    // 사용자 데이터 저장 (비밀번호 포함)
    const userData = {
        name,
        nickname,
        email,
        phone,
        region,
        district,
        birthdate,
        password,
        gender,
        status,
        marriage,
        ...additionalInfo,
        registeredAt: new Date().toISOString()
    };

    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userStatus', JSON.stringify({ status, region, district }));

    // 관리자 페이지용 회원 목록에 추가
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    // 중복 이메일 체크 후 추가
    const existingIndex = users.findIndex(u => u.email === email);
    if (existingIndex === -1) {
        users.push(userData);
    } else {
        users[existingIndex] = userData; // 기존 사용자 정보 업데이트
    }
    localStorage.setItem('users', JSON.stringify(users));

    closeModal('signupModal');
    alert('회원가입이 완료되었습니다!');

    // 페이지 새로고침
    window.location.reload();
};

// 모달 전환 함수
window.switchToSignup = function() {
    closeModal('loginModal');
    openModal('signupModal');
};

window.switchToLogin = function() {
    closeModal('signupModal');
    openModal('loginModal');
};

// 초기화 - DOMContentLoaded 이벤트에서 실행
document.addEventListener('DOMContentLoaded', function() {
    // 모달 삽입
    insertSignupModal();

    // openModal 래핑하여 signupModal 열 때 스텝 1로 초기화
    const originalOpenModal = window.openModal;
    if (originalOpenModal) {
        window.openModal = function(modalId) {
            originalOpenModal(modalId);
            if (modalId === 'signupModal') {
                goToSignupStep(1);
            }
        };
    }
});
