// --- NAVIGATION ---
const navLinks = document.getElementById('nav-links');
const menuBtn = document.getElementById('menu-btn');
const calendarSection = document.getElementById("calendar-section");
html2canvas(calendarSection, { scale: 2 })

menuBtn.onclick = () => navLinks.classList.toggle('show');

document.querySelectorAll('.nav-links a').forEach(link => {
  link.onclick = (e) => {
    e.preventDefault();
    document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
    link.classList.add('active');
    showSection(link.dataset.page);
    if (window.innerWidth < 701) navLinks.classList.remove('show');
  };
});

function showSection(page) {
  ['calendar', 'about'].forEach(sec => {
    document.getElementById(`${sec}-section`).classList.toggle('hidden', sec !== page);
  });
}

// --- CALENDAR LOGIC ---
const monthYear = document.getElementById('month-year');
const calendar = document.getElementById('calendar');
const prevBtn = document.getElementById('prev-month');
const nextBtn = document.getElementById('next-month');
const eventsContent = document.getElementById('events-content');

let today = new Date();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();

// --- PRMSU EVENTS ---
const rmsuEvents = [
  { date: "2025-01-06", title: "Enrollment Period Begins" },
  { date: "2025-01-13", title: "Start of Classes (2nd Semester)" },
  { date: "2025-02-10", title: "Prelim Examinations" },
  { date: "2025-03-10", title: "Midterm Examinations" },
  { date: "2025-04-15", title: "Foundation Day" },
  { date: "2025-04-20", title: "University Intramurals" },
  { date: "2025-05-12", title: "Final Examinations (2nd Semester)" },
  { date: "2025-06-09", title: "Graduation Day" },
  { date: "2025-08-04", title: "Start of Classes (1st Semester)" },
  { date: "2025-09-08", title: "Prelim Examinations" },
  { date: "2025-10-06", title: "Midterm Examinations" },
  { date: "2025-11-24", title: "Final Examinations (1st Semester)" },
  { date: "2025-12-12", title: "Christmas Party" },
  { date: "2025-12-15", title: "Start of Christmas Break" },
  { date: "2026-01-05", title: "Enrollment Period Begins" },
  { date: "2026-01-12", title: "Start of Classes (2nd Semester)" },
  { date: "2026-02-09", title: "Prelim Examinations" },
  { date: "2026-03-09", title: "Midterm Examinations" },
  { date: "2026-04-15", title: "Foundation Day" },
  { date: "2026-04-20", title: "University Intramurals" },
  { date: "2026-05-11", title: "Final Examinations (2nd Semester)" },
  { date: "2026-06-08", title: "Graduation Day" }
];

let events = [...rmsuEvents];

// --- CALENDAR RENDERING ---
function renderCalendar() {
  calendar.innerHTML = '';
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const daysOfWeek = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

  // Header row
  daysOfWeek.forEach(d => {
    const hd = document.createElement('div');
    hd.textContent = d;
    hd.className = 'calendar-header-day';
    calendar.appendChild(hd);
  });

  // Empty slots
  for(let i = 0; i < firstDay; i++) {
    const empty = document.createElement('div');
    empty.className = 'calendar-day';
    empty.style.background = 'none';
    calendar.appendChild(empty);
  }

  // Days
  for(let day = 1; day <= daysInMonth; day++) {
    const dateStr = formatDate(new Date(currentYear, currentMonth, day));
    const dayDiv = document.createElement('div');
    dayDiv.className = 'calendar-day';

    if (dateStr === formatDate(today)) dayDiv.classList.add('today');

    const dayLabel = document.createElement('div');
    dayLabel.textContent = day;
    dayDiv.appendChild(dayLabel);

    const dayEvents = events.filter(ev => ev.date === dateStr);
    if (dayEvents.length > 0) {
      const dot = document.createElement('span');
      dot.className = 'event-dot';
      dayLabel.appendChild(dot);

      const evDiv = document.createElement('div');
      evDiv.className = 'day-events';
      evDiv.textContent = dayEvents.map(e => e.title).join(', ');
      evDiv.title = dayEvents.map(e => e.title).join(' | ');
      dayDiv.appendChild(evDiv);
    }
    calendar.appendChild(dayDiv);
  }

  monthYear.textContent = `${getMonthName(currentMonth)} ${currentYear}`;
  renderEventsBox();
}

function renderEventsBox() {
  const monthEvents = events.filter(ev => {
    const evDate = new Date(ev.date);
    return evDate.getMonth() === currentMonth && evDate.getFullYear() === currentYear;
  });

  if (monthEvents.length === 0) {
    eventsContent.innerHTML = "<p>No events this month.</p>";
  } else {
    eventsContent.innerHTML = "<ul>" + monthEvents.map(ev =>
      `<li><strong>${ev.date}</strong> — ${ev.title}</li>`
    ).join('') + "</ul>";
  }
}

function getMonthName(m) {
  return ['January','February','March','April','May','June','July','August','September','October','November','December'][m];
}

function formatDate(d) {
  return d.toISOString().slice(0,10);
}

// --- BUTTONS ---
prevBtn.onclick = () => {
  if (currentMonth === 0) { currentMonth = 11; currentYear--; }
  else currentMonth--;
  renderCalendar();
};
nextBtn.onclick = () => {
  if (currentMonth === 11) { currentMonth = 0; currentYear++; }
  else currentMonth++;
  renderCalendar();
};

