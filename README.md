# Lumina UI - Marketing Landing Page

A luxurious, glassmorphic marketing landing page for Lumina UI's pre-launch phase, showcasing AI-powered image editing capabilities.

## 🚀 Features

### Design System
- **Glassmorphic UI**: Modern glass panels with backdrop blur effects
- **Dark Gradient Background**: Professional gradient from #4C4C4C to #29212A
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Fade-in effects, hover interactions, and floating elements

### Sections
1. **Hero Section**: Eye-catching headline with primary and secondary CTAs
2. **Feature Highlights**: Three glassmorphic cards showcasing key features
3. **Preview/Teaser**: Interactive demo placeholder with animated elements
4. **Pricing Teaser**: Early access pricing information
5. **Footer**: Clean navigation links
6. **Waitlist Modal**: Email capture form for early access

### Interactive Elements
- Smooth scroll navigation
- Hover effects on cards and buttons
- Ripple effect on button clicks
- Parallax scrolling on hero section
- Intersection Observer animations
- Responsive waitlist modal

## 🎨 Design Specifications

### Colors
- **Background Gradient**: `linear-gradient(180deg, #4C4C4C, #29212A)`
- **Glass Panels**: `rgba(255, 255, 255, 0.05)` with 12px backdrop blur
- **Primary Accent**: `#6D35FF`
- **Secondary Accent**: `#9481AA`
- **Text Primary**: `#FFFFFF`
- **Text Secondary**: `#BDBDBD`

### Typography
- **Font Family**: Inter, Helvetica Neue, sans-serif
- **Hero Headline**: 48px desktop / 28px mobile, weight 700
- **Section Titles**: 20px desktop / 16px mobile, weight 500
- **Body Text**: 16px, weight 400

### Glassmorphic Panels
- **Background**: `rgba(255, 255, 255, 0.05)`
- **Backdrop Blur**: 12px
- **Border**: `1px solid rgba(255, 255, 255, 0.12)`
- **Border Radius**: 16px
- **Shadow**: `0 4px 12px rgba(0, 0, 0, 0.25)`

## 📁 Project Structure

```
lumiaai/
├── index.html              # Main HTML structure
├── styles.css              # Complete CSS styling
├── script.js               # JavaScript interactions
├── README.md               # Project documentation
└── b06069ab-4b21-402a-bbc8-76a1ee71235c-removebg-preview.png  # Logo
```

## 🛠 Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Advanced styling with glassmorphism, gradients, and animations
- **Vanilla JavaScript**: Interactive functionality and animations
- **Google Fonts**: Inter font family
- **SVG Icons**: Custom-designed feature icons

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (Python, Node.js, or any HTTP server)

### Installation

1. Clone or download the project files
2. Navigate to the project directory
3. Start a local web server:

```bash
# Using Python 3
python3 -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
```

4. Open your browser and navigate to `http://localhost:8000`

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 769px - 1024px
- **Desktop**: > 1024px

### Mobile Optimizations
- Stacked navigation buttons
- Single-column feature layout
- Reduced font sizes
- Optimized touch targets
- Simplified animations

## ⚡ Performance Features

- **Throttled Scroll Events**: Optimized scroll performance
- **Intersection Observer**: Efficient animation triggers
- **CSS Animations**: Hardware-accelerated transitions
- **Optimized Images**: Proper image sizing and formats
- **Minimal Dependencies**: Vanilla JavaScript for fast loading

## 🎯 Call-to-Actions

1. **"Start Creating"** (Primary)
   - Scrolls to preview section
   - Purple gradient background (#6D35FF)
   - Hover effects with shadow and lift

2. **"Join the Waitlist"** (Secondary)
   - Opens email capture modal
   - Transparent background with white border
   - Glassmorphic modal overlay

## 🔧 Customization

### Changing Colors
Update the CSS custom properties in `styles.css`:

```css
:root {
  --primary-accent: #6D35FF;
  --secondary-accent: #9481AA;
  --text-primary: #FFFFFF;
  --text-secondary: #BDBDBD;
}
```

### Modifying Content
Edit the text content directly in `index.html`:

- Hero headline and subtext
- Feature card titles and descriptions
- Pricing information
- Footer links

### Adding New Sections
1. Add HTML structure in `index.html`
2. Style with glassmorphic classes in `styles.css`
3. Add animations and interactions in `script.js`

## 🌟 Key Features Highlighted

1. **Precision AI Brush Editing**
   - Apply changes exactly where you paint
   - Brush icon with smooth animations

2. **Frames and Freehand Drawing**
   - Design freely with frames and pen strokes
   - Frame icon with hover effects

3. **Connect & Merge Visually**
   - Link ideas and merge them seamlessly
   - Mind map icon with connection lines

## 📊 Analytics Ready

The landing page is prepared for analytics integration:
- Semantic HTML structure
- Clear CTA tracking points
- Event handlers for user interactions
- Performance monitoring capabilities

## 🔒 Security Considerations

- No external dependencies for core functionality
- Client-side form validation
- Secure modal implementation
- XSS protection through proper escaping

## 🚀 Deployment

The landing page is ready for deployment to:
- **Static Hosting**: Netlify, Vercel, GitHub Pages
- **CDN**: CloudFlare, AWS CloudFront
- **Traditional Hosting**: Any web server with HTML support

### Build Process
No build process required - the page uses vanilla technologies and is ready to deploy as-is.

## 📈 Performance Metrics

- **First Contentful Paint**: Optimized for < 1.5s
- **Largest Contentful Paint**: Target < 2.5s
- **Cumulative Layout Shift**: Minimal layout shifts
- **Time to Interactive**: Fast due to minimal JavaScript

## 🎨 Brand Consistency

- Luxurious, high-tech aesthetic
- Consistent glassmorphic design language
- Professional color palette
- Modern typography choices
- Smooth, polished interactions

## 📞 Support

For questions or customization requests, refer to the code comments in each file or modify the contact information in the footer section.

---

**Built with ❤️ for Lumina UI's pre-launch marketing campaign**