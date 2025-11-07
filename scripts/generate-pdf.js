const puppeteer = require('puppeteer');
const path = require('path');

const slides = [
  'intro',
  'motivation',
  'http-basics',
  'http-flow-demo',
  'websocket-basics',
  'websocket-flow-demo',
  'comparison',
  'polling-explanation',
  'chat-demo-http',
  'websocket-technical',
  'websocket-secure',
  'websocket-tls',
  'websocket-advanced',
  'websocket-auth',
  'websocket-pingpong',
  'use-cases',
  'when-to-use',
  'java-implementation',
  'conclusion',
];

async function generatePDF() {
  console.log('Starting PDF generation...');

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  // Set viewport to a standard presentation size
  await page.setViewport({
    width: 1920,
    height: 1080,
    deviceScaleFactor: 2
  });

  const pdfPages = [];

  // Navigate to localhost
  const baseUrl = 'http://localhost:3000';

  console.log(`Connecting to ${baseUrl}...`);

  for (let i = 0; i < slides.length; i++) {
    const slideType = slides[i];
    console.log(`Capturing slide ${i + 1}/${slides.length}: ${slideType}`);

    // Navigate to the app
    await page.goto(baseUrl, { waitUntil: 'networkidle0' });

    // Wait for the presentation to load
    await page.waitForSelector('.container', { timeout: 5000 });

    // Navigate to the correct slide by simulating arrow key presses
    for (let j = 0; j < i; j++) {
      await page.keyboard.press('ArrowRight');
      await new Promise(resolve => setTimeout(resolve, 300)); // Wait for animations
    }

    // Wait a bit more for any animations to complete
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Hide navigation and footer for cleaner export
    await page.evaluate(() => {
      const footer = document.querySelector('footer');
      const nav = document.querySelector('nav');
      if (footer) footer.style.display = 'none';
      if (nav) nav.style.display = 'none';
    });

    // Take a screenshot
    const screenshot = await page.screenshot({
      fullPage: false,
      type: 'png'
    });

    pdfPages.push(screenshot);
  }

  // Create a new page for PDF generation
  const pdfPage = await browser.newPage();
  await pdfPage.setViewport({
    width: 1920,
    height: 1080,
    deviceScaleFactor: 2
  });

  // Generate HTML with all screenshots
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { margin: 0; padding: 0; }
        .page {
          width: 1920px;
          height: 1080px;
          page-break-after: always;
          display: flex;
          align-items: center;
          justify-content: center;
          background: white;
        }
        .page:last-child { page-break-after: avoid; }
        img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
      </style>
    </head>
    <body>
      ${pdfPages.map((_, idx) => `<div class="page" id="page-${idx}"></div>`).join('')}
    </body>
    </html>
  `;

  await pdfPage.setContent(htmlContent);

  // Inject screenshots as base64 images
  for (let i = 0; i < pdfPages.length; i++) {
    const base64 = pdfPages[i].toString('base64');
    await pdfPage.evaluate((idx, base64Data) => {
      const pageDiv = document.getElementById(`page-${idx}`);
      if (pageDiv) {
        const img = document.createElement('img');
        img.src = `data:image/png;base64,${base64Data}`;
        pageDiv.appendChild(img);
      }
    }, i, base64);
  }

  // Generate PDF
  const outputPath = path.join(__dirname, '..', 'websocket-presentation.pdf');
  await pdfPage.pdf({
    path: outputPath,
    width: '1920px',
    height: '1080px',
    printBackground: true,
    preferCSSPageSize: false,
  });

  console.log(`✓ PDF generated successfully: ${outputPath}`);

  await browser.close();
}

// Check if server is running
const http = require('http');
const checkServer = () => {
  return new Promise((resolve, reject) => {
    const req = http.get('http://localhost:3000', (res) => {
      resolve(true);
    });
    req.on('error', (err) => {
      reject(err);
    });
    req.end();
  });
};

(async () => {
  try {
    await checkServer();
    await generatePDF();
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    console.error('\nMake sure the development server is running on http://localhost:3000');
    console.error('Run: npm run dev');
    process.exit(1);
  }
})();
