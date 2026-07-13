export default class Profile {
  constructor(container) {
    this.container = container;
  }

  async render() {
    let html = '';
    try {
      const response = await fetch('./HTML/components/Profile.html');
      if (response.ok) {
        html = await response.text();
      } else {
        throw new Error('Fetch failed');
      }
    } catch (error) {
      // Fallback for direct file system access (file://) without local server
      html = `
        <div class="fade-in-component">
          <div class="profile-intro">
            🐾 안녕하세요! 포동이의 프로필 카드입니다.
          </div>
          <div class="profile-grid">
            <div class="profile-card">
              <span class="card-label">이름</span>
              <span class="card-value">포동 (Podong)</span>
            </div>
            <div class="profile-card">
              <span class="card-label">나이</span>
              <span class="card-value">3살 (사람 나이 약 28세)</span>
            </div>
            <div class="profile-card">
              <span class="card-label">생년월일</span>
              <span class="card-value">2023년 5월 5일 (어린이날생)</span>
            </div>
            <div class="profile-card">
              <span class="card-label">거주지</span>
              <span class="card-value">서울특별시 강남구 삼성동</span>
            </div>
          </div>
        </div>
      `;
    }
    this.container.innerHTML = html;
  }
}
