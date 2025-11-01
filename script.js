// This function must be in the global scope to be callable from onclick attributes
function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', () => {
  let activeSection = 'hero';
  const navButtons = document.querySelectorAll('nav button');

  const handleScroll = () => {
    const sections = ['hero', 'about', 'experience', 'education', 'projects', 'skills'];
    let currentSection = activeSection;

    // Find the current section
    for (const id of sections) {
      const element = document.getElementById(id);
      if (element) {
        const rect = element.getBoundingClientRect();
        // Check if section is in the "active" area (100px from top)
        if (rect.top <= 100 && rect.bottom >= 100) {
          currentSection = id;
          break;
        }
      }
    }

    // If section changed, update nav
    if (currentSection !== activeSection) {
      activeSection = currentSection;

      // Update navigation button styles
      navButtons.forEach(btn => {
        // Extract section 'id' from the onclick attribute
        const btnSectionId = btn.getAttribute('onclick').match(/'([^']+)'/)[1];
        
        if (btnSectionId === activeSection) {
          btn.classList.add('text-blue-400');
          btn.classList.remove('text-slate-300');
        } else {
          btn.classList.remove('text-blue-400');
          btn.classList.add('text-slate-300');
        }
      });
    }
  };

  // Listen for scroll events
  window.addEventListener('scroll', handleScroll);

  // Initial call to render all lucide icons
  lucide.createIcons();
});