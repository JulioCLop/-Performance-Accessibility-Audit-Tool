export const runPerformanceAudit = (url) => {
  // Simulate performance audit results with actionable fixes
  const metrics = [
    {
      name: 'First Contentful Paint',
      value: '2.1s',
      status: 'warning',
      description: 'FCP should be under 1.8s for optimal user experience'
    },
    {
      name: 'Largest Contentful Paint',
      value: '3.4s',
      status: 'fail',
      description: 'LCP exceeds the 2.5s threshold, impacting user perception'
    },
    {
      name: 'Time to Interactive',
      value: '4.2s',
      status: 'warning',
      description: 'TTI is above the 3.8s recommended threshold'
    },
    {
      name: 'Total Blocking Time',
      value: '280ms',
      status: 'fail',
      description: 'TBT should be under 200ms for good interactivity'
    },
    {
      name: 'Cumulative Layout Shift',
      value: '0.12',
      status: 'pass',
      description: 'CLS is within acceptable range (< 0.1 is ideal)'
    },
    {
      name: 'Speed Index',
      value: '3.8s',
      status: 'warning',
      description: 'Speed Index should be under 3.4s for fast perceived load'
    }
  ];

  const fixes = [
    {
      priority: 'high',
      impact: 'High - Reduces LCP by ~40%',
      title: 'Optimize Largest Contentful Paint (LCP)',
      description: 'Your LCP element is an unoptimized hero image. This is the largest visible element and directly impacts user perception of page speed.',
      action: 'Convert the hero image to WebP format, add width/height attributes to prevent layout shift, and implement lazy loading for below-the-fold images.',
      codeExample: `<!-- Before -->
<img src="hero.jpg" alt="Hero" />

<!-- After -->
<img 
  src="hero.webp" 
  srcset="hero.webp 1x, hero@2x.webp 2x"
  width="1200" 
  height="600"
  loading="eager"
  alt="Hero"
/>`
    },
    {
      priority: 'high',
      impact: 'High - Reduces TBT by ~60%',
      title: 'Reduce JavaScript Execution Time',
      description: 'Large JavaScript bundles are blocking the main thread, causing delays in interactivity. Your main bundle is 450KB (gzipped).',
      action: 'Split your JavaScript bundle using code splitting, remove unused dependencies, and defer non-critical scripts.',
      codeExample: `// Before: All code in one bundle
import { heavyLibrary } from './heavy';

// After: Code splitting with React.lazy
const HeavyComponent = React.lazy(() => import('./HeavyComponent'));

// In your route config
{
  path: '/heavy',
  element: <Suspense fallback={<Loading />}><HeavyComponent /></Suspense>
}`
    },
    {
      priority: 'medium',
      impact: 'Medium - Improves FCP by ~25%',
      title: 'Eliminate Render-Blocking Resources',
      description: 'CSS and JavaScript files are blocking the initial render. 3 CSS files and 2 JS files are render-blocking.',
      action: 'Inline critical CSS, defer non-critical CSS, and move JavaScript to the end of body or use async/defer attributes.',
      codeExample: `<!-- Before -->
<link rel="stylesheet" href="styles.css">
<script src="app.js"></script>

<!-- After -->
<style>
  /* Inline critical CSS here */
  body { font-family: system-ui; }
</style>
<link rel="preload" href="styles.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
<script src="app.js" defer></script>`
    },
    {
      priority: 'medium',
      impact: 'Medium - Reduces load time by ~20%',
      title: 'Enable Text Compression (Gzip/Brotli)',
      description: 'Your server is not compressing text resources. HTML, CSS, and JS files are being served uncompressed.',
      action: 'Configure your web server (Nginx/Apache) to enable Gzip or Brotli compression for text-based resources.',
      codeExample: `# Nginx configuration
gzip on;
gzip_vary on;
gzip_min_length 1024;
gzip_types text/plain text/css text/xml text/javascript 
           application/javascript application/xml+rss 
           application/json application/xml;`
    },
    {
      priority: 'low',
      impact: 'Low - Minor improvement',
      title: 'Minify CSS and JavaScript',
      description: 'Your CSS and JS files contain unnecessary whitespace and comments that increase file size.',
      action: 'Use a build tool (Webpack, Vite, etc.) to automatically minify assets in production builds.',
      codeExample: `// webpack.config.js
module.exports = {
  optimization: {
    minimize: true,
    minimizer: [new TerserPlugin(), new CssMinimizerPlugin()]
  }
};`
    }
  ];

  // Calculate overall score
  const passCount = metrics.filter(m => m.status === 'pass').length;
  const totalMetrics = metrics.length;
  const overallScore = Math.round((passCount / totalMetrics) * 100);
  
  const scoreCategory = overallScore >= 80 ? 'high' : overallScore >= 60 ? 'medium' : 'low';

  return {
    url,
    overallScore,
    scoreCategory,
    metrics,
    fixes
  };
};