// --- EVENT MANAGEMENT ---
let editEventId = null;

document.getElementById("event-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const title = document.getElementById("event-title").value;
  const date = document.getElementById("event-date").value;

  if (editEventId === null) {
    events.push({ id: Date.now(), title, date });
  } else {
    events = events.map(ev => ev.id === editEventId ? { ...ev, title, date } : ev);
    editEventId = null;
  }

  this.reset();
  renderEventsList();
  renderCalendar();
});

function deleteEvent(id) {
  events = events.filter(ev => ev.id !== id);
  renderEventsList();
  renderCalendar();
}

function editEvent(id) {
  const ev = events.find(ev => ev.id === id);
  document.getElementById("event-id").value = ev.id;
  document.getElementById("event-title").value = ev.title;
  document.getElementById("event-date").value = ev.date;
  editEventId = id;
}

document.getElementById("search-box").addEventListener("input", function() {
  renderEventsList(this.value.toLowerCase());
});

// --- NEW: Update event count ---
function updateEventCount() {
  const count = document.querySelectorAll('#events-ul li').length;
  document.getElementById('events-count').textContent = `(${count})`;
}

function renderEventsList(search = "") {
  const ul = document.getElementById("events-ul");
  ul.innerHTML = "";

  events
    .filter(ev => ev.title.toLowerCase().includes(search))
    .forEach(ev => {
      const li = document.createElement("li");
      li.innerHTML = `
        <span><strong>${ev.title}</strong> (${ev.date})</span>
        <span>
          <button onclick="editEvent(${ev.id})">Edit</button>
          <button onclick="deleteEvent(${ev.id})">Delete</button>
        </span>
      `;
      ul.appendChild(li);
    });

  updateEventCount();
}

// --- INIT ---
renderCalendar();
document.getElementById('print-calendar').addEventListener('click', () => {
  window.print();
});
renderEventsList();
showSection('calendar');

// --- LIVE SEARCH SUGGESTIONS ---
const searchInput = document.getElementById('search-box');
const suggestionsList = document.createElement('ul');
suggestionsList.id = 'suggestions-list';
suggestionsList.className

// --- CALENDAR RENDERING ---
function renderCalendar() {
  // 🔄 Reset animation para mag-replay tuwing lilipat ng buwan
  calendar.style.animation = 'none';
  eventsContent.style.animation = 'none';
  calendar.offsetHeight; // force reflow
  calendar.style.animation = null;
  eventsContent.style.animation = null;

  calendar.innerHTML = '';
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const daysOfWeek = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

  // Header row
  daysOfWeek.forEach(d => {
    const hd = document.createElement('div');
    hd.textContent = d;
    hd.className = 'calendar-header-day';
    calendar.appendChild(hd);
  });

  // Empty slots
  for(let i = 0; i < firstDay; i++) {
    const empty = document.createElement('div');
    empty.className = 'calendar-day';
    empty.style.background = 'none';
    calendar.appendChild(empty);
  }

  // Days
  for(let day = 1; day <= daysInMonth; day++) {
    const dateStr = formatDate(new Date(currentYear, currentMonth, day));
    const dayDiv = document.createElement('div');
    dayDiv.className = 'calendar-day';

    if (dateStr === formatDate(today)) dayDiv.classList.add('today');

    const dayLabel = document.createElement('div');
    dayLabel.textContent = day;
    dayDiv.appendChild(dayLabel);

    const dayEvents = events.filter(ev => ev.date === dateStr);
    if (dayEvents.length > 0) {
      const dot = document.createElement('span');
      dot.className = 'event-dot';
      dayLabel.appendChild(dot);

      const evDiv = document.createElement('div');
      evDiv.className = 'day-events';
      evDiv.textContent = dayEvents.map(e => e.title).join(', ');
      evDiv.title = dayEvents.map(e => e.title).join(' | ');
      dayDiv.appendChild(evDiv);
    }
    calendar.appendChild(dayDiv);
  }

  monthYear.textContent = `${getMonthName(currentMonth)} ${currentYear}`;
  renderEventsBox();

// --- LIVE SEARCH SUGGESTIONS ---
const searchInput = document.getElementById('search-box');
const suggestionsList = document.createElement('ul');
suggestionsList.id = 'suggestions-list';
suggestionsList.className = 'suggestions';
searchInput.parentNode.style.position = 'relative'; // para maging reference ng absolute positioning
searchInput.parentNode.appendChild(suggestionsList);

searchInput.addEventListener('input', function() {
  const query = this.value.toLowerCase();
  suggestionsList.innerHTML = '';

  if (query.length === 0) return;

  const matches = events.filter(ev => ev.title.toLowerCase().includes(query));

  matches.forEach(ev => {
    const li = document.createElement('li');
    li.textContent = `${ev.title} (${ev.date})`;
    li.addEventListener('click', () => {
      searchInput.value = ev.title;
      suggestionsList.innerHTML = '';
      renderEventsList(ev.title.toLowerCase());
    });
    suggestionsList.appendChild(li);
  });
});
}

document.getElementById("download-pdf").addEventListener("click", () => {
  const { jsPDF } = window.jspdf;
  const calendarSection = document.getElementById("calendar-section");

  html2canvas(calendarSection, { scale: 2 }).then(canvas => {
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let position = 0;
    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);

    let heightLeft = imgHeight - pageHeight;
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save("University_Calendar.pdf");
  });
});


