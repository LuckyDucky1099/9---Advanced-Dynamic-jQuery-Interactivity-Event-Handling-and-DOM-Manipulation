// ============================================================
// HW9 — jQuery Interactivity, Event Handling, DOM Manipulation
// ============================================================

// ── Greeting ────────────────────────────────────────────────
const userName = "Brenden";

function showGreeting(name) {
  const hour = new Date().getHours();
  let timeGreeting;
  if (hour < 12) {
    timeGreeting = "Good Morning";
  } else if (hour < 18) {
    timeGreeting = "Good Afternoon";
  } else {
    timeGreeting = "Good Evening";
  }
  return timeGreeting + "! My name is " + name + "! Welcome to my portfolio!";
}

// ── Step 4 (HW8): Resume Download Tracker ───────────────────
let downloadCount = 0;

function incrementDownload() {
  downloadCount++;
  const badge = document.getElementById('download-count-badge');
  if (badge) {
    badge.textContent = downloadCount + (downloadCount === 1 ? ' download' : ' downloads');
  }
}

// ── Step 2: Navigation Menu Array + jQuery Render ───────────
const navItems = [
  { label: "Summary",   href: "#summary"   },
  { label: "Education", href: "#education" },
  { label: "Experience",href: "#experience"},
  { label: "Skills",    href: "#skills"    },
  { label: "Projects",  href: "#projects"  },
  { label: "Contact",   href: "#contact"   }
];

function renderNav() {
  const $list = $('#nav-links-list');
  $list.empty();

  for (let i = 0; i < navItems.length; i++) {
    const $li = $('<li>').addClass('nav-item');
    const $a  = $('<a>')
      .addClass('nav-link')
      .attr('href', navItems[i].href)
      .text(navItems[i].label);

    // Step 2: smooth scroll via jQuery animate()
    $a.on('click', function (e) {
      e.preventDefault();
      const targetId = $(this).attr('href');
      const $target  = $(targetId);
      if ($target.length) {
        $('html, body').animate(
          { scrollTop: $target.offset().top - 130 },
          600
        );
      }
      // Collapse mobile nav
      $('#navContent').collapse('hide');
    });

    $li.append($a);
    $list.append($li);
  }
}

// ── Step 1: Skills Array + jQuery Add / Edit / Remove ───────
let skills = ["HTML & CSS", "JavaScript", "Cybersecurity"];

function renderSkills() {
  const $list = $('#skills-list');
  $list.empty();

  for (let i = 0; i < skills.length; i++) {
    const $col = $('<div>').addClass('col-md-4');
    $col.html(`
      <div class="card shadow-sm text-center p-3 skill-card" data-index="${i}">
        <div class="card-body">
          <h5 class="card-title skill-name">${escapeHtml(skills[i])}</h5>
          <div class="mt-2 d-flex justify-content-center gap-2">
            <button class="btn btn-sm btn-outline-primary edit-skill-btn">✏️ Edit</button>
            <button class="btn btn-sm btn-outline-danger remove-skill-btn">🗑️ Remove</button>
          </div>
        </div>
      </div>`);

    // Fade in animation (Step 1)
    $col.hide();
    $list.append($col);
    $col.fadeIn(400);
  }
}

function addSkill() {
  const $input   = $('#skill-input');
  const $errorEl = $('#skill-error');
  const newSkill = $input.val().trim();

  if (newSkill === '') {
    $errorEl.text('Please enter a skill name.').show();
    return;
  }

  const isDuplicate = skills.some(s => s.toLowerCase() === newSkill.toLowerCase());
  if (isDuplicate) {
    $errorEl.text('That skill is already in the list!').show();
    return;
  }

  $errorEl.hide();
  skills.push(newSkill);
  $input.val('');

  // Render only the new card with fade-in
  const i = skills.length - 1;
  const $col = $('<div>').addClass('col-md-4');
  $col.html(`
    <div class="card shadow-sm text-center p-3 skill-card" data-index="${i}">
      <div class="card-body">
        <h5 class="card-title skill-name">${escapeHtml(skills[i])}</h5>
        <div class="mt-2 d-flex justify-content-center gap-2">
          <button class="btn btn-sm btn-outline-primary edit-skill-btn">✏️ Edit</button>
          <button class="btn btn-sm btn-outline-danger remove-skill-btn">🗑️ Remove</button>
        </div>
      </div>
    </div>`);
  $col.hide();
  $('#skills-list').append($col);
  $col.fadeIn(400);
}

// Edit skill — inline replacement
$(document).on('click', '.edit-skill-btn', function () {
  const $card  = $(this).closest('.skill-card');
  const idx    = parseInt($card.data('index'));
  const current = skills[idx];

  const $body = $card.find('.card-body');
  $body.html(`
    <input type="text" class="form-control form-control-sm mb-2 edit-input" value="${escapeHtml(current)}">
    <div class="d-flex justify-content-center gap-2">
      <button class="btn btn-sm btn-success save-edit-btn">💾 Save</button>
      <button class="btn btn-sm btn-secondary cancel-edit-btn">Cancel</button>
    </div>`);
});

