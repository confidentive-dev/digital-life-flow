// DOM elements
const bubbles = document.querySelectorAll('.bubble');
const infoPanel = document.getElementById('infoPanel');
const panelTitle = document.getElementById('panelTitle');
const panelContent = document.getElementById('panelContent');
const tutorialOverlay = document.getElementById('tutorialOverlay');
const tutorialTitle = document.getElementById('tutorialTitle');
const tutorialCategory = document.getElementById('tutorialCategory');
const tutorialBody = document.getElementById('tutorialBody');

// Track current category for tutorial lookups
let currentCategory = null;

// Bubble click handlers - show info panel with learning path
bubbles.forEach(bubble => {
    bubble.addEventListener('click', () => {
        const category = bubble.dataset.category;
        const info = categoryInfo[category];
        currentCategory = category;

        panelTitle.innerHTML = info.title;

        let flowchartHTML = '';
        info.levels.forEach((level, index) => {
            flowchartHTML += `
                <div class="flow-level">
                    <div class="level-header">${level.name}</div>
                    <div class="flow-boxes">
                        ${level.boxes.map(box => `
                            <div class="flow-box" data-box-title="${box.title}" onclick="openTutorial('${box.title.replace(/'/g, "\\'")}')">
                                <div class="flow-box-title">${box.title}</div>
                                <div class="flow-box-content">${box.content}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;

            if (index < info.levels.length - 1) {
                flowchartHTML += '<div class="flow-arrow">\u2193</div>';
            }
        });

        panelContent.innerHTML = flowchartHTML;

        infoPanel.classList.add('active');
        infoPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
});

// Close info panel
function closePanel() {
    infoPanel.classList.remove('active');
    currentCategory = null;
}

// Open tutorial overlay
function openTutorial(boxTitle) {
    if (!currentCategory || !tutorials[currentCategory] || !tutorials[currentCategory][boxTitle]) {
        return;
    }

    const tutorial = tutorials[currentCategory][boxTitle];
    const categoryTitle = categoryInfo[currentCategory].title;

    tutorialTitle.textContent = boxTitle;
    tutorialCategory.textContent = categoryTitle;

    let bodyHTML = '';

    tutorial.steps.forEach(step => {
        bodyHTML += `<h4>${step.heading}</h4><p>${step.text}</p>`;
    });

    if (tutorial.tip) {
        bodyHTML += `<div class="tutorial-tip"><strong>Tip:</strong> ${tutorial.tip}</div>`;
    }

    if (tutorial.warning) {
        bodyHTML += `<div class="tutorial-warning"><strong>Warning:</strong> ${tutorial.warning}</div>`;
    }

    tutorialBody.innerHTML = bodyHTML;

    tutorialOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close tutorial overlay
function closeTutorial() {
    tutorialOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Close overlay when clicking outside the modal
tutorialOverlay.addEventListener('click', (e) => {
    if (e.target === tutorialOverlay) {
        closeTutorial();
    }
});

// Close overlay with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeTutorial();
    }
});
