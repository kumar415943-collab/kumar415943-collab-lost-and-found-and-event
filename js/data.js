// CampusRadar - Initial Seed Data & LocalStorage Management
const DEFAULT_ITEMS = [
    {
        id: 1,
        type: "LOST",
        title: "Black Dell Laptop Charger 65W",
        category: "Electronics",
        location: "Central Library 2nd Floor",
        date: "2026-11-25",
        description: "Type-C 65W original Dell charger with a small piece of blue tape near the jack. Left on study table 4.",
        contactName: "Aarav Sharma",
        contactInfo: "aarav.sharma@college.edu",
        image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80",
        status: "OPEN"
    },
    {
        id: 2,
        type: "FOUND",
        title: "Dell 65W Type-C Charger",
        category: "Electronics",
        location: "Central Library Reading Room",
        date: "2026-11-25",
        description: "Found on the window desk after closing hours. Black color with slight tape mark on cable.",
        contactName: "Mr. Ramesh (Library Desk)",
        contactInfo: "library@college.edu",
        securityQuestion: "What is attached to the wire near the jack?",
        image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80",
        status: "OPEN"
    },
    {
        id: 3,
        type: "LOST",
        title: "Brown Leather Fossil Wallet",
        category: "Bags & Wallets",
        location: "College Canteen Block",
        date: "2026-11-24",
        description: "Brown bi-fold wallet containing student ID card and hostel room key. Very important!",
        contactName: "Priya Verma",
        contactInfo: "priya.v@college.edu",
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80",
        status: "OPEN"
    },
    {
        id: 4,
        type: "FOUND",
        title: "Student Identity Card - CSE Department",
        category: "ID & Cards",
        location: "Auditorium Main Gate",
        date: "2026-11-26",
        description: "Found blue lanyard college ID card lying near row 12 entrance.",
        contactName: "Student Security Office",
        contactInfo: "security@college.edu",
        securityQuestion: "What is the roll number and student name printed on it?",
        image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80",
        status: "OPEN"
    },
    {
        id: 5,
        type: "FOUND",
        title: "Bike Keys with Red Honda Keychain",
        category: "Keys",
        location: "Student Parking Lot B",
        date: "2026-11-26",
        description: "Pair of two motorcycle keys with a red silicone Honda logo keychain.",
        contactName: "Guard Deshmukh",
        contactInfo: "parking@college.edu",
        securityQuestion: "What additional mini ring or charm is attached?",
        image: "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=600&q=80",
        status: "OPEN"
    },
    {
        id: 6,
        type: "LOST",
        title: "Scientific Calculator Casio fx-991EX",
        category: "Books & Stationery",
        location: "Maths Lecture Hall 102",
        date: "2026-11-23",
        description: "Black and white Casio Classwiz calculator with initials 'VK' engraved on back cover.",
        contactName: "Vikram Kumar",
        contactInfo: "vikram.k@college.edu",
        image: "https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=600&q=80",
        status: "OPEN"
    }
];

const DEFAULT_EVENTS = [
    {
        id: 1,
        title: "Annual Hackathon 2026",
        organizer: "Coding & Innovation Club",
        category: "Technical",
        date: "2026-12-05",
        time: "09:00 AM - 09:00 PM",
        venue: "Computer Center Labs 1-4",
        description: "A 24-hour sprint to build AI, Web, and IoT solutions for real campus problems. Cash prizes, certificates, and free pizza!",
        rsvps: 64,
        image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        title: "Acoustic Night & Open Mic",
        organizer: "Music & Cultural Society",
        category: "Cultural",
        date: "2026-12-02",
        time: "05:30 PM - 08:30 PM",
        venue: "Amphitheatre Ground",
        description: "Relax after midterms! Student musical performances, poetry slams, and acoustic band covers under the stars.",
        rsvps: 120,
        image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        title: "Inter-Branch Cricket Championship",
        organizer: "College Sports Board",
        category: "Sports",
        date: "2026-12-08",
        time: "08:00 AM - 05:00 PM",
        venue: "Main Cricket Stadium",
        description: "CSE vs ECE, ME vs Civil! Come support your branch teams in the annual knockout tournament.",
        rsvps: 85,
        image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        title: "Hands-on Git & Web Dev Workshop",
        organizer: "Google Developer Student Club",
        category: "Workshop",
        date: "2026-11-30",
        time: "03:00 PM - 05:30 PM",
        venue: "Seminar Hall Block B",
        description: "Beginner-friendly session for 1st & 2nd year students. Learn Git, GitHub Pages deployment, and HTML/CSS essentials.",
        rsvps: 92,
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
    }
];

// Helper functions for localStorage
function getItems() {
    const data = localStorage.getItem('campus_items');
    if (!data) {
        localStorage.setItem('campus_items', JSON.stringify(DEFAULT_ITEMS));
        return DEFAULT_ITEMS;
    }
    try {
        return JSON.parse(data);
    } catch (e) {
        return DEFAULT_ITEMS;
    }
}

function saveItems(items) {
    localStorage.setItem('campus_items', JSON.stringify(items));
}

function getEvents() {
    const data = localStorage.getItem('campus_events');
    if (!data) {
        localStorage.setItem('campus_events', JSON.stringify(DEFAULT_EVENTS));
        return DEFAULT_EVENTS;
    }
    try {
        return JSON.parse(data);
    } catch (e) {
        return DEFAULT_EVENTS;
    }
}

function saveEvents(events) {
    localStorage.setItem('campus_events', JSON.stringify(events));
}
