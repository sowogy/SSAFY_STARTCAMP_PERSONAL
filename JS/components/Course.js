export default class Course {
  constructor(container) {
    this.container = container;
    this.map = null;
    this.markers = {};
    
    // Coordinates & Information
    this.coursesData = {
      eulsukdo: {
        name: "을숙도 생태공원 🏞️",
        coords: [35.1096, 128.9431],
        desc: "낙동강 하구에 있는 자연 생태계의 보고! 드넓은 잔디가 펼쳐져 뛰어놀기 좋습니다.",
        zoom: 14
      },
      samrak: {
        name: "삼락생태공원 🌸",
        coords: [35.1666, 128.9712],
        desc: "사계절 꽃이 피는 초대형 공원. 포동이가 냄새 맡을 곳이 아주 많은 산책 핫플레이스입니다.",
        zoom: 14
      }
    };
  }

  async render() {
    let html = '';
    try {
      const response = await fetch('./HTML/components/Course.html');
      if (response.ok) {
        html = await response.text();
      } else {
        throw new Error('Fetch failed');
      }
    } catch (error) {
      // Fallback for offline/direct file execution
      html = `
        <div class="fade-in-component flex flex-col gap-6">
          <div class="text-center mb-[5px]">
            <h3 class="text-[1.25rem] font-bold text-brand-primary">포동이가 좋아하는 산책 코스 🌳</h3>
            <p class="text-[0.9rem] text-brand-text-light mt-[5px]">포동이와 함께 자주 가는 부산의 아름다운 자연 산책로를 소개합니다.</p>
          </div>

          <div class="grid grid-cols-[1.2fr_1.8fr] max-md:grid-cols-1 gap-5">
            <!-- Left: Course Selection List -->
            <div class="flex flex-col gap-[15px]">
              <div class="course-card active bg-brand-card-item border border-brand-border rounded-2xl p-5 cursor-pointer transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col gap-2 hover:border-brand-primary-light hover:-translate-y-[3px] hover:shadow-[0_8px_20px_rgba(140,98,57,0.08)] dark:hover:shadow-[0_8px_20px_rgba(0,0,0,0.3)] [&.active]:bg-brand-primary-light/[0.06] [&.active]:border-brand-primary-light [&.active]:-translate-y-[3px] [&.active]:shadow-[0_8px_20px_rgba(140,98,57,0.08)] dark:[&.active]:shadow-[0_8px_20px_rgba(0,0,0,0.3)]" data-id="eulsukdo">
                <span class="font-bold text-brand-primary text-[1.15rem] flex items-center gap-2">🏞️ 을숙도 생태공원</span>
                <p class="text-[0.88rem] text-brand-text-light leading-normal">낙동강 하구의 드넓은 철새 도래지로, 드넓은 잔디밭과 억새밭 산책로가 평화롭게 조성되어 강아지와 힐링하기 좋은 코스입니다.</p>
                <div class="flex gap-[15px] text-[0.8rem] text-brand-primary-light font-semibold">
                  <span>📍 부산 사하구</span>
                  <span>🐾 추천: 가을 억새 산책</span>
                </div>
              </div>

              <div class="course-card bg-brand-card-item border border-brand-border rounded-2xl p-5 cursor-pointer transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col gap-2 hover:border-brand-primary-light hover:-translate-y-[3px] hover:shadow-[0_8px_20px_rgba(140,98,57,0.08)] dark:hover:shadow-[0_8px_20px_rgba(0,0,0,0.3)] [&.active]:bg-brand-primary-light/[0.06] [&.active]:border-brand-primary-light [&.active]:-translate-y-[3px] [&.active]:shadow-[0_8px_20px_rgba(140,98,57,0.08)] dark:[&.active]:shadow-[0_8px_20px_rgba(0,0,0,0.3)]" data-id="samrak">
                <span class="font-bold text-brand-primary text-[1.15rem] flex items-center gap-2">🌸 삼락생태공원</span>
                <p class="text-[0.88rem] text-brand-text-light leading-normal">끝없는 갈대밭과 계절 야생화 단지가 어우러진 초대형 자연 공원으로, 강아지가 다양한 냄새를 가득 맡을 수 있는 노즈워크 천국입니다.</p>
                <div class="flex gap-[15px] text-[0.8rem] text-brand-primary-light font-semibold">
                  <span>📍 부산 사상구</span>
                  <span>🐾 추천: 봄 벚꽃길 산책</span>
                </div>
              </div>
            </div>

            <!-- Right: Leaflet Interactive Map -->
            <div class="map-wrapper bg-brand-card-item border border-brand-border rounded-[20px] p-2.5 shadow-custom flex flex-col gap-2.5 min-h-[350px]">
              <div id="map" class="w-full h-full min-h-[300px] rounded-2xl z-10"></div>
            </div>
          </div>
        </div>
      `;
    }
    this.container.innerHTML = html;
    
    // Initialize map after container is mounted
    setTimeout(() => {
      this.initMap();
      this.initEvents();
    }, 50);
  }

  initMap() {
    const mapContainer = this.container.querySelector('#map');
    if (!mapContainer) return;

    if (typeof L === 'undefined') {
      mapContainer.innerHTML = `
        <div style="height:100%; display:flex; align-items:center; justify-content:center; flex-direction:column; gap:10px; color:var(--text-light); text-align:center; padding: 20px;">
          <span>⚠️ 지도 라이브러리(Leaflet)를 로드할 수 없습니다.</span>
          <span style="font-size:0.8rem;">인터넷 연결을 확인하시거나 index.html 내 CDN 스크립트 로드를 확인해주세요.</span>
        </div>
      `;
      return;
    }

    // Set starting center between Eulsukdo & Samrak
    const centerCoords = [35.1381, 128.9571];
    
    // Create Leaflet Map Instance
    this.map = L.map('map', {
      center: centerCoords,
      zoom: 11.5,
      scrollWheelZoom: false // Prevent scrolling page zoom interference
    });

    // Add OpenStreetMap Tile Layer (Clean and free map tiles)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(this.map);

    // Custom Dog Paw emoji icon for marker (Super Cute!)
    const pawIcon = L.divIcon({
      html: '<div style="font-size: 2.2rem; filter: drop-shadow(0px 2px 4px rgba(0,0,0,0.3)); transform: translate(-30%, -10%);">🐾</div>',
      iconSize: [30, 30],
      className: 'custom-paw-marker'
    });

    // Add Markers for both courses
    Object.keys(this.coursesData).forEach(key => {
      const data = this.coursesData[key];
      const marker = L.marker(data.coords, { icon: pawIcon }).addTo(this.map);
      
      // Bind popup with nice styling
      const popupContent = `
        <div style="font-family:'Gowun Dodum', sans-serif;">
          <h5 style="margin:0 0 5px 0; font-size:0.95rem; font-weight:700; color:#8c6239;">${data.name}</h5>
          <p style="margin:0; font-size:0.8rem; color:#4a3e3d;">${data.desc}</p>
        </div>
      `;
      marker.bindPopup(popupContent);
      this.markers[key] = marker;
    });

    // Open Eulsukdo popup by default since it is the active card
    setTimeout(() => {
      this.focusOnCourse('eulsukdo');
    }, 400);
  }

  initEvents() {
    const cards = this.container.querySelectorAll('.course-card');
    cards.forEach(card => {
      card.addEventListener('click', (e) => {
        const courseId = e.currentTarget.dataset.id;
        
        // Remove active class from other cards and add to clicked
        cards.forEach(c => c.classList.remove('active'));
        e.currentTarget.classList.add('active');

        // Focus map onto selected course
        this.focusOnCourse(courseId);
      });
    });
  }

  focusOnCourse(courseId) {
    if (!this.map || !this.coursesData[courseId]) return;

    const data = this.coursesData[courseId];
    
    // Smooth camera fly animation
    this.map.flyTo(data.coords, data.zoom, {
      animate: true,
      duration: 1.5
    });

    // Open popup
    setTimeout(() => {
      if (this.markers[courseId]) {
        this.markers[courseId].openPopup();
      }
    }, 1500); // Trigger popup open after camera flight finishes
  }
}