$(document).on('click', '.save-edit-btn', function () {
  const $card  = $(this).closest('.skill-card');
  const idx    = parseInt($card.data('index'));
  const updated = $card.find('.edit-input').val().trim();

  if (updated === '') return;

  const isDuplicate = skills.some((s, i) => s.toLowerCase() === updated.toLowerCase() && i !== idx);
  if (isDuplicate) {
    alert('That skill already exists!');
    return;
  }

  skills[idx] = updated;
  renderSkills();
});

$(document).on('click', '.cancel-edit-btn', function () {
  renderSkills();
});

// Remove skill with slideUp animation
$(document).on('click', '.remove-skill-btn', function () {
  const $col = $(this).closest('.col-md-4');
  const idx  = parseInt($(this).closest('.skill-card').data('index'));
  $col.slideUp(300, function () {
    skills.splice(idx, 1);
    renderSkills();
  });
});

// ── Bonus: Skill Search Filter ───────────────────────────────
$('#skill-search').on('input', function () {
  const query = $(this).val().toLowerCase().trim();
  $('#skills-list .col-md-4').each(function () {
    const name = $(this).find('.skill-name').text().toLowerCase();
    if (name.includes(query)) {
      $(this).fadeIn(200);
    } else {
      $(this).fadeOut(200);
    }
  });
});

// ── Step 3: Projects Array with Images + Sort by Deadline ───
const projects = [
  {
    title: "Portfolio Website",
    description: "Personal website built using HTML, CSS, Bootstrap, and JavaScript with dynamic features.",
    deadline: new Date("2025-12-01"),
    imageURL: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&q=80"
  },
  {
    title: "Code Deobfuscation",
    description: "Cybersecurity project from ASU summer internship focused on improving code readability using algorithm design.",
    deadline: new Date("2024-07-31"),
    imageURL: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&q=80"
  },
  {
    title: "Network Vulnerability Scanner",
    description: "A Python-based tool that scans a local network for open ports and flags common vulnerabilities using NMAP integration.",
    deadline: new Date("2026-08-15"),
    imageURL: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&q=80"
  }
];

function getProjectStatus(deadline) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const d = new Date(deadline);
  d.setHours(0, 0, 0, 0);
  return d > today
    ? { label: "Ongoing",   badgeClass: "bg-warning text-dark" }
    : { label: "Completed", badgeClass: "bg-success" };
}

function daysUntilDeadline(deadline) {
  return Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24));
}

function renderProjects() {
  const $container = $('#projects-list');
  $container.empty();

  for (let i = 0; i < projects.length; i++) {
    const p      = projects[i];
    const status = getProjectStatus(p.deadline);
    const days   = daysUntilDeadline(p.deadline);
    const isOngoing = status.label === "Ongoing";
    const dateStr   = p.deadline.toISOString().split('T')[0];

    const deadlineHtml = isOngoing
      ? `<p class="card-text text-muted small">📅 Deadline: ${dateStr}</p>
         <p class="card-text"><span class="badge bg-primary">${days} days remaining</span></p>`
      : `<p class="card-text text-muted small">✅ Completed: ${dateStr}</p>`;

    const extraBtn = (p.title === "Portfolio Website")
      ? `<button class="btn btn-outline-primary btn-sm mt-2" data-bs-toggle="modal" data-bs-target="#projectModal">Learn More</button>`
      : '';

    const $col = $('<div>').addClass('col-md-6');
    $col.html(`
      <div class="card shadow-lg ${isOngoing ? 'border-warning' : ''}">
        <img src="${p.imageURL}" class="card-img-top project-img" alt="${escapeHtml(p.title)}" onerror="this.style.display='none'">
        <div class="card-body text-center">
          <span class="badge ${status.badgeClass} mb-2">${status.label}</span>
          <h5 class="card-title">${escapeHtml(p.title)}</h5>
          <p class="card-text">${escapeHtml(p.description)}</p>
          ${deadlineHtml}
          ${extraBtn}
        </div>
      </div>`);
    $container.append($col);
  }
}

// Step 3: Sort buttons
$('#sort-asc-btn').on('click', function () {
  projects.sort((a, b) => a.deadline - b.deadline);
  renderProjects();
  $(this).addClass('btn-secondary').removeClass('btn-outline-secondary');
  $('#sort-desc-btn').addClass('btn-outline-secondary').removeClass('btn-secondary');
});

$('#sort-desc-btn').on('click', function () {
  projects.sort((a, b) => b.deadline - a.deadline);
  renderProjects();
  $(this).addClass('btn-secondary').removeClass('btn-outline-secondary');
  $('#sort-asc-btn').addClass('btn-outline-secondary').removeClass('btn-secondary');
});

