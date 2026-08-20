$(document).ready(function() {

    // ===========================
    // 1. GAME GUIDE DATA OBJECT 
    // ===========================
    const gameGuidesData = {
        valorant: {
            title: "VALORANT - Roles & Step-by-Step Tactics",
            roles: [
                { title: "Duelist", desc: "Entry fragger who opens up sites for the team (e.g., Jett, Reyna)." },
                { title: "Initiator", desc: "Info gatherer who clears corners and locates enemies (e.g., Sova, Fade)." },
                { title: "Controller", desc: "Smokes visual lines of sight to block enemy vision (e.g., Omen, Viper)." },
                { title: "Sentinel", desc: "Defensive anchor who locks down areas and watches flanks (e.g., Killjoy, Cypher)." }
            ],
            tactics: [
                { step: "Step 1 - Economy", detail: "Save credits on round 2 if you lose the pistol round (keep >3,900 credits for a full round 3 buy)." },
                { step: "Step 2 - Entry", detail: "Initiator scans site &rarr; Controller smokes sniper lines &rarr; Duelist dashes in." },
                { step: "Step 3 - Aim", detail: "Line up your crosshair with crate textures to keep shots strictly at head height." }
            ]
        },
        pubg: {
            title: "PUBG - Roles & Step-by-Step Tactics",
            roles: [
                { title: "IGL (In-Game Leader)", desc: "Calls rotations, zone movements, and strategic pushes." },
                { title: "Fragger", desc: "Lead operator for close-quarters combat and breaching buildings." },
                { title: "Sniper/DMR", desc: "Provides long-range cover fire and secures initial picks." },
                { title: "Scout", desc: "Operates independently to gather forward pathing and safety info." }
            ],
            tactics: [
                { step: "Step 1 - Drop", detail: "Drop into hot spots (Pochinki/Military) for level 3 gear, or edge towns for safe farming." },
                { step: "Step 2 - Loadout", detail: "Equip the Beryl M762 with a Compensator + Vertical Grip to control high recoil." },
                { step: "Step 3 - Rotation", detail: "Secure a vehicle early; path strictly along high ridges to avoid crossfire." }
            ]
        },
        hok: {
            title: "Honor of Kings (HOK) - Roles & Step-by-Step Tactics",
            roles: [
                { title: "Jungle", desc: "Clears neutral camps, secures objectives, and ganks lanes." },
                { title: "Farm Lane", desc: "Ranged late-game physical damage carry (Marksman)." },
                { title: "Mid Lane", desc: "Early mobility and AoE magic damage dealer (Mage)." },
                { title: "Clash Lane", desc: "Solo lane tank or fighter built for frontlining and split pushing." },
                { title: "Support", desc: "Vision controller, team initiator, and team protection." }
            ],
            tactics: [
                { step: "Step 1 - Arcana", detail: "Equip 10x Hunt, 10x Eagle Eye, and 10x Mutation for maximum Armor Penetration." },
                { step: "Step 2 - Clearing", detail: "Start at Red Buff for a level 2 fight, or Blue Buff to reach level 4 quickly." },
                { step: "Step 3 - Ganking", detail: "Reach level 4 by the 2:00 mark, then team up with the Mid-laner to gank the enemy Farm Lane." }
            ]
        },
        csgo: {
            title: "CS2 / CS:GO - Roles & Step-by-Step Tactics",
            roles: [
                { title: "Entry Fragger", desc: "First player to push through chokepoints and secure site entries." },
                { title: "AWPer", desc: "Primary sniper holding key visual corridors and tight angles." },
                { title: "Support", desc: "Throws flashes, smokes, and molotovs to execute site takes." },
                { title: "Lurker", desc: "Flanks enemy rotations and catches rotating defenders off guard." },
                { title: "IGL (In-Game Leader)", desc: "Calls site setups, strategies, and mid-round adjustments." }
            ],
            tactics: [
                { step: "Step 1 - Utility", detail: "Practice Mirage A-site jump-throw lineups (Stairs, Jungle, CT) offline." },
                { step: "Step 2 - Clearing", detail: "Throw flashes before entering sites; never peek tight angles without utility." },
                { step: "Step 3 - Spraying", detail: "AK-47 recoil control: Pull down (shots 1-10), right (11-20), and left (21-30)." }
            ]
        }
    };


    // ==========================================
    // 2. COOKIE IMPLEMENTATION FOR GUIDES
    // ==========================================
    function setGuideCookie(cname, cvalue, exdays) {
        const d = new Date();
        d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
        document.cookie = `${cname}=${cvalue};expires=${d.toUTCString()};path=/`;
    }

    function getGuideCookie(cname) {
        let name = cname + "=";
        let ca = decodeURIComponent(document.cookie).split(';');
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i].trim();
            if (c.indexOf(name) === 0) return c.substring(name.length, c.length);
        }
        return "";
    }

    if (getGuideCookie("guideConsent") !== "accepted") {
        $("#guide-cookie-banner").removeClass("d-none");
    }

    $("#accept-guide-cookies").click(function() {
        setGuideCookie("guideConsent", "accepted", 30);
        $("#guide-cookie-banner").addClass("d-none");
    });


    // ==========================================
    // 3. LOCALSTORAGE & SESSIONSTORAGE
    // ==========================================
    updateGuideBookmarks();
    checkActiveSession();

    $(".save-guide-btn").click(function() {
        let id = $(this).data("id");
        let title = $(this).data("title");
        let bookmarks = JSON.parse(localStorage.getItem("guideBookmarks")) || [];

        let existsIndex = bookmarks.findIndex(item => item.id === id);
        if (existsIndex === -1) {
            bookmarks.push({ id: id, title: title });
            $(this).removeClass("btn-outline-light").addClass("btn-warning text-dark");
            alert(`Saved: ${title}`);
        } else {
            bookmarks.splice(existsIndex, 1);
            $(this).removeClass("btn-warning text-dark").addClass("btn-outline-light");
            alert(`Removed: ${title}`);
        }

        localStorage.setItem("guideBookmarks", JSON.stringify(bookmarks));
        updateGuideBookmarks();
    });

    function updateGuideBookmarks() {
        let bookmarks = JSON.parse(localStorage.getItem("guideBookmarks")) || [];
        $("#saved-guides-count").text(bookmarks.length);

        $(".save-guide-btn").each(function() {
            let id = $(this).data("id");
            if (bookmarks.some(item => item.id === id)) {
                $(this).removeClass("btn-outline-light").addClass("btn-warning text-dark");
            }
        });
    }

    // Filter Buttons
    $(".guide-filter-btn").click(function() {
        let category = $(this).data("category");
        $(".guide-filter-btn").removeClass("active");
        $(`.guide-filter-btn[data-category="${category}"]`).addClass("active");

        sessionStorage.setItem("lastActiveCategory", category);
        checkActiveSession();

        if (category === "all") {
            $(".guide-item-card").fadeIn();
        } else {
            $(".guide-item-card").each(function() {
                $(this).toggle($(this).data("game") === category);
            });
        }
    });

    function checkActiveSession() {
        let activeCat = sessionStorage.getItem("lastActiveCategory");
        if (activeCat) {
            $("#session-info-text").html(`Active Filter Session: <strong>${activeCat.toUpperCase()}</strong>`);
            $("#guide-session-alert").removeClass("d-none");
        }
    }


    // ============================
    // 4. DYNAMIC MODAL POPULATOR 
    // ============================
    $(document).on("click", ".view-guide-btn", function() {
        let key = $(this).data("gamekey");
        let data = gameGuidesData[key];

        if (!data) return;

        $("#guideModalTitle").text(data.title);

        let rolesHtml = '<h6 class="text-warning fw-bold mb-2"><i class="fa-solid fa-users me-2"></i>Player Roles</h6><ul class="list-group list-group-flush mb-4">';
        data.roles.forEach(role => {
            rolesHtml += `
                <li class="list-group-item bg-dark text-light border-secondary">
                    <strong class="text-warning">${role.title}:</strong> ${role.desc}
                </li>`;
        });
        rolesHtml += '</ul>';

        let tacticsHtml = '<h6 class="text-warning fw-bold mb-2"><i class="fa-solid fa-list-check me-2"></i>Step-by-Step Tactics</h6><div class="list-group mb-2">';
        data.tactics.forEach(tactic => {
            tacticsHtml += `
                <div class="list-group-item bg-dark text-light border-secondary">
                    <span class="badge bg-warning text-dark me-2">${tactic.step}</span>
                    <p class="mb-0 mt-1 small">${tactic.detail}</p>
                </div>`;
        });
        tacticsHtml += '</div>';

        $("#guideModalContent").html(rolesHtml + tacticsHtml);
    });


    // =========================
    // 5. LIVE GAME PATCH NOTES 
    // =========================
    function fetchPatchNotes() {
        const patchData = [
            { game: 'VALORANT', color: 'danger', title: 'Patch 8.11 Notes', body: 'Iso shield updates, Duelist rebalancing, and Abyss map rotation additions.' },
            { game: 'PUBG', color: 'warning', title: 'Update 30.1 Notes', body: 'Rondo map adjustments, Beryl M762 recoil tuning, and tactical gear balance.' },
            { game: 'HOK', color: 'info', title: 'Season 2 Update', body: 'New hero release, farm lane balancing, and recommended Arcana page presets.' },
            { game: 'CS2 / CS:GO', color: 'success', title: 'Sub-tick & Economy Fixes', body: 'Mirage A-site smoke fixes, CT loss bonus adjustments, and spray pattern improvements.' }
        ];

        let html = '';
        patchData.forEach(item => {
            html += `
                <div class="col-md-6 col-lg-3">
                    <div class="card bg-dark text-light border-secondary h-100">
                        <div class="card-body">
                            <span class="badge bg-${item.color} text-dark fw-bold mb-2">${item.game}</span>
                            <h6 class="card-title fw-bold">${item.title}</h6>
                            <p class="card-text text-secondary small">${item.body}</p>
                        </div>
                    </div>
                </div>`;
        });
        $('#patch-api-container').html(html);
    }

    fetchPatchNotes();
    $('#fetch-patch-btn').click(fetchPatchNotes);

    // Clear Storage
    $("#clear-guide-storage").click(function() {
        if (confirm("Reset saved bookmarks and cookies?")) {
            localStorage.removeItem("guideBookmarks");
            sessionStorage.removeItem("lastActiveCategory");
            setGuideCookie("guideConsent", "", -1);
            location.reload();
        }
    });
});