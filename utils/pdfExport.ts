import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export async function exportPresentationToPDF() {
  // Show a loading indicator
  const loadingDiv = document.createElement('div');
  loadingDiv.style.position = 'fixed';
  loadingDiv.style.top = '50%';
  loadingDiv.style.left = '50%';
  loadingDiv.style.transform = 'translate(-50%, -50%)';
  loadingDiv.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
  loadingDiv.style.color = 'white';
  loadingDiv.style.padding = '20px 40px';
  loadingDiv.style.borderRadius = '10px';
  loadingDiv.style.zIndex = '10000';
  loadingDiv.style.fontSize = '20px';
  loadingDiv.innerHTML = 'Génération du PDF en cours... 0%';
  document.body.appendChild(loadingDiv);

  let pdf: jsPDF | null = null;

  try {
    // Get total number of slides
    const totalSlides = getTotalSlides();

    // Store original state
    const originalIndex = getCurrentSlideIndex();

    // Navigate through all slides and capture each one
    for (let i = 0; i < totalSlides; i++) {
      // Update loading message
      loadingDiv.innerHTML = `Génération du PDF en cours... ${Math.round(((i + 1) / totalSlides) * 100)}%`;

      // Navigate to slide i
      await navigateToSlide(i);

      // Wait for animations and rendering to complete
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Find the main content container (skip navigation and footer)
      const mainContainer = document.querySelector('.container.mx-auto') as HTMLElement;

      if (!mainContainer) {
        throw new Error('Main container not found');
      }

      // Capture the slide with higher quality settings
      const canvas = await html2canvas(mainContainer, {
        scale: 1.5,
        useCORS: true,
        logging: true,
        backgroundColor: '#f9fafb',
        width: mainContainer.scrollWidth,
        height: mainContainer.scrollHeight,
        windowWidth: window.innerWidth,
        windowHeight: window.innerHeight,
      });

      // Calculate PDF dimensions based on canvas
      const imgWidth = 297; // A4 landscape width in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      const imgData = canvas.toDataURL('image/png', 1.0);

      // Create PDF on first iteration
      if (i === 0) {
        pdf = new jsPDF({
          orientation: 'landscape',
          unit: 'mm',
          format: 'a4',
        });
      } else if (pdf) {
        pdf.addPage('a4', 'landscape');
      }

      if (pdf) {
        // Center the image on the page
        const pageHeight = 210; // A4 landscape height in mm
        const yOffset = imgHeight > pageHeight ? 0 : (pageHeight - imgHeight) / 2;
        pdf.addImage(imgData, 'PNG', 0, yOffset, imgWidth, imgHeight);
      }
    }

    // Restore original slide
    await navigateToSlide(originalIndex);

    // Save the PDF
    if (pdf) {
      pdf.save('websocket-presentation.pdf');
    } else {
      throw new Error('Failed to create PDF');
    }
  } finally {
    // Remove loading indicator
    if (document.body.contains(loadingDiv)) {
      document.body.removeChild(loadingDiv);
    }
  }
}

function getTotalSlides(): number {
  // Look for the total slides number in the navigation
  const navigationText = document.querySelector('.text-gray-600');
  if (navigationText && navigationText.textContent) {
    return parseInt(navigationText.textContent);
  }
  return 18; // Default fallback
}

function getCurrentSlideIndex(): number {
  const slideCounter = document.querySelector('.text-2xl');
  if (slideCounter) {
    return parseInt(slideCounter.textContent || '1') - 1;
  }
  return 0;
}

async function navigateToSlide(index: number): Promise<void> {
  const currentIndex = getCurrentSlideIndex();
  const diff = index - currentIndex;

  if (diff === 0) return;

  const isNext = diff > 0;
  const steps = Math.abs(diff);

  for (let i = 0; i < steps; i++) {
    // Simulate arrow key press
    const event = new KeyboardEvent('keydown', {
      key: isNext ? 'ArrowRight' : 'ArrowLeft',
      bubbles: true,
    });
    window.dispatchEvent(event);
    await new Promise(resolve => setTimeout(resolve, 100));
  }
}
