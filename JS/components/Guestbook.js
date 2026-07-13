export default class Guestbook {
  constructor(container) {
    this.container = container;
    this.storageKey = 'mydog_guestbook_comments';
  }

  async render() {
    let html = '';
    try {
      const response = await fetch('./HTML/components/Guestbook.html');
      if (response.ok) {
        html = await response.text();
      } else {
        throw new Error('Fetch failed');
      }
    } catch (error) {
      // Fallback for direct file system access (file://) without local server
      html = `
        <div class="fade-in-component flex flex-col gap-[30px]">
          <form id="guestbook-form" class="guestbook-form bg-brand-card-item border border-brand-border rounded-[18px] p-6 shadow-[0_4px_15px_rgba(140,98,57,0.03)] dark:shadow-[0_4px_15px_rgba(0,0,0,0.2)] flex flex-col gap-[15px]">
            <div class="form-group flex flex-col gap-1.5">
              <label for="nickname" class="text-[0.85rem] font-semibold text-brand-text-light">작성자 닉네임</label>
              <input type="text" id="nickname" class="form-input font-sans w-full py-3 px-4 rounded-xl border border-brand-border bg-brand-input text-brand-text-dark text-[0.95rem] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none focus:border-brand-primary-light focus:bg-brand-card-item focus:ring-3 focus:ring-brand-primary-light/15" placeholder="닉네임을 입력해주세요" required maxlength="12">
            </div>
            <div class="form-group flex flex-col gap-1.5">
              <label for="message" class="text-[0.85rem] font-semibold text-brand-text-light">포동이에게 한마디</label>
              <textarea id="message" class="form-input font-sans w-full py-3 px-4 rounded-xl border border-brand-border bg-brand-input text-brand-text-dark text-[0.95rem] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none focus:border-brand-primary-light focus:bg-brand-card-item focus:ring-3 focus:ring-brand-primary-light/15 resize-y min-h-[80px]" placeholder="메시지를 남겨주세요!" required maxlength="150"></textarea>
            </div>
            <button type="submit" class="submit-btn font-sans font-semibold bg-brand-primary text-white dark:text-[#1a1512] border-none py-3 px-6 rounded-xl cursor-pointer text-base transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center justify-center gap-2 self-end hover:bg-[#724e2c] dark:hover:bg-[#f0cba5] hover:-translate-y-0.5 hover:shadow-[0_5px_15px_rgba(140,98,57,0.2)] dark:hover:shadow-[0_5px_15px_rgba(0,0,0,0.5)] active:translate-y-0">
              <span>🐾 남기기</span>
            </button>
          </form>

          <div class="comments-section flex flex-col gap-[15px]">
            <h4 class="comments-title text-[1.1rem] font-bold text-brand-text-dark border-b-2 border-brand-border pb-2">포동이에게 온 메시지들</h4>
            <div id="comments-list" class="comments-list flex flex-col gap-[15px] max-h-[350px] overflow-y-auto pr-1.25 scrollbar-thin">
              <!-- JavaScript will load comments dynamically here -->
            </div>
          </div>
        </div>
      `;
    }
    this.container.innerHTML = html;
    this.initEvents();
    this.loadComments();
  }

  initEvents() {
    const form = this.container.querySelector('#guestbook-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.addComment();
      });
    }
  }

  getComments() {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  saveComments(comments) {
    localStorage.setItem(this.storageKey, JSON.stringify(comments));
  }

  loadComments() {
    const commentsList = this.container.querySelector('#comments-list');
    if (!commentsList) return;

    const comments = this.getComments();
    if (comments.length === 0) {
      commentsList.innerHTML = `<div class="no-comments">아직 작성된 메시지가 없습니다. 첫 한마디를 남겨보세요! 🐶</div>`;
      return;
    }

    // Sort by latest first
    const sortedComments = [...comments].reverse();

    commentsList.innerHTML = sortedComments.map(comment => {
      const formattedDate = new Date(comment.timestamp).toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });
      return `
        <div class="comment-card bg-brand-card-item border border-brand-border rounded-2xl p-4 flex flex-col gap-1.5 animate-[slideInComment_0.4s_ease_forwards]" data-id="${comment.id}">
          <div class="flex justify-between items-center">
            <span class="font-bold text-brand-primary text-[0.95rem] flex items-center gap-1.25">🏷️ ${this.escapeHtml(comment.nickname)}</span>
            <span class="text-[0.75rem] text-brand-text-light">${formattedDate}</span>
          </div>
          <div class="text-[0.9rem] text-brand-text-dark break-all whitespace-pre-line">${this.escapeHtml(comment.message)}</div>
        </div>
      `;
    }).join('');
  }

  addComment() {
    const nicknameInput = this.container.querySelector('#nickname');
    const messageInput = this.container.querySelector('#message');

    if (!nicknameInput || !messageInput) return;

    const nickname = nicknameInput.value.trim();
    const message = messageInput.value.trim();

    if (!nickname || !message) return;

    const comments = this.getComments();
    const newComment = {
      id: Date.now().toString(),
      nickname,
      message,
      timestamp: new Date().toISOString()
    };

    comments.push(newComment);
    this.saveComments(comments);

    // Reset form
    nicknameInput.value = '';
    messageInput.value = '';

    // Reload comments with smooth animation
    this.loadComments();
  }

  escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
}
