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
        <div class="fade-in-component guestbook-container">
          <form id="guestbook-form" class="guestbook-form">
            <div class="form-group">
              <label for="nickname">작성자 닉네임</label>
              <input type="text" id="nickname" class="form-input" placeholder="닉네임을 입력해주세요" required maxlength="12">
            </div>
            <div class="form-group">
              <label for="message">포동이에게 한마디</label>
              <textarea id="message" class="form-input" placeholder="메시지를 남겨주세요!" required maxlength="150"></textarea>
            </div>
            <button type="submit" class="submit-btn">
              <span>🐾 남기기</span>
            </button>
          </form>

          <div class="comments-section">
            <h4 class="comments-title">포동이에게 온 메시지들</h4>
            <div id="comments-list" class="comments-list">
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
        <div class="comment-card" data-id="${comment.id}">
          <div class="comment-header">
            <span class="comment-author">🏷️ ${this.escapeHtml(comment.nickname)}</span>
            <span class="comment-date">${formattedDate}</span>
          </div>
          <div class="comment-text">${this.escapeHtml(comment.message)}</div>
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
