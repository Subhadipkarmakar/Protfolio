# Subhadip Karmakar - Portfolio Website

A modern, minimalist portfolio website built with HTML5, CSS3, and JavaScript featuring a black, grey, and gradient color scheme.

## 🚀 Features

- **Modern Design**: Clean, minimalist design with professional typography
- **Responsive**: Mobile-first approach with all breakpoints covered
- **Dark/Light Theme**: Toggle between dark and light themes with smooth transitions
- **Interactive Elements**: Custom cursor, floating particles, scroll animations
- **Performance Optimized**: Lazy loading, efficient animations, optimized assets
- **Accessible**: WCAG compliant with keyboard navigation support
- **SEO Friendly**: Semantic HTML5 structure with proper meta tags

## 📁 Project Structure

```
protfolio2/
├── index.html              # Main HTML file
├── css/
│   └── style.css          # Main stylesheet with all styles
├── js/
│   └── main.js            # JavaScript functionality
├── assets/
│   ├── images/            # Image assets (add your images here)
│   └── favicon.ico        # Website favicon
└── README.md              # This file
```

## 🖼️ Required Images

Please add the following images to the `assets/images/` directory:

1. **hero-portrait.jpg** - Your professional portrait for the hero section
   - Recommended size: 500x600px
   - Format: JPG or WebP
   - Should be a high-quality professional photo

2. **about-workspace.jpg** - Your workspace/desk setup
   - Recommended size: 600x400px
   - Format: JPG or WebP
   - Should show your development environment

3. **project-showcase.jpg** - General project showcase image
   - Recommended size: 800x400px
   - Format: JPG or WebP
   - Can be a collage of your projects or coding setup

4. **hotel-listing.jpg** - Screenshot of your hotel listing project
   - Recommended size: 600x400px
   - Format: JPG or WebP
   - Should show the main interface of your project

5. **weather-app.jpg** - Screenshot of your weather app
   - Recommended size: 600x400px
   - Format: JPG or WebP
   - Should show the app interface with weather data

## 🎨 Color Scheme

- **Primary**: #000000 (Black)
- **Secondary**: #1a1a1a (Dark Gray)
- **Tertiary**: #2d2d2d (Medium Gray)
- **Accent**: #4f46e5 (Indigo)
- **Text**: #f5f5f5 (Light Gray)
- **White**: #ffffff

## 🔧 Setup Instructions

1. **Clone or download** this project to your local machine
2. **Add your images** to the `assets/images/` directory (see image requirements above)
3. **Update content** in `index.html` with your specific information:
   - Project URLs (replace `#` with actual links)
   - Contact information
   - Any additional projects or skills
4. **Open `index.html`** in your browser to view the website
5. **Deploy** to your preferred hosting platform (GitHub Pages, Netlify, Vercel, etc.)

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## ⚡ Performance Features

- **Lazy Loading**: Images load only when needed
- **Optimized Animations**: GPU-accelerated transforms
- **Efficient Scrolling**: Throttled scroll events
- **Resource Preloading**: Critical resources loaded first
- **Minified Assets**: Optimized for production

## 🎯 Browser Support

- **Chrome**: 90+
- **Firefox**: 88+
- **Safari**: 14+
- **Edge**: 90+

## 📧 Contact Form

The contact form is fully functional with two options:

### Option 1: Mailto (Currently Active)
- Works immediately without setup
- Opens user's email client with pre-filled information
- Reliable fallback method

### Option 2: EmailJS (Optional Enhancement)
1. **Sign up** at [EmailJS.com](https://www.emailjs.com/)
2. **Configure** your service and template
3. **Update** `js/emailjs-config.js` with your credentials
4. **Enable** direct email sending without opening email client

See `emailjs-setup.md` for detailed EmailJS configuration instructions.

## 🚀 Deployment

### GitHub Pages
1. Push your code to a GitHub repository
2. Go to Settings > Pages
3. Select source branch (usually `main`)
4. Your site will be available at `https://yourusername.github.io/repository-name`

### Netlify
1. Drag and drop your project folder to Netlify
2. Your site will be deployed automatically
3. You can connect to GitHub for continuous deployment

### Vercel
1. Import your GitHub repository
2. Deploy with zero configuration
3. Automatic deployments on every push

## 🔧 Customization

### Colors
Update CSS variables in `:root` section of `style.css`

### Fonts
Change the Google Fonts import in `index.html` and update `--font-family` in CSS

### Content
Update the content directly in `index.html`

### Animations
Modify animation parameters in `main.js` and CSS keyframes

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

---

**Built with ❤️ by Subhadip Karmakar**