export default class Preferences {
  constructor(container) {
    this.container = container;
  }

  async render() {
    let html = '';
    try {
      const response = await fetch('./HTML/components/Preferences.html');
      if (response.ok) {
        html = await response.text();
      } else {
        throw new Error('Fetch failed');
      }
    } catch (error) {
      // Fallback for direct file system access (file://) without local server
      html = `
        <div class="fade-in-component flex flex-col gap-[30px]">
          <div class="pref-section bg-brand-card-item border border-brand-border rounded-[18px] p-6 shadow-[0_4px_15px_rgba(140,98,57,0.03)] dark:shadow-[0_4px_15px_rgba(0,0,0,0.2)]">
            <h3 class="pref-title text-[1.25rem] font-bold mb-[15px] flex items-center gap-2 text-[#2a9d8f]">
              <span class="pref-icon text-[1.2rem]">❤️</span> 포동이가 좋아하는 것
            </h3>
            <ul class="pref-list list-none flex flex-col gap-3">
              <li class="pref-item flex items-center gap-3 py-3 px-4 rounded-xl font-medium transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] bg-[#2a9d8f]/[0.06] border border-[#2a9d8f]/[0.15] hover:bg-[#2a9d8f]/[0.12] hover:translate-x-[5px]">
                <span class="pref-icon text-[1.2rem]">🌳</span>
                <span>하루에 3번 잔디밭에서 냄새 맡으며 산책하기</span>
              </li>
              <li class="pref-item flex items-center gap-3 py-3 px-4 rounded-xl font-medium transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] bg-[#2a9d8f]/[0.06] border border-[#2a9d8f]/[0.15] hover:bg-[#2a9d8f]/[0.12] hover:translate-x-[5px]">
                <span class="pref-icon text-[1.2rem]">🍗</span>
                <span>삶은 닭가슴살과 고구마 말랭이 간식 먹기</span>
              </li>
              <li class="pref-item flex items-center gap-3 py-3 px-4 rounded-xl font-medium transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] bg-[#2a9d8f]/[0.06] border border-[#2a9d8f]/[0.15] hover:bg-[#2a9d8f]/[0.12] hover:translate-x-[5px]">
                <span class="pref-icon text-[1.2rem]">🧸</span>
                <span>소리 나는 삑삑이 인형 던져서 물어오기 놀이</span>
              </li>
            </ul>
          </div>

          <div class="pref-section bg-brand-card-item border border-brand-border rounded-[18px] p-6 shadow-[0_4px_15px_rgba(140,98,57,0.03)] dark:shadow-[0_4px_15px_rgba(0,0,0,0.2)]">
            <h3 class="pref-title text-[1.25rem] font-bold mb-[15px] flex items-center gap-2 text-[#e76f51]">
              <span class="pref-icon text-[1.2rem]">💔</span> 포동이가 싫어하는 것
            </h3>
            <ul class="pref-list list-none flex flex-col gap-3">
              <li class="pref-item flex items-center gap-3 py-3 px-4 rounded-xl font-medium transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] bg-[#e76f51]/[0.06] border border-[#e76f51]/[0.15] hover:bg-[#e76f51]/[0.12] hover:translate-x-[5px]">
                <span class="pref-icon text-[1.2rem]">🛁</span>
                <span>목욕하고 나면 드라이기 바람으로 털 말리기</span>
              </li>
              <li class="pref-item flex items-center gap-3 py-3 px-4 rounded-xl font-medium transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] bg-[#e76f51]/[0.06] border border-[#e76f51]/[0.15] hover:bg-[#e76f51]/[0.12] hover:translate-x-[5px]">
                <span class="pref-icon text-[1.2rem]">⚡</span>
                <span>우르릉 쾅쾅 비 오는 날 무서운 천둥 번개 소리</span>
              </li>
              <li class="pref-item flex items-center gap-3 py-3 px-4 rounded-xl font-medium transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] bg-[#e76f51]/[0.06] border border-[#e76f51]/[0.15] hover:bg-[#e76f51]/[0.12] hover:translate-x-[5px]">
                <span class="pref-icon text-[1.2rem]">🏥</span>
                <span>귀 청소하고 주사 맞는 차가운 동물병원 냄새</span>
              </li>
            </ul>
          </div>
        </div>
      `;
    }
    this.container.innerHTML = html;
  }
}
