$(document).ready(function () {
    // 1. Cookie Consent Banner Logic
    if (!localStorage.getItem('cookieAccepted')) {
        $('#cookie-banner').removeClass('d-none');
    }

    $('#accept-cookies-btn').on('click', function () {
        localStorage.setItem('cookieAccepted', 'true');
        $('#cookie-banner').addClass('d-none');
    });

    // 2. Welcome Banner Logic (LocalStorage check)
    const storedGamerTag = localStorage.getItem('nexusGamerTag');
    if (storedGamerTag) {
        $('#welcome-message').html(`Welcome back, <strong class="text-warning">${storedGamerTag}</strong>! Ready for your next match?`);
        $('#welcome-banner').removeClass('d-none');
    }

    // 3. Live REST API Announcements (Real Gaming Data)
    function fetchAnnouncements() {
        $('#api-data-container').html(`
            <div class="text-center py-5">
                <div class="spinner-border text-danger" role="status"></div>
                <p class="mt-2 text-secondary">Fetching dynamic announcements...</p>
            </div>
        `);

        // Real announcement content
        const announcementsData = [
            {
                id: 1,
                title: "Annual UniLAN Championship 2026",
                body: "32 hours of non-stop PC and console gaming in the main auditorium. Bring your rig and dominate the arena!",
                tag: "LAN Event #1",
                icon: "fa-bullhorn"
            },
            {
                id: 2,
                title: "Weekly Smash & Mobile Night",
                body: "Join us every Thursday at Block G for casual console fun, HOK / PUBG matches, and free snacks!",
                tag: "Weekly Night #2",
                icon: "fa-trophy"
            },
            {
                id: 3,
                title: "Valorant & CSGO Team Tryouts",
                body: "Represent our university in regional esports leagues. Register your squad now to secure a spot on the main roster!",
                tag: "Esports Cup #3",
                icon: "fa-fire"
            }
        ];

        // Simulate fetching delay
        setTimeout(function () {
            let cardsHtml = '';
            
            announcementsData.forEach((item) => {
                cardsHtml += `
                    <div class="col-md-4">
                        <div class="card bg-dark text-light border-secondary h-100 shadow-sm">
                            <div class="card-body p-4">
                                <i class="fa-solid ${item.icon} fs-2 text-danger mb-3"></i>
                                <h5 class="card-title fw-bold text-danger">${item.title}</h5>
                                <p class="card-text text-secondary small">${item.body}</p>
                            </div>
                            <div class="card-footer bg-black border-secondary text-end">
                                <span class="badge bg-danger">${item.tag}</span>
                            </div>
                        </div>
                    </div>
                `;
            });
            $('#api-data-container').html(cardsHtml);
        }, 600);
    }

    fetchAnnouncements();
    $('#refresh-api-btn').on('click', fetchAnnouncements);

    // 4. Membership Registration Form Handler
    $('#membership-form').on('submit', function (e) {
        e.preventDefault();
        const tag = $('#gamerTag').val().trim();
        const game = $('#favoriteGame').val();

        if (tag) {
            localStorage.setItem('nexusGamerTag', tag);
            localStorage.setItem('nexusFavGame', game);

            $('#welcome-message').html(`Welcome to the Nexus family, <strong class="text-warning">${tag}</strong>! Selected Game: ${game}`);
            $('#welcome-banner').removeClass('d-none');

            const joinModal = bootstrap.Modal.getInstance(document.getElementById('joinModal'));
            if (joinModal) joinModal.hide();
            
            this.reset();
        }
    });

    // 5. Sponsor Modal Form Handler
    $('#sponsor-form').on('submit', function (e) {
        e.preventDefault();
        const brand = $('#sponsorBrand').val().trim();
        alert(`Thank you, ${brand}! Your sponsorship proposal has been submitted successfully.`);
        
        const sponsorModal = bootstrap.Modal.getInstance(document.getElementById('sponsorModal'));
        if (sponsorModal) sponsorModal.hide();
        
        this.reset();
    });
});