// ── Step 5: Dynamically Build Education & Experience Tables ──
const educationData = [
  { institution: "Northern Arizona University", role: "B.S. Cybersecurity Student", start: "09/2025", end: "Present" },
  { institution: "Arizona State University",    role: "Summer Research Internship",  start: "05/2024", end: "08/2024" },
  { institution: "Corona Del Sol High School",  role: "High School Diploma (GPA 3.4)", start: "08/2021", end: "05/2025" }
];

const experienceData = [
  { company: "ASU Cybersecurity Internship", role: "Research Intern",    start: "05/2024", end: "07/2024" },
  { company: "Salad and Go",                 role: "Team Member",        start: "05/2023", end: "08/2023" },
  { company: "Dog Walking Business",         role: "Owner / Operator",   start: "11/2022", end: "02/2023" }
];

function buildTable(data, columns, containerId) {
  const $container = $('#' + containerId);
  if (!$container.length) return;

  const $table = $('<table>').addClass('table table-striped table-bordered text-center');

  const $thead = $('<thead>').addClass('table-dark');
  const $headerRow = $('<tr>');
  columns.forEach(col => $headerRow.append($('<th>').text(col.label)));
  $thead.append($headerRow);
  $table.append($thead);

  const $tbody = $('<tbody>');
  data.forEach(entry => {
    const $tr = $('<tr>');
    columns.forEach(col => $tr.append($('<td>').text(entry[col.key])));
    $tbody.append($tr);
  });
  $table.append($tbody);
  $container.append($table);
}

// ── Dark / Light Theme Toggle ────────────────────────────────
let isDarkMode = false;

function toggleTheme() {
  isDarkMode = !isDarkMode;
  const $btn = $('#theme-toggle');
  if (isDarkMode) {
    $('body').addClass('dark-mode');
    $btn.text('☀️').attr('title', 'Switch to light mode');
  } else {
    $('body').removeClass('dark-mode');
    $btn.text('🌙').attr('title', 'Switch to dark mode');
  }
}

// ── Font Size & Background Color Customizer ──────────────────
function applyFontSize(size) {
  $('body').css('font-size', size + 'px');
  $('#font-size-display').text(size + 'px');
}

function applyBgColor(color) {
  $('body').css('background-color', color);
}

function resetStyles() {
  $('body').css({ 'font-size': '', 'background-color': '' });
  $('#font-size-input').val(16);
  $('#bg-color-input').val('#73b0ec');
  $('#font-size-display').text('16px');
}

// ── Utility ─────────────────────────────────────────────────
function escapeHtml(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

// ── DOMContentLoaded: Wire Everything Up ─────────────────────
$(document).ready(function () {

  // Greeting
  const $greetingEl = $('#greeting-text');
  if ($greetingEl.length) $greetingEl.text(showGreeting(userName));

  // Step 2: Render nav via jQuery
  renderNav();

  // Step 1: Render skills
  renderSkills();

  // Step 3: Render projects
  renderProjects();

  // Build tables (Step 5 HW8)
  buildTable(educationData,
    [
      { label: "Institution / Company", key: "institution" },
      { label: "Role / Degree",         key: "role"        },
      { label: "Start",                 key: "start"       },
      { label: "End",                   key: "end"         }
    ],
    'education-table-container'
  );

  buildTable(experienceData,
    [
      { label: "Company",      key: "company" },
      { label: "Role / Title", key: "role"    },
      { label: "Start",        key: "start"   },
      { label: "End",          key: "end"     }
    ],
    'experience-table-container'
  );

  // Step 1: Add skill button
  $('#add-skill-btn').on('click', addSkill);

  // Step 4: Keyboard events on skill input
  $('#skill-input').on('keydown', function (e) {
    if (e.key === 'Enter') {
      addSkill();                     // Enter → add skill
    } else if (e.key === 'Escape') {
      $(this).val('');                // Escape → clear input
      $('#skill-search').val('');     // also clear search
      renderSkills();                 // show all skills again
      $('#skill-error').hide();
    }
  });

  // Step 4: Escape also clears skill search field
  $('#skill-search').on('keydown', function (e) {
    if (e.key === 'Escape') {
      $(this).val('');
      renderSkills();
    }
  });

  // HW8 Resume download tracker
  $('#resume-btn').on('click', incrementDownload);

  // Theme toggle
  $('#theme-toggle').on('click', toggleTheme);

  // Font size range
  $('#font-size-input').on('input', function () {
    applyFontSize($(this).val());
  });

  // Background color picker
  $('#bg-color-input').on('input', function () {
    applyBgColor($(this).val());
  });

  // Reset styles
  $('#reset-styles-btn').on('click', resetStyles);

  console.log('HW9 portfolio loaded successfully!');
});

