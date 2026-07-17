document.addEventListener('DOMContentLoaded', () => {
    // Example: Load dashboard stats
    fetch('/api/dashboard/stats')
        .then(response => response.json())
        .then(data => {
            const statsDiv = document.getElementById('dashboard-stats');
            if (statsDiv) {
                statsDiv.innerHTML = `<ul class="list-group">
                    <li class="list-group-item">Total Employees: ${data.totalEmployees}</li>
                    <li class="list-group-item">Active Projects: ${data.activeProjects}</li>
                    <li class="list-group-item">Pending Leaves: ${data.pendingLeaves}</li>
                    <li class="list-group-item">Today's Attendance: ${data.todayAttendance}</li>
                </ul>`;
            }
        })
        .catch(err => console.error('Failed to load dashboard stats', err));

    // Add event listeners for navigation links
    const navLinks = document.querySelectorAll('.nav-link[data-section]');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('data-section');
            loadSection(section);
        });
    });
});

function loadSection(section) {
    const container = document.getElementById('content');
    if (!container) return;
    // Simple client‑side routing – replace with proper SPA framework if needed
    fetch(`/pages/${section}.html`)
        .then(res => res.text())
        .then(html => {
            container.innerHTML = html;
            // After loading, you may initialize module‑specific scripts here
        })
        .catch(err => console.error('Failed to load section', section, err));
}
