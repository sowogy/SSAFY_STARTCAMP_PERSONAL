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
          <div class="profile-intro mb-[25px] text-[1.1rem] text-center text-brand-text-dark font-medium">
            🐾 안녕하세요! 포동이의 프로필 카드입니다.
          </div>
          <div class="profile-grid grid grid-cols-2 max-sm:grid-cols-1 gap-5 mt-[15px]">
            <div class="profile-card bg-brand-card-item border border-brand-border p-5 rounded-2xl shadow-[0_4px_15px_rgba(140,98,57,0.03)] dark:shadow-[0_4px_15px_rgba(0,0,0,0.2)] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col gap-2 hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(140,98,57,0.08)] dark:hover:shadow-[0_10px_25px_rgba(0,0,0,0.4)] hover:border-brand-primary-light">
              <span class="card-label text-[0.85rem] text-brand-text-light font-semibold uppercase tracking-[0.5px]">이름</span>
              <span class="card-value text-[1.25rem] font-bold text-brand-primary">포동 (Podong)</span>
            </div>
            <div class="profile-card bg-brand-card-item border border-brand-border p-5 rounded-2xl shadow-[0_4px_15px_rgba(140,98,57,0.03)] dark:shadow-[0_4px_15px_rgba(0,0,0,0.2)] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col gap-2 hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(140,98,57,0.08)] dark:hover:shadow-[0_10px_25px_rgba(0,0,0,0.4)] hover:border-brand-primary-light">
              <span class="card-label text-[0.85rem] text-brand-text-light font-semibold uppercase tracking-[0.5px]">나이</span>
              <span class="card-value text-[1.25rem] font-bold text-brand-primary">13살 (사람 나이 약 68세)</span>
            </div>
            <div class="profile-card bg-brand-card-item border border-brand-border p-5 rounded-2xl shadow-[0_4px_15px_rgba(140,98,57,0.03)] dark:shadow-[0_4px_15px_rgba(0,0,0,0.2)] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col gap-2 hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(140,98,57,0.08)] dark:hover:shadow-[0_10px_25px_rgba(0,0,0,0.4)] hover:border-brand-primary-light">
              <span class="card-label text-[0.85rem] text-brand-text-light font-semibold uppercase tracking-[0.5px]">생년월일</span>
              <span class="card-value text-[1.25rem] font-bold text-brand-primary">2013년 10월 18일 </span>
            </div>
            <div class="profile-card bg-brand-card-item border border-brand-border p-5 rounded-2xl shadow-[0_4px_15px_rgba(140,98,57,0.03)] dark:shadow-[0_4px_15px_rgba(0,0,0,0.2)] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col gap-2 hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(140,98,57,0.08)] dark:hover:shadow-[0_10px_25px_rgba(0,0,0,0.4)] hover:border-brand-primary-light">
              <span class="card-label text-[0.85rem] text-brand-text-light font-semibold uppercase tracking-[0.5px]">거주지</span>
              <span class="card-value text-[1.25rem] font-bold text-brand-primary">부산광역시 사하구 괴정4동</span>
            </div>
          </div>
        </div>
      `;
    }
    this.container.innerHTML = html;
  }
}
