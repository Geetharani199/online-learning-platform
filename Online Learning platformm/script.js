   /* =========================
           DATA (thumbnails + videos)
           ========================= */
        const COURSES = [
            {
                id: 'c01',
                title: 'JavaScript Essentials 2025',
                instructor: 'John Doe',
                rating: 4.6,
                ratingsCount: 12840,
                level: 'beginner',
                category: 'tech',
                price: 499,
                isFree: false,
                thumb: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800',
                video: 'https://www.w3schools.com/tags/movie.mp4',
                description: 'Master the fundamentals of modern JavaScript with hands-on projects.'
            },
            {
                id: 'c02',
                title: 'Advanced CSS & Animations',
                instructor: 'Jane Smith',
                rating: 4.8,
                ratingsCount: 8200,
                level: 'advanced',
                category: 'design',
                price: 0,
                isFree: true,
                thumb: 'https://images.pexels.com/photos/326502/pexels-photo-326502.jpeg?auto=compress&cs=tinysrgb&w=800',
                video: 'https://www.w3schools.com/videos/index.php',
                description: 'Create beautiful, responsive UIs with advanced CSS techniques and animations.'
            },

            {
                id: 'c03',
                title: 'Python for Data Science',
                instructor: 'Alice Cooper',
                rating: 4.9,
                ratingsCount: 23410,
                level: 'intermediate',
                category: 'tech',
                price: 699,
                isFree: false,
                thumb: 'https://images.pexels.com/photos/3861972/pexels-photo-3861972.jpeg?auto=compress&cs=tinysrgb&w=800',
                video: 'https://www.youtube.com/shorts/Vrtx9G9lEuM?feature=share',
                description: 'Use NumPy, Pandas, and Matplotlib to analyze and visualize data.'
            },
            {
                id: 'c04',
                title: 'Business Strategy Essentials',
                instructor: 'David Lee',
                rating: 4.4,
                ratingsCount: 8400,
                level: 'beginner',
                category: 'business',
                price: 499,
                isFree: false,
                thumb: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
                video: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm',
                description: 'Learn frameworks and tools to craft winning business strategies.'
            },
            {
                id: 'c05',
                title: 'Modern UI Design with Figma',
                instructor: 'Amara Patel',
                rating: 4.7,
                ratingsCount: 9100,
                level: 'intermediate',
                category: 'design',
                price: 399,
                isFree: false,
                thumb: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
                video: 'https://www.w3schools.com/html/mov_bbb.mp4',
                description: 'Design sleek interfaces and prototypes using Figma like a pro.'
            },
            {
                id: 'c06',
                title: 'IT Support & Troubleshooting',
                instructor: 'Kevin Tran',
                rating: 4.4,
                ratingsCount: 3100,
                level: 'beginner',
                category: 'it',
                price: 0,
                isFree: true,
                thumb: 'https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg?auto=compress&cs=tinysrgb&w=800',
                video: 'https://in.video.search.yahoo.com/yhs/search?fr=yhs-sz-002&ei=UTF-8&hsimp=yhs-002&hspart=sz&param1=4142469110&p=w3schools+python&type=type80160-3181563112#id=1&vid=a07360edf9fce3c2eef56d99ffae71a3&action=click',
                description: 'Hands-on IT support skills, common issues, and real-world fixes.'
            },
            {
                id: 'c07',
                title: 'Digital Marketing Mastery',
                instructor: 'Sofia Gomez',
                rating: 4.5,
                ratingsCount: 7700,
                level: 'advanced',
                category: 'marketing',
                price: 549,
                isFree: false,
                thumb: 'https://images.pexels.com/photos/3184463/pexels-photo-3184463.jpeg?auto=compress&cs=tinysrgb&w=800',
                video: 'https://www.udemy.com/course/chatgpt-bard-bing-complete-guide-to-chatgpt-openai-apis/',
                description: 'SEO, ads, analytics, content — grow brands with data-driven marketing.'
            },
            {
                id: 'c08',
                title: 'Personal Productivity Systems',
                instructor: 'Nate Brown',
                rating: 4.3,
                ratingsCount: 2200,
                level: 'beginner',
                category: 'personal',
                price: 249,
                isFree: false,
                thumb: 'https://images.pexels.com/photos/4144222/pexels-photo-4144222.jpeg?auto=compress&cs=tinysrgb&w=800',
                video: 'https://youtu.be/DAxKQIG4T2Y?si=1HclaBjDHJqbtMbt',
                description: 'Build sustainable habits and systems to get more done with less stress.'
            },
            {
                id: 'c09',
                title: 'Business management',
                instructor: 'David Lee',
                rating: 4.2,
                ratingsCount: 6400,
                level: 'advanced',
                category: 'business',
                price: 699,
                isFree: false,
                thumb: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
                video: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm',
                description: 'Learn frameworks and tools to craft winning business strategies.'
            },
            {
                id: 'c10',
                title: 'IT Essentials',
                instructor: 'John Lee',
                rating: 4.9,
                ratingsCount: 5900,
                level: 'intermediate',
                category: 'personal',
                price: 299,
                isFree: false,
                thumb: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg',
                video: 'https://www.youtube.com/watch?v=k7Zc1JwvIK4',
                description: 'Learn frameworks and tools to craft winning business strategies.'
            },
            {
                id: 'c11',
                title: 'Business Strategy Essentials',
                instructor: 'lee chopper',
                rating: 4.1,
                ratingsCount: 9700,
                level: 'intermediate',
                category: 'business',
                price: 899,
                isFree: false,
                thumb: 'https://media.istockphoto.com/id/1385970223/photo/great-idea-of-a-marketing-strategy-plan-at-a-creative-office.jpg?s=1024x1024&w=is&k=20&c=SSsdBZXp94FFIDnC2zF0E28Xv_mtBFg76-IPv5Czdxk=',
          video:'https://youtu.be/iiADhChRriM',
                description: 'Learn frameworks and tools to craft winning business strategies.'
            },
            {
                id: 'c12',
                title: 'Marketing Strategy Essentials',
                instructor: 'Dravid',
                rating: 4.2,
                ratingsCount: 5400,
                level: 'beginner',
                category: 'business',
                price: 299,
                isFree: false,
                thumb: 'https://media.istockphoto.com/id/1467898270/photo/ux-graphic-designer-planning-application-process-development-prototype-wireframe-for-web.jpg?s=1024x1024&w=is&k=20&c=trUDUL9W_9T3s0W-OXMTvtxI-guIOGw_96Fo9sNq62k=',
                video: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm',
                description: 'Learn frameworks and tools to craft winning business strategies.'
            },
            {
                id: 'c13',
                title: 'Business beginners Essentials',
                instructor: 'David ',
                rating: 4.0,
                ratingsCount: 5700,
                level: 'beginner',
                category: 'business',
                price: 299,
                isFree: false,
                thumb: 'https://images.pexels.com/photos/3194521/pexels-photo-3194521.jpeg',
                video: 'https://www.w3schools.com/tags/movie.mp4',
                description: 'Learn frameworks and tools to craft winning business strategies.'
            },
        ];

        /* =========================
           STORAGE HELPERS
           ========================= */
        const LS_USERS = 'learnify_users';
        const LS_CURRENT = 'learnify_current_user';
        const userKey = (email, base) => `${base}_${email}`;

        const getUsers = () => JSON.parse(localStorage.getItem(LS_USERS) || '[]');
        const saveUsers = (arr) => localStorage.setItem(LS_USERS, JSON.stringify(arr));
        const getCurrent = () => JSON.parse(localStorage.getItem(LS_CURRENT) || 'null');
        const setCurrent = (obj) => localStorage.setItem(LS_CURRENT, JSON.stringify(obj));

        const getCart = (email) => JSON.parse(localStorage.getItem(userKey(email, 'cart')) || '[]');
        const saveCart = (email, arr) => localStorage.setItem(userKey(email, 'cart'), JSON.stringify(arr));

        const getEnroll = (email) => JSON.parse(localStorage.getItem(userKey(email, 'enroll')) || '[]');
        const saveEnroll = (email, arr) => localStorage.setItem(userKey(email, 'enroll'), JSON.stringify(arr));

        const progressKey = (email, cid) => userKey(email, `progress_${cid}`);

        /* =========================
           UI ELEMENTS
           ========================= */
        const sections = {
            home: document.getElementById('homeSection'),
            cats: document.getElementById('categoriesSection'),
            courses: document.getElementById('coursesSection'),
            detail: document.getElementById('detailSection'),
            my: document.getElementById('myLearningSection'),
            cart: document.getElementById('cartSection')
        };

        const nav = {
            logo: document.getElementById('navLogo'),
            home: document.getElementById('navHomeBtn'),
            courses: document.getElementById('navCoursesBtn'),
            my: document.getElementById('navMyLearningBtn'),
            cart: document.getElementById('navCartBtn'),
            cartCount: document.getElementById('cartCount'),
            hello: document.getElementById('helloUser'),
            login: document.getElementById('loginBtn'),
            register: document.getElementById('registerBtn'),
            logout: document.getElementById('logoutBtn')
        };

        const filters = {
            search: document.getElementById('filterSearch'),
            cat: document.getElementById('filterCategory'),
            level: document.getElementById('filterLevel'),
            price: document.getElementById('filterPrice')
        };

        const grids = {
            courses: document.getElementById('coursesGrid'),
            my: document.getElementById('myLearningGrid')
        };

        const modals = {
            login: document.getElementById('loginModal'),
            register: document.getElementById('registerModal')
        };

        /* =========================
           RENDER HELPERS
           ========================= */
        function hideAll() { Object.values(sections).forEach(s => s.style.display = 'none'); }
        function show(...names) { hideAll(); names.forEach(n => sections[n].style.display = (n === 'detail' ? 'block' : 'block')); window.scrollTo({ top: 0, behavior: 'smooth' }); }

        function starString(r) {
            const full = Math.floor(r);
            const half = (r - full) >= 0.5 ? 1 : 0;
            const empty = 5 - full - half;
            return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
        }

        function courseCard(c) {
            const card = document.createElement('article');
            card.className = 'card';
            card.innerHTML = `
        <div class="thumb">
          <img src="${c.thumb}" alt="${c.title} thumbnail" loading="lazy"/>
        </div>
        <div class="card-body">
          <div class="title">${c.title}</div>
          <div class="instructor">${c.instructor}</div>
          <div class="rating"><span class="stars">${'★'.repeat(Math.round(c.rating))}${'☆'.repeat(5 - Math.round(c.rating))}</span> <span>${c.rating.toFixed(1)} (${c.ratingsCount.toLocaleString()})</span></div>
          <div class="price">${c.isFree ? 'Free' : '₹' + c.price}</div>
          <div class="card-actions">
            <button class="btn" data-act="detail">View</button>
            <button class="btn" data-act="cart">Add to Cart</button>
            <button class="btn primary" data-act="enroll">Enroll</button>
          </div>
        </div>`;
            card.querySelector('[data-act="detail"]').onclick = () => openDetail(c.id);
            card.querySelector('[data-act="cart"]').onclick = () => addToCart(c.id);
            card.querySelector('[data-act="enroll"]').onclick = () => enrollCourse(c.id);
            return card;
        }

        function renderCourses() {
            const q = filters.search.value.trim().toLowerCase();
            const cat = filters.cat.value;
            const lvl = filters.level.value;
            const price = filters.price.value;
            grids.courses.innerHTML = '';
            const filtered = COURSES.filter(c => {
                if (q && !c.title.toLowerCase().includes(q)) return false;
                if (cat !== 'all' && c.category !== cat) return false;
                if (lvl !== 'all' && c.level !== lvl) return false;
                if (price === 'free' && !c.isFree) return false;
                if (price === 'paid' && c.isFree) return false;
                return true;
            });
            if (!filtered.length) {
                grids.courses.innerHTML = '<p>No courses found.</p>';
            } else {
                filtered.forEach(c => grids.courses.appendChild(courseCard(c)));
            }
        }

        /* =========================
           AUTH
           ========================= */
        function openLogin() { modals.login.classList.add('show'); }
        function openRegister() { modals.register.classList.add('show'); }
        function closeModals() { modals.login.classList.remove('show'); modals.register.classList.remove('show'); }

        function refreshAuthUI() {
            const user = getCurrent();
            if (user) {
                nav.hello.style.display = 'inline-block';
                nav.hello.textContent = 'Hi, ' + user.name;
                nav.login.style.display = 'none';
                nav.register.style.display = 'none';
                nav.logout.style.display = 'inline-block';
                updateCartCount();
            } else {
                nav.hello.style.display = 'none';
                nav.login.style.display = 'inline-block';
                nav.register.style.display = 'inline-block';
                nav.logout.style.display = 'none';
                nav.cartCount.textContent = '0';
            }
        }

        document.getElementById('loginSubmit').onclick = () => {
            const email = document.getElementById('loginEmail').value.trim().toLowerCase();
            const pass = document.getElementById('loginPassword').value;
            const err = document.getElementById('loginError');
            err.textContent = '';
            if (!email || !/\S+@\S+\.\S+/.test(email)) { err.textContent = 'Enter a valid email.'; return; }
            if (!pass || pass.length < 6) { err.textContent = 'Password must be ≥ 6 chars.'; return; }
            const users = getUsers();
            const user = users.find(u => u.email === email);
            if (!user) { err.textContent = 'No account found for this email.'; return; }
            if (user.password !== pass) { err.textContent = 'Incorrect password.'; return; }
            setCurrent({ email: user.email, name: user.name });
            closeModals();
            refreshAuthUI();
            alert('Welcome back, ' + user.name + '!');
        };

        document.getElementById('regSubmit').onclick = () => {
            const name = document.getElementById('regName').value.trim();
            const email = document.getElementById('regEmail').value.trim().toLowerCase();
            const pass = document.getElementById('regPassword').value;
            const err = document.getElementById('regError');
            err.textContent = '';
            if (!name) { err.textContent = 'Enter a username.'; return; }
            if (!email || !/\S+@\S+\.\S+/.test(email)) { err.textContent = 'Enter a valid email.'; return; }
            if (!pass || pass.length < 6) { err.textContent = 'Password must be ≥ 6 chars.'; return; }
            const users = getUsers();
            if (users.some(u => u.email === email)) { err.textContent = 'Email already registered.'; return; }
            users.push({ name, email, password: pass });
            saveUsers(users);
            setCurrent({ email, name });
            closeModals();
            refreshAuthUI();
            alert('Account created! You are now logged in.');
        };

        document.getElementById('loginCancel').onclick = closeModals;
        document.getElementById('regCancel').onclick = closeModals;
        document.getElementById('toRegister').onclick = (e) => { e.preventDefault(); modals.login.classList.remove('show'); openRegister(); };
        document.getElementById('toLogin').onclick = (e) => { e.preventDefault(); modals.register.classList.remove('show'); openLogin(); };

        nav.login.onclick = openLogin; nav.register.onclick = openRegister; document.getElementById('logoutBtn').onclick = () => { localStorage.removeItem(LS_CURRENT); refreshAuthUI(); alert('Logged out.'); };

        /* =========================
           NAV / ROUTING
           ========================= */
        function goHome() { show('home', 'cats', 'courses'); renderCourses(); }
        function goCourses() { show('courses'); renderCourses(); }
        function goMy() { const user = getCurrent(); if (!user) { openLogin(); return; } renderMyLearning(); show('my'); }
        function goCart() { const user = getCurrent(); if (!user) { openLogin(); return; } renderCart(); show('cart'); }

        nav.logo.onclick = goHome; nav.home.onclick = goHome; nav.courses.onclick = goCourses; nav.my.onclick = goMy; nav.cart.onclick = goCart;
        document.getElementById('heroBrowse').onclick = goCourses;
        document.getElementById('searchBtn').onclick = () => { filters.search.value = document.getElementById('globalSearch').value; goCourses(); };
        document.getElementById('navLogo').onclick = goHome;

        document.querySelectorAll('.cat').forEach(el => el.onclick = () => { filters.cat.value = el.dataset.cat; goCourses(); });

        // Filters live
        [filters.search, filters.cat, filters.level, filters.price].forEach(el => el.addEventListener('input', renderCourses));

        /* =========================
           DETAIL PAGE
           ========================= */
        let currentCourseId = null;
        const dTitle = document.getElementById('detailTitle');
        const dInstructor = document.getElementById('detailInstructor');
        const dVideo = document.getElementById('detailVideo');
        const dVideoSrc = document.getElementById('detailVideoSrc');
        const dFill = document.getElementById('detailProgress');
        const dPrice = document.getElementById('detailPrice');
        const dDesc = document.getElementById('detailDesc');
        const dBadge = document.getElementById('detailBadge');

        function openDetail(id) {
            const c = COURSES.find(x => x.id === id);
            if (!c) return;
            currentCourseId = c.id;
            dTitle.textContent = c.title;
            dInstructor.textContent = 'Instructor: ' + c.instructor;
            dVideoSrc.src = c.video; dVideo.load();
            dPrice.textContent = c.isFree ? 'Free' : '₹' + c.price;
            dDesc.textContent = c.description;
            dBadge.textContent = '';
            show('detail');
            // Load saved progress if logged in
            const user = getCurrent();
            if (user) {
                const saved = parseFloat(localStorage.getItem(progressKey(user.email, c.id)) || '0');
                dFill.style.width = saved + '%';
            } else {
                dFill.style.width = '0%';
            }
            renderReviews(c.id);
        }

        // Video progress save
        dVideo.addEventListener('timeupdate', () => {
            const user = getCurrent(); if (!user || !currentCourseId || !dVideo.duration) return;
            const pct = (dVideo.currentTime / dVideo.duration) * 100;
            dFill.style.width = pct.toFixed(1) + '%';
            localStorage.setItem(progressKey(user.email, currentCourseId), pct.toFixed(1));
        });

        // Enroll & Cart from detail
        document.getElementById('detailEnroll').onclick = () => enrollCourse(currentCourseId);
        document.getElementById('detailAddCart').onclick = () => addToCart(currentCourseId);

        /* =========================
           ENROLL / CART / MY LEARNING
           ========================= */
        function requireLogin() { const u = getCurrent(); if (!u) { openLogin(); return null; } return u; }

        function enrollCourse(id) { const u = requireLogin(); if (!u) return; const list = getEnroll(u.email); if (!list.includes(id)) { list.push(id); saveEnroll(u.email, list); alert('Enrolled!'); } else { alert('Already enrolled.'); } renderMyLearning(); updateCartCount(); }

        function addToCart(id) { const u = requireLogin(); if (!u) return; let cart = getCart(u.email); if (!cart.includes(id)) { cart.push(id); saveCart(u.email, cart); updateCartCount(); } alert('Added to cart.'); }

        function removeFromCart(id) { const u = getCurrent(); if (!u) return; let cart = getCart(u.email).filter(x => x !== id); saveCart(u.email, cart); renderCart(); updateCartCount(); }

        function updateCartCount() { const u = getCurrent(); if (!u) { nav.cartCount.textContent = '0'; return; } const count = getCart(u.email).length; nav.cartCount.textContent = String(count); }

        function renderCart() {
            const u = getCurrent(); if (!u) return; const list = getCart(u.email);
            const box = document.getElementById('cartList'); box.innerHTML = '';
            let total = 0;
            if (!list.length) { box.innerHTML = '<p>Your cart is empty.</p>'; document.getElementById('cartTotal').textContent = '₹0'; return; }
            list.forEach(id => {
                const c = COURSES.find(x => x.id === id); if (!c) return;
                if (!c.isFree) total += c.price;
                const item = document.createElement('div'); item.className = 'cart-item';
                item.innerHTML = `<img src="${c.thumb}" alt="thumb" style="width:100%;height:70px;object-fit:cover;border-radius:8px">` +
                    `<div><div style="font-weight:700">${c.title}</div><div class="instructor">${c.instructor}</div><div class="price">${c.isFree ? 'Free' : '₹' + c.price}</div></div>` +
                    `<div style="display:flex;gap:8px"><button class="btn" data-v="view">View</button><button class="btn" data-r="rm">Remove</button></div>`;
                item.querySelector('[data-v="view"]').onclick = () => openDetail(c.id);
                item.querySelector('[data-r="rm"]').onclick = () => removeFromCart(c.id);
                box.appendChild(item);
            });
            document.getElementById('cartTotal').textContent = '₹' + total;
        }

        function renderMyLearning() {
            const u = getCurrent(); if (!u) return; const list = getEnroll(u.email); grids.my.innerHTML = '';
            if (!list.length) { grids.my.innerHTML = '<p>No enrolled courses yet.</p>'; return; }
            list.forEach(id => {
                const c = COURSES.find(x => x.id === id); if (!c) return;
                const progress = parseFloat(localStorage.getItem(progressKey(u.email, c.id)) || '0');
                const card = document.createElement('article'); card.className = 'card';
                card.innerHTML = `
          <div class="thumb"><img src="${c.thumb}" alt="thumb"/></div>
          <div class="card-body">
            <div class="title">${c.title}</div>
            <div class="instructor">${c.instructor}</div>
            <div class="progress"><div class="fill" style="width:${progress}%"></div></div>
            <div class="card-actions"><button class="btn primary">Resume</button></div>
          </div>`;
                card.querySelector('.btn.primary').onclick = () => openDetail(c.id);
                grids.my.appendChild(card);
            });
        }

        document.getElementById('checkoutBtn').onclick = () => {
            const u = getCurrent(); if (!u) { openLogin(); return; }
            const items = getCart(u.email);
            if (!items.length) { alert('Your cart is empty.'); return; }
            // Move paid items to enrolled
            const enrolled = new Set(getEnroll(u.email));
            items.forEach(id => enrolled.add(id));
            saveEnroll(u.email, Array.from(enrolled));
            saveCart(u.email, []); // empty cart
            updateCartCount();
            renderCart();
            alert('Checkout complete! Courses added to My Learning.');
        };

        /* =========================
           REVIEWS
           ========================= */
        const reviewsWrap = document.getElementById('reviewsWrap');
        function reviewStorageKey(cid) { return 'reviews_' + cid; }

        function renderReviews(cid) {
            const arr = JSON.parse(localStorage.getItem(reviewStorageKey(cid)) || '[]');
            reviewsWrap.innerHTML = '';
            if (!arr.length) { reviewsWrap.innerHTML = '<p>No reviews yet.</p>'; return; }
            arr.forEach(r => {
                const div = document.createElement('div');
                div.style.margin = '8px 0';
                div.style.background = '#fff';
                div.style.border = '1px solid var(--border)';
                div.style.borderRadius = '10px';
                div.style.padding = '10px';
                div.innerHTML = `<div style="display:flex;justify-content:space-between"><strong>${r.user}</strong><span>${new Date(r.date).toLocaleDateString()}</span></div>` +
                    `<div style="color:var(--star);font-weight:700">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>` +
                    `<div>${r.text}</div>`;
                reviewsWrap.appendChild(div);
            });
        }

        let selectedStars = 5;
        const starInput = document.getElementById('starInput');
        starInput.addEventListener('mousemove', (e) => {
            const w = starInput.clientWidth; const x = e.offsetX; const idx = Math.ceil((x / w) * 5); if (idx >= 1 && idx <= 5) starInput.textContent = '★★★★★'.slice(0, idx) + '☆☆☆☆☆'.slice(idx);
        });
        starInput.addEventListener('mouseleave', () => { starInput.textContent = '★★★★★'.slice(0, selectedStars) + '☆☆☆☆☆'.slice(selectedStars); });
        starInput.addEventListener('click', (e) => {
            const w = starInput.clientWidth; const x = e.offsetX; const idx = Math.ceil((x / w) * 5); selectedStars = Math.max(1, Math.min(5, idx)); starInput.textContent = '★★★★★'.slice(0, selectedStars) + '☆☆☆☆☆'.slice(selectedStars);
        });

        document.getElementById('submitReview').onclick = () => {
            const user = getCurrent(); if (!user) { openLogin(); return; }
            if (!currentCourseId) { document.getElementById('reviewError').textContent = 'Open a course first.'; return; }
            const text = document.getElementById('reviewText').value.trim();
            if (!text) { document.getElementById('reviewError').textContent = 'Please enter your review.'; return; }
            const arr = JSON.parse(localStorage.getItem(reviewStorageKey(currentCourseId)) || '[]');
            arr.unshift({ user: user.name, rating: selectedStars, text, date: new Date().toISOString() });
            localStorage.setItem(reviewStorageKey(currentCourseId), JSON.stringify(arr));
            document.getElementById('reviewText').value = '';
            document.getElementById('reviewError').textContent = '';
            renderReviews(currentCourseId);
        };

        /* =========================
           STARTUP
           ========================= */
        document.getElementById('loginBtn').title = 'Login to add to cart, enroll, and post reviews';
        document.getElementById('registerBtn').title = 'Create an account';

        // Hero search passthrough
        document.getElementById('heroSearch').addEventListener('keydown', (e) => { if (e.key === 'Enter') { filters.search.value = e.target.value; goCourses(); } });
        document.getElementById('globalSearch').addEventListener('keydown', (e) => { if (e.key === 'Enter') { filters.search.value = e.target.value; goCourses(); } });

        // Close modals on backdrop click
        modals.login.addEventListener('click', (e) => { if (e.target === modals.login) closeModals(); });
        modals.register.addEventListener('click', (e) => { if (e.target === modals.register) closeModals(); });

        // Init
        refreshAuthUI();
        goHome();
 

   function toggleMode(){
  const body = document.body;
  body.classList.toggle('dark-mode');
  const btn = document.getElementById('toggleBtn');
  if(body.classList.contains('dark-mode')){
    btn.textContent = "☀️ Light";
  } else {
    btn.textContent = "🌙 Dark";
  }
}
