import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  try {
    await page.goto('http://localhost:4000/en/how-it-works/', { timeout: 15000 });
    
    // Get How it works section specifically
    const howItWorksInfo = await page.evaluate(() => {
      // Find the How it works section
      const sections = document.querySelectorAll('section');
      let howItWorksSection = null;
      
      for (const section of sections) {
        const heading = section.querySelector('h2, h3');
        if (heading && heading.textContent.includes('How It Works')) {
          howItWorksSection = section;
          break;
        }
      }
      
      if (!howItWorksSection) return null;
      
      const getDetailedStyles = (el) => {
        const computed = window.getComputedStyle(el);
        return {
          className: el.className,
          tagName: el.tagName,
          background: computed.background,
          backgroundImage: computed.backgroundImage,
          filter: computed.filter,
          opacity: computed.opacity,
          position: computed.position,
          borderRadius: computed.borderRadius,
          transform: computed.transform,
          boxShadow: computed.boxShadow
        };
      };
      
      // Get all decorative elements in this section
      const decorativeElements = howItWorksSection.querySelectorAll('div[class*="blur"], div[class*="gradient"], div[class*="bg-"], div[class*="rounded"]');
      const stepCards = howItWorksSection.querySelectorAll('.grid > div');
      
      return {
        section: getDetailedStyles(howItWorksSection),
        decorativeElements: Array.from(decorativeElements).slice(0, 10).map(getDetailedStyles),
        stepCards: Array.from(stepCards).slice(0, 6).map(getDetailedStyles)
      };
    });
    
    console.log(JSON.stringify(howItWorksInfo, null, 2));
    
    // Also check footer colors
    const footerInfo = await page.evaluate(() => {
      const footer = document.querySelector('footer');
      if (!footer) return null;
      
      const getStyles = (el) => {
        const computed = window.getComputedStyle(el);
        return {
          className: el.className,
          background: computed.background,
          color: computed.color,
          textContent: el.textContent.slice(0, 100)
        };
      };
      
      const footerElements = footer.querySelectorAll('*');
      return {
        footer: getStyles(footer),
        elements: Array.from(footerElements).slice(0, 15).map(getStyles)
      };
    });
    
    console.log('\n=== FOOTER INFO ===');
    console.log(JSON.stringify(footerInfo, null, 2));
    
  } catch (error) {
    console.error('Error:', error.message);
  }
  
  await browser.close();
})();