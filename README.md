# Hybrid Battery B2B Website

A professional B2B hybrid battery export website with multi-language support, responsive design, and admin panel.

## Features

### Frontend
- **Multi-language Support**: English (default), Chinese, Arabic (RTL), Spanish
- **Responsive Design**: Desktop, tablet, and mobile optimized
- **Pages**: Home, Products, About Us, Contact, Privacy Policy
- **Hero Slider**: Auto-rotating banner with factory images
- **Product Catalog**: Filterable product grid with inquiry buttons
- **Quote Forms**: Multiple inquiry forms with WhatsApp integration
- **SEO Optimized**: Meta tags, structured data (Schema.org)
- **Cookie Consent**: GDPR-compliant cookie banner
- **WhatsApp Float Button**: Quick contact button

### Admin Panel
- **Dashboard**: Statistics overview (products, inquiries, views)
- **Product Management**: Add, edit, delete products
- **Inquiry Management**: View and manage customer inquiries
- **Banner Management**: Manage homepage slider banners
- **Site Settings**: Configure site information, SEO, analytics

## File Structure

```
hybrid-battery-website/
├── index.html              # Homepage
├── products.html           # Products page
├── about.html              # About Us page
├── contact.html            # Contact page
├── privacy.html            # Privacy Policy
├── admin-login.html        # Admin login page
├── admin.html              # Admin dashboard
├── css/
│   └── style.css           # Main stylesheet
├── js/
│   ├── i18n.js             # Internationalization
│   ├── main.js             # Main frontend script
│   └── admin.js            # Admin panel script
├── images/                 # Image folder
└── README.md               # This file
```

## Getting Started

### Local Preview
1. Open `index.html` in your web browser
2. Navigate through the website pages

### Admin Panel Access
1. Open `admin-login.html`
2. Use default credentials:
   - **Username**: admin
   - **Password**: admin123

### Deployment to Server

#### Option 1: Static Hosting (Recommended)
Upload all files to any static web hosting:
- Netlify, Vercel, GitHub Pages
- Traditional web hosting (cPanel, Plesk)
- Nginx, Apache web server

#### Option 2: Upload via FTP
1. Connect to your server via FTP/SFTP
2. Upload all files to your web root directory (public_html, www, htdocs)
3. Visit your domain to see the website

## Customization Guide

### 1. Change Company Information
Edit these files to update company details:
- **All HTML files**: Update logo, footer, contact info
- **js/admin.js**: Default products and settings
- **Admin Panel > Settings**: Site name, email, phone, WhatsApp

### 2. Add/Modify Products
**Option A: Via Admin Panel (Recommended)**
1. Login to admin panel
2. Go to Products section
3. Click "Add Product" or "Edit"

**Option B: Edit HTML Directly**
- Edit `products.html` and `index.html`
- Modify product cards in the products grid

### 3. Language Customization
Edit `js/i18n.js` to:
- Add new languages
- Modify existing translations
- Add new translation keys

### 4. Change Colors and Styling
Edit `css/style.css` CSS variables at the top:
```css
:root {
    --primary-dark: #0a1628;      /* Dark blue */
    --primary-blue: #1a3a5c;      /* Main blue */
    --accent-orange: #ff6b35;     /* Orange accent */
    /* ... more variables */
}
```

### 5. Replace Images
1. Add your images to the `images/` folder
2. Update image URLs in HTML files
3. Recommended image sizes:
   - Hero banner: 1920x1080px
   - Product images: 600x400px
   - Logo: 200x60px

### 6. Google Maps Integration
In `contact.html`, replace the map placeholder with Google Maps embed:
```html
<iframe 
    src="https://www.google.com/maps/embed?pb=!1m18!..." 
    width="100%" 
    height="100%" 
    style="border:0;" 
    allowfullscreen="" 
    loading="lazy">
</iframe>
```

### 7. Google Analytics
In each HTML file, find the Google Analytics section and replace `GA_TRACKING_ID` with your actual ID.

Or use the Admin Panel > Settings > Analytics Code section.

### 8. WhatsApp Number
1. Go to Admin Panel > Settings
2. Update WhatsApp number (format: 8613800000000)
3. Or edit `js/main.js` directly

## SEO Optimization

The website includes:
- Meta title and description on all pages
- Schema.org structured data (Organization)
- Semantic HTML structure
- Responsive design (mobile-friendly)
- Fast loading (minimal dependencies)
- Alt tags on images

**To improve SEO further:**
- Add unique content to each page
- Set up proper URL slugs
- Add sitemap.xml
- Configure robots.txt
- Set up Google Search Console

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile Safari and Chrome

## Technical Notes

### Data Storage
The admin panel uses `localStorage` for data persistence. This means:
- Data is stored in the browser
- Data persists across sessions
- Data is NOT synced across devices/browsers

**For production use**, you should connect to a real backend API with a database.

### Form Submissions
Inquiry forms save data to localStorage. For production:
- Connect to a backend API (PHP, Node.js, Python, etc.)
- Set up email notifications
- Add spam protection (reCAPTCHA)

## Security Notes

⚠️ **Important**: This is a frontend-only demo. For production:

1. **Admin Authentication**: Replace the simple login with real server-side authentication
2. **Data Storage**: Use a proper database (MySQL, PostgreSQL, MongoDB)
3. **Form Handling**: Use server-side form processing
4. **HTTPS**: Always use HTTPS in production
5. **Input Validation**: Add server-side validation

## Support

For questions or customization needs, contact your development team.

---

**Built with**: HTML, CSS, JavaScript (Vanilla JS)
**License**: Commercial use
