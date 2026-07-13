export default class Donation {
  constructor(container) {
    this.container = container;
    this.storageKey = 'mydog_donations';
  }

  async render() {
    let html = '';
    try {
      const response = await fetch('./HTML/components/Donation.html');
      if (response.ok) {
        html = await response.text();
      } else {
        throw new Error('Fetch failed');
      }
    } catch (error) {
      // Fallback for direct file system access (file://) without local server
      html = `
        <div class="fade-in-component donation-container">
          <!-- Donation Summary Card -->
          <div class="donation-summary-card">
            <span class="donation-summary-title">🐾 포동이에게 모인 총 기부금</span>
            <span id="total-donation-amount" class="donation-summary-amount">0원</span>
          </div>

          <form id="donation-form" class="donation-form">
            <h3 style="font-size: 1.2rem; font-weight: 700; color: var(--primary-color); margin-bottom: 5px;">포동이에게 기부하기 💖</h3>
            <p style="font-size: 0.85rem; color: var(--text-light); margin-bottom: 15px;">포동이의 맛있는 간식과 예쁜 장난감을 위해 따뜻한 마음을 나누어주세요.</p>
            
            <div class="form-row">
              <div class="form-group">
                <label for="nickname">기부자 닉네임</label>
                <input type="text" id="nickname" class="form-input" placeholder="이름을 입력해주세요" required maxlength="12">
              </div>
              <div class="form-group">
                <label for="amount">기부 금액 (원)</label>
                <input type="number" id="amount" class="form-input" placeholder="금액을 입력해주세요 (₩)" required min="100" max="10000000" step="100">
              </div>
            </div>
            
            <div class="form-group">
              <label for="message">포동이에게 응원의 한마디</label>
              <textarea id="message" class="form-input" placeholder="따뜻한 메시지를 남겨주세요!" required maxlength="150"></textarea>
            </div>
            
            <button type="submit" class="submit-btn">
              <span>💸 송금하기</span>
            </button>
            <p class="notice-text">*실제 송금을 원하시는 분들은 국민553702-01-568829로 부탁드립니다</p>
          </form>

          <div class="donations-section">
            <h4 class="donations-title">포동이에게 온 기부금</h4>
            <div id="donations-list" class="donations-list">
              <!-- JavaScript will load donations dynamically here -->
            </div>
          </div>
          
          <!-- Custom Modal for Transfer Confirmation -->
          <div id="donation-modal" class="modal-overlay">
            <div class="modal-content">
              <span class="modal-close" id="modal-close-btn">&times;</span>
              <div class="modal-icon">🎉</div>
              <h4 class="modal-title">송금 완료</h4>
              <p id="modal-message-main" class="modal-message-main"></p>
              <p class="modal-message-sub">*해당 기부금은 반려동물 용품 외 다른 용도로 사용될 수 있습니다.</p>
              <button id="modal-confirm-btn" class="modal-confirm-btn">확인</button>
            </div>
          </div>
        </div>
      `;
    }
    this.container.innerHTML = html;
    this.initEvents();
    this.loadDonations();
  }

  initEvents() {
    const form = this.container.querySelector('#donation-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.addDonation();
      });
    }
    
    // Modal close events
    const modal = this.container.querySelector('#donation-modal');
    const closeBtn = this.container.querySelector('#modal-close-btn');
    const confirmBtn = this.container.querySelector('#modal-confirm-btn');

    const closeModal = () => {
      if (modal) {
        modal.classList.remove('show');
      }
    };

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (confirmBtn) confirmBtn.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          closeModal();
        }
      });
    }
  }

  getDonations() {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  saveDonations(donations) {
    localStorage.setItem(this.storageKey, JSON.stringify(donations));
  }

  loadDonations() {
    const donationsList = this.container.querySelector('#donations-list');
    const totalAmountSpan = this.container.querySelector('#total-donation-amount');
    if (!donationsList) return;

    const donations = this.getDonations();
    
    // Calculate total amount
    const totalAmount = donations.reduce((sum, item) => sum + Number(item.amount), 0);
    if (totalAmountSpan) {
      totalAmountSpan.textContent = `${totalAmount.toLocaleString('ko-KR')}원`;
    }

    if (donations.length === 0) {
      donationsList.innerHTML = `<div class="no-donations">아직 전달된 기부금이 없습니다. 첫 기부자가 되어주세요! 🐶</div>`;
      return;
    }

    // Sort by latest first
    const sortedDonations = [...donations].reverse();

    donationsList.innerHTML = sortedDonations.map(donation => {
      const formattedDate = new Date(donation.timestamp).toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });
      return `
        <div class="comment-card" data-id="${donation.id}">
          <div class="donation-header">
            <span class="donation-author">🎁 ${this.escapeHtml(donation.nickname)} 님</span>
            <span class="donation-amount-badge">${Number(donation.amount).toLocaleString('ko-KR')}원 기부</span>
          </div>
          <div class="donation-body">
            <div class="donation-text">${this.escapeHtml(donation.message)}</div>
            <span class="donation-date">${formattedDate}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  addDonation() {
    const nicknameInput = this.container.querySelector('#nickname');
    const amountInput = this.container.querySelector('#amount');
    const messageInput = this.container.querySelector('#message');

    if (!nicknameInput || !amountInput || !messageInput) return;

    const nickname = nicknameInput.value.trim();
    const amount = amountInput.value.trim();
    const message = messageInput.value.trim();

    if (!nickname || !amount || !message) return;

    const donations = this.getDonations();
    const newDonation = {
      id: Date.now().toString(),
      nickname,
      amount: Number(amount),
      message,
      timestamp: new Date().toISOString()
    };

    donations.push(newDonation);
    this.saveDonations(donations);

    // Reset form
    nicknameInput.value = '';
    amountInput.value = '';
    messageInput.value = '';

    // Reload list and summary
    this.loadDonations();
    
    // Trigger Success Custom Modal
    const modal = this.container.querySelector('#donation-modal');
    const modalMsg = this.container.querySelector('#modal-message-main');
    if (modal && modalMsg) {
      modalMsg.textContent = `${nickname}님께서 송원규님께 정상적으로 전달됐습니다.`;
      modal.classList.add('show');
    }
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
