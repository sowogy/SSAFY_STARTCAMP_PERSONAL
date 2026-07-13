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
        <div class="fade-in-component pref-container">
          <div class="pref-section likes">
            <h3 class="pref-title likes">
              <span class="pref-icon">❤️</span> 포동이가 좋아하는 것
            </h3>
            <ul class="pref-list">
              <li class="pref-item">
                <span class="pref-icon">🌳</span>
                <span>하루에 3번 잔디밭에서 냄새 맡으며 산책하기</span>
              </li>
              <li class="pref-item">
                <span class="pref-icon">🍗</span>
                <span>삶은 닭가슴살과 고구마 말랭이 간식 먹기</span>
              </li>
              <li class="pref-item">
                <span class="pref-icon">🧸</span>
                <span>소리 나는 삑삑이 인형 던져서 물어오기 놀이</span>
              </li>
            </ul>
          </div>

          <div class="pref-section dislikes">
            <h3 class="pref-title dislikes">
              <span class="pref-icon">💔</span> 포동이가 싫어하는 것
            </h3>
            <ul class="pref-list">
              <li class="pref-item">
                <span class="pref-icon">🛁</span>
                <span>목욕하고 나면 드라이기 바람으로 털 말리기</span>
              </li>
              <li class="pref-item">
                <span class="pref-icon">⚡</span>
                <span>우르릉 쾅쾅 비 오는 날 무서운 천둥 번개 소리</span>
              </li>
              <li class="pref-item">
                <span class="pref-icon">🏥</span>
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
