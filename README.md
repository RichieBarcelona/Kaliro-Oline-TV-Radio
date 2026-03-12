# KALIRO ONLINE TV & RADIO

A modern, responsive website for KALIRO ONLINE TV & RADIO featuring live TV channels, radio stations, and interactive entertainment features.

## 🚀 Features

### 🎬 TV Channels
- **KALIRO News** - Breaking news and updates
- **KALIRO Entertainment** - Movies and shows
- **KALIRO Sports** - Live sports events
- **KALIRO Music** - Music videos and concerts

### 📻 Radio Stations
- **KALIRO FM** - Top hits and latest music
- **KALIRO News** - News and talk shows
- **KALIRO Classic** - Classic hits and oldies
- **KALIRO Jazz** - Smooth jazz and blues

### ✨ Interactive Features
- **Live Streaming** - Real-time TV and radio streaming
- **Schedule Viewer** - Daily programming schedule
- **Favorites System** - Save favorite channels
- **Volume Control** - Adjustable audio levels
- **Responsive Design** - Works on all devices
- **Modern UI/UX** - Beautiful animations and transitions

## 🛠️ Technologies Used

- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with CSS Grid, Flexbox, and animations
- **JavaScript (ES6+)** - Interactive functionality and state management
- **Font Awesome** - Icon library
- **Google Fonts** - Typography (Inter & Orbitron)

## 🎨 Design Features

### Color Scheme
- **Primary**: Orange gradient (#ff6b35 to #f7931e)
- **Secondary**: Dark blue (#1a1a2e)
- **Accent**: Deep blue (#16213e)
- **Background**: Dark theme (#0f0f23)

### Typography
- **Display Font**: Orbitron (futuristic, tech-inspired)
- **Body Font**: Inter (clean, readable)

### Animations
- Smooth scroll navigation
- Hover effects and transitions
- Loading animations
- Pulse effects for live indicators
- Signal strength animations

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)
- **Mobile** (320px - 767px)

## 🎮 Interactive Elements

### Navigation
- Fixed header with smooth scrolling
- Mobile hamburger menu
- Active section highlighting

### Media Controls
- Play/pause functionality
- Volume slider
- Station switching
- Channel favorites

### Forms
- Contact form with validation
- Newsletter subscription
- Real-time feedback

## ⌨️ Keyboard Shortcuts

- **Spacebar** - Play/pause radio
- **Left Arrow** - Previous station
- **Right Arrow** - Next station
- **M** - Toggle mute
- **Escape** - Close modal

## 🚀 Getting Started

1. **Clone or download** the project files
2. **Open** `index.html` in a web browser
3. **Enjoy** the KALIRO experience!

### 🎬 Demo Page
- **Open** `demo.html` to see a feature showcase
- **Learn** about all the capabilities before diving in
- **Preview** the modern design and animations

## 📁 File Structure

```
kaliro-website/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and animations
├── script.js           # JavaScript functionality
├── sw.js              # Service Worker for PWA
├── manifest.json      # PWA manifest file
├── demo.html          # Feature showcase demo
└── README.md          # Project documentation
```

## 🔧 Customization

### Adding New Channels
Edit the `ChannelData` object in `script.js`:

```javascript
const ChannelData = {
    'new-channel': {
        name: 'New Channel Name',
        description: 'Channel description',
        icon: 'fas fa-icon-name',
        streamUrl: 'https://example.com/stream.m3u8'
    }
};
```

### Adding New Radio Stations
Edit the `StationData` object in `script.js`:

```javascript
const StationData = {
    'new-station': {
        name: 'New Station Name',
        show: 'Current show name',
        genre: 'Genre • Category',
        icon: 'fas fa-icon-name',
        streamUrl: 'https://example.com/stream.mp3'
    }
};
```

### Changing Colors
Modify CSS custom properties in `styles.css`:

```css
:root {
    --primary-color: #your-color;
    --secondary-color: #your-color;
    /* ... other variables */
}
```

## 🌟 Features in Detail

### Media Player
- Modal-based video player for TV channels
- Audio controls for radio stations
- Volume control with visual feedback
- Play/pause states with smooth transitions

### Schedule System
- Real-time schedule updates
- Live/upcoming/ended status indicators
- Tabbed interface for TV and radio schedules

### Favorites System
- Local storage persistence
- Visual feedback for favorited items
- Easy add/remove functionality

### Contact System
- Form validation
- Email format checking
- Success/error notifications
- Newsletter subscription

## 🎯 Performance Optimizations

- **Lazy Loading** - Images load as needed
- **Debounced Events** - Optimized scroll handling
- **CSS Animations** - Hardware-accelerated transitions
- **Minimal Dependencies** - Fast loading times

## 🔒 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📞 Support

For support or questions about KALIRO ONLINE TV & RADIO:
- **Email**: info@kaliro.com
- **Phone**: +1 (555) 123-4567
- **Address**: 123 Media Street, Entertainment City, EC 12345

## 📄 License

© 2024 KALIRO ONLINE TV & RADIO. All rights reserved.

---

**Enjoy your entertainment experience with KALIRO!** 🎉
