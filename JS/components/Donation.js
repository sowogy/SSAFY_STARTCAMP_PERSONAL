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
        <div class="fade-in-component flex flex-col gap-[30px]">
          <!-- Donation Summary Card -->
          <div class="donation-summary-card bg-gradient-to-br from-[#e6c5a3] to-[#d4a373] rounded-[18px] p-5 text-white text-center shadow-[0_8px_25px_rgba(212,163,115,0.2)] flex flex-col gap-1.25">
            <span class="donation-summary-title text-[0.95rem] font-semibold opacity-90">🐾 포동이에게 모인 총 기부금</span>
            <span id="total-donation-amount" class="donation-summary-amount text-[2rem] font-bold font-sans">0원</span>
          </div>

          <form id="donation-form" class="donation-form bg-brand-card-item border border-brand-border rounded-[18px] p-6 shadow-[0_4px_15px_rgba(140,98,57,0.03)] dark:shadow-[0_4px_15px_rgba(0,0,0,0.2)] flex flex-col gap-[15px]">
            <h3 class="text-[1.2rem] font-bold text-brand-primary mb-1.25">포동이에게 기부하기 💖</h3>
            <p class="text-[0.85rem] text-brand-text-light mb-3.75">포동이의 맛있는 간식과 예쁜 장난감을 위해 따뜻한 마음을 나누어주세요.</p>
            
            <div class="form-row grid grid-cols-2 max-[500px]:grid-cols-1 gap-[15px]">
              <div class="form-group flex flex-col gap-1.5">
                <label for="nickname" class="text-[0.85rem] font-semibold text-brand-text-light">기부자 닉네임</label>
                <input type="text" id="nickname" class="form-input font-sans w-full py-3 px-4 rounded-xl border border-brand-border bg-brand-input text-brand-text-dark text-[0.95rem] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none focus:border-brand-primary-light focus:bg-brand-card-item focus:ring-3 focus:ring-brand-primary-light/15" placeholder="이름을 입력해주세요" required maxlength="12">
              </div>
              <div class="form-group flex flex-col gap-1.5">
                <label for="amount" class="text-[0.85rem] font-semibold text-brand-text-light">기부 금액 (원)</label>
                <input type="number" id="amount" class="form-input font-sans w-full py-3 px-4 rounded-xl border border-brand-border bg-brand-input text-brand-text-dark text-[0.95rem] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none focus:border-brand-primary-light focus:bg-brand-card-item focus:ring-3 focus:ring-brand-primary-light/15" placeholder="금액을 입력해주세요 (₩)" required min="100" max="10000000" step="100">
              </div>
            </div>
            
            <div class="form-group flex flex-col gap-1.5">
              <label for="message" class="text-[0.85rem] font-semibold text-brand-text-light">포동이에게 응원의 한마디</label>
              <textarea id="message" class="form-input font-sans w-full py-3 px-4 rounded-xl border border-brand-border bg-brand-input text-brand-text-dark text-[0.95rem] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none focus:border-brand-primary-light focus:bg-brand-card-item focus:ring-3 focus:ring-brand-primary-light/15 resize-y min-h-[80px]" placeholder="따뜻한 메시지를 남겨주세요!" required maxlength="150"></textarea>
            </div>
            
            <button type="submit" class="submit-btn font-sans font-semibold bg-brand-primary text-white dark:text-[#1a1512] border-none py-3 px-6 rounded-xl cursor-pointer text-base transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center justify-center gap-2 self-stretch hover:bg-[#724e2c] dark:hover:bg-[#f0cba5] hover:-translate-y-0.5 hover:shadow-[0_5px_15px_rgba(140,98,57,0.2)] dark:hover:shadow-[0_5px_15px_rgba(0,0,0,0.5)] active:translate-y-0">
              <span>💸 송금하기</span>
            </button>
            <p class="notice-text text-[0.8rem] text-[#d9534f] text-center mt-1.25 leading-normal font-semibold">*실제 송금을 원하시는 분들은 국민553702-01-568829로 부탁드립니다</p>
          </form>

          <div class="donations-section flex flex-col gap-[15px]">
            <h4 class="donations-title text-[1.1rem] font-bold text-brand-text-dark border-b-2 border-brand-border pb-2">포동이에게 온 기부금</h4>
            <div id="donations-list" class="donations-list flex flex-col gap-[15px] max-h-[300px] overflow-y-auto pr-1.25 scrollbar-thin">
              <!-- JavaScript will load donations dynamically here -->
            </div>
          </div>
          
          <!-- Custom Modal for Transfer Confirmation -->
          <div id="donation-modal" class="modal-overlay fixed inset-0 bg-black/45 backdrop-blur-[4px] flex items-center justify-center z-[9999] opacity-0 pointer-events-none transition-opacity duration-300 ease-out [&.show]:opacity-1 [&.show]:pointer-events-auto">
            <div class="modal-content bg-brand-card-item rounded-[20px] p-[30px] w-[90%] max-w-[420px] text-center shadow-[0_15px_50px_rgba(0,0,0,0.15)] scale-90 transition-transform duration-300 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] relative [.show_&]:scale-100">
              <span class="modal-close absolute top-[15px] right-5 text-[1.5rem] text-brand-text-light cursor-pointer transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-brand-text-dark" id="modal-close-btn">&times;</span>
              <div class="modal-icon text-[3rem] mb-[15px] animate-[bounceModalIcon_1s_infinite_alternate]">🎉</div>
              <h4 class="modal-title text-[1.3rem] font-bold text-brand-primary mb-3">송금 완료</h4>
              <p id="modal-message-main" class="modal-message-main text-[1.05rem] font-semibold text-brand-text-dark leading-relaxed mb-2.5"></p>
              <p class="modal-message-sub text-[0.78rem] text-brand-text-light italic leading-normal mb-[22px]">*해당 기부금은 반려동물 용품 외 다른 용도로 사용될 수 있습니다.</p>
              <button id="modal-confirm-btn" class="modal-confirm-btn font-sans font-semibold bg-brand-primary text-white dark:text-[#1a1512] border-none py-2.5 px-[30px] rounded-lg text-[0.95rem] cursor-pointer transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] w-full hover:bg-[#724e2c] dark:hover:bg-[#f0cba5]">확인</button>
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
        <div class="comment-card bg-brand-card-item border border-brand-border rounded-2xl p-4 flex flex-col gap-2 animate-[slideInComment_0.4s_ease_forwards]" data-id="${donation.id}">
          <div class="flex justify-between items-center">
            <span class="font-bold text-brand-primary text-[0.95rem] flex items-center gap-1.25">🎁 ${this.escapeHtml(donation.nickname)} 님</span>
            <span class="bg-brand-primary-light/15 text-brand-primary font-bold text-[0.85rem] py-1 px-2.5 rounded-[20px] font-sans">${Number(donation.amount).toLocaleString('ko-KR')}원 기부</span>
          </div>
          <div class="flex justify-between items-end">
            <div class="text-[0.9rem] text-brand-text-dark break-all whitespace-pre-line flex-grow">${this.escapeHtml(donation.message)}</div>
            <span class="text-[0.75rem] text-brand-text-light whitespace-nowrap ml-[15px]">${formattedDate}</span>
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
