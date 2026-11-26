// CampusRadar - Frontend Controller & Smart Matching Logic

// --- SMART MATCHING ALGORITHM (Client-Side) ---
function findMatches(targetItem, allItems) {
    const oppositeType = targetItem.type === 'LOST' ? 'FOUND' : 'LOST';
    const candidates = allItems.filter(i => i.type === oppositeType && i.id !== targetItem.id);

    function tokenize(text) {
        if (!text) return new Set();
        const words = text.toLowerCase().match(/\b[a-z0-9]{3,}\b/g) || [];
        const stopwords = new Set(['the', 'and', 'with', 'for', 'this', 'that', 'near', 'from', 'have', 'has', 'floor', 'room']);
        return new Set(words.filter(w => !stopwords.has(w)));
    }

    const targetTokens = tokenize(targetItem.title + " " + targetItem.description);
    const targetLocTokens = tokenize(targetItem.location);

    const matches = [];
    candidates.forEach(cand => {
        let score = 0;
        const reasons = [];

        // 1. Category match
        if (cand.category.toLowerCase() === targetItem.category.toLowerCase()) {
            score += 40;
            reasons.push(`Matching category: ${cand.category}`);
        }

        // 2. Location match
        const candLocTokens = tokenize(cand.location);
        const locOverlap = [...targetLocTokens].filter(x => candLocTokens.has(x));
        if (locOverlap.length > 0) {
            score += 25;
            reasons.push(`Nearby location (${locOverlap.join(', ')})`);
        }

        // 3. Keyword match
        const candTokens = tokenize(cand.title + " " + cand.description);
        const wordOverlap = [...targetTokens].filter(x => candTokens.has(x));
        if (wordOverlap.length > 0) {
            score += Math.min(wordOverlap.length * 15, 35);
            reasons.push(`Keywords matched: ${wordOverlap.slice(0, 3).join(', ')}`);
        }

        if (score >= 35) {
            matches.push({
                item: cand,
                score: Math.min(score, 98),
                reasons: reasons
            });
        }
    });

    matches.sort((a, b) => b.score - a.score);
    return matches;
}

// --- ITEM MODAL VIEW ---
function showItemModal(itemId) {
    const items = getItems();
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    const modalTitle = document.getElementById('itemModalTitle');
    const modalBody = document.getElementById('itemModalBody');

    const matches = findMatches(item, items);
    let matchSectionHtml = '';

    if (matches.length > 0) {
        matchSectionHtml = `
            <div class="mt-4 p-3 bg-warning bg-opacity-10 border border-warning rounded-3">
                <div class="d-flex align-items-center justify-content-between mb-2">
                    <h6 class="fw-bold text-dark mb-0"><i class="fa-solid fa-wand-magic-sparkles text-warning me-2"></i>Smart Match Found (${matches.length})</h6>
                    <span class="badge bg-warning text-dark">${matches[0].score}% Match</span>
                </div>
                <p class="small text-muted mb-2">Our matching algorithm detected an opposite report that closely resembles this item:</p>
                <div class="bg-white p-2 rounded border">
                    <span class="badge ${matches[0].item.type === 'LOST' ? 'bg-danger' : 'bg-success'} mb-1">${matches[0].item.type}</span>
                    <strong class="d-block text-dark">${matches[0].item.title}</strong>
                    <small class="text-muted d-block mb-1"><i class="fa-solid fa-location-dot text-danger me-1"></i>${matches[0].item.location}</small>
                    <div class="small text-secondary"><strong>Why it matches:</strong> ${matches[0].reasons.join(' • ')}</div>
                </div>
            </div>
        `;
    }

    let securityQuestionHtml = '';
    if (item.type === 'FOUND' && item.securityQuestion) {
        securityQuestionHtml = `
            <div class="alert alert-info py-2 px-3 mt-3 mb-0 small">
                <strong><i class="fa-solid fa-shield-halved me-1"></i> Owner Verification Question:</strong><br>
                "${item.securityQuestion}"
                <div class="text-muted mt-1">If this is yours, contact the finder and provide the correct answer.</div>
            </div>
        `;
    }

    modalTitle.innerHTML = `
        <span class="badge ${item.type === 'LOST' ? 'bg-danger' : 'bg-success'} me-2">${item.type}</span>
        ${item.title}
    `;

    modalBody.innerHTML = `
        <div class="row g-3">
            <div class="col-md-5">
                <img src="${item.image || 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80'}" class="img-fluid rounded-3 shadow-sm w-100" style="max-height: 250px; object-fit: cover;" alt="${item.title}">
                <div class="mt-3 p-2 bg-light rounded text-center">
                    <span class="badge bg-primary me-1">${item.category}</span>
                    <span class="badge bg-secondary">${item.status}</span>
                </div>
            </div>
            <div class="col-md-7">
                <h6 class="fw-bold text-dark mb-1">Details:</h6>
                <p class="small text-secondary mb-3">${item.description}</p>
                
                <div class="small mb-1"><i class="fa-solid fa-location-dot text-danger me-2"></i><strong>Location:</strong> ${item.location}</div>
                <div class="small mb-1"><i class="fa-regular fa-calendar text-primary me-2"></i><strong>Date:</strong> ${item.date}</div>
                <div class="small mb-3"><i class="fa-solid fa-user me-2 text-secondary"></i><strong>Contact:</strong> ${item.contactName} (${item.contactInfo})</div>

                ${securityQuestionHtml}
                ${matchSectionHtml}
            </div>
        </div>
    `;

    const modal = new bootstrap.Modal(document.getElementById('itemDetailModal'));
    modal.show();
}

// --- RSVP HANDLER ---
function handleRsvp(eventId) {
    const studentName = prompt("Enter your Name for RSVP:");
    if (!studentName || !studentName.trim()) return;

    const studentRoll = prompt("Enter your Roll Number / Student ID:");
    if (!studentRoll || !studentRoll.trim()) return;

    const events = getEvents();
    const ev = events.find(e => e.id === eventId);
    if (ev) {
        ev.rsvps = (ev.rsvps || 0) + 1;
        saveEvents(events);
        alert(`Success! ${studentName}, your spot for "${ev.title}" has been reserved.`);
        
        // Update DOM if on events page or index
        const countSpan = document.getElementById(`rsvp-count-${eventId}`);
        if (countSpan) countSpan.textContent = `${ev.rsvps} Registered`;
        const btn = document.getElementById(`rsvp-btn-${eventId}`);
        if (btn) {
            btn.classList.remove('btn-primary');
            btn.classList.add('btn-success');
            btn.innerHTML = '<i class="fa-solid fa-check me-1"></i> Registered!';
        }
    }
}

// Reset sample data helper
function resetCampusData() {
    if (confirm("Reset website data back to initial sample items and events?")) {
        localStorage.removeItem('campus_items');
        localStorage.removeItem('campus_events');
        location.reload();
    }
}
