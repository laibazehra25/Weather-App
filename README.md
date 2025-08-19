# 🌤️ Weather App - Portfolio Project

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Weather API](https://img.shields.io/badge/Weather%20API-00A3E0?style=for-the-badge&logo=openweathermap&logoColor=white)](https://www.weatherapi.com/)

A beautiful, responsive weather application built with vanilla HTML, CSS, and JavaScript. This is a **portfolio project** that demonstrates API integration, responsive design, and modern web development skills. Get real-time weather information for any city worldwide with an elegant, modern interface that adapts to your preferences.

## ✨ About This Project

**Weather App** is a **portfolio project** that showcases modern web development skills including API integration, responsive design, and JavaScript functionality. This project demonstrates how to build a practical web application that integrates with external APIs and provides a great user experience.

**Note**: This is a demonstration project, not an actual business application.

## ✨ Features

- **🌍 Global Weather Coverage** - Search any city worldwide
- **🎨 Smart Theme System** - Automatic theme preference memory
- **📱 Responsive Design** - Works perfectly on all devices
- **⚡ Real-Time Data** - Live weather updates via WeatherAPI.com
- **🎭 Beautiful UI** - Modern gradients and smooth animations
- **🔍 Smart Search** - Instant city search with error handling
- **📊 Detailed Information** - Temperature, humidity, wind, pressure, and more
- **💾 Efficient Caching** - Optimized performance with smart data handling

## 🚀 Live Demo

[View Live Demo](https://your-demo-link-here.com) *(Add your live demo link when deployed)*

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Styling**: Custom CSS with CSS variables and modern design principles
- **Icons**: Font Awesome 6.4.0
- **Weather Data**: WeatherAPI.com API
- **Design**: Glassmorphism effects and gradient backgrounds

## 📋 Prerequisites

Before running this project, you'll need:

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A WeatherAPI.com API key (free tier available)
- Basic knowledge of HTML, CSS, and JavaScript (for customization)

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/weather-app.git
cd weather-app
```

### 2. Get Your API Key

1. Visit [WeatherAPI.com](https://www.weatherapi.com/)
2. Sign up for a free account
3. Get your API key from the dashboard

### 3. Configure the API Key

Open `script.js` and update the API key in the configuration section:

```javascript
const CONFIG = {
    WEATHER_API: {
        KEY: 'your-api-key-here', // Replace with your actual API key
        BASE_URL: 'https://api.weatherapi.com/v1/current.json',
        UNITS: 'metric',
        LANGUAGE: 'en'
    },
    // ... rest of config
};
```

### 4. Run the Application

Simply open `index.html` in your web browser, or use a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

## 📱 Usage

### Basic Weather Search

1. **Enter City Name**: Type any city name in the search box
2. **Get Weather**: Click the search button or press Enter
3. **View Results**: See current weather conditions and details

### Theme Switching

- **Light Mode**: Clean, bright interface for daytime use
- **Dark Mode**: Easy on the eyes for evening/night use
- **Auto-Remember**: Your preference is automatically saved

### Weather Information Displayed

- **Current Temperature** - Main temperature display
- **Weather Description** - Current conditions (sunny, cloudy, etc.)
- **Humidity** - Current humidity percentage
- **Wind Speed** - Wind velocity in km/h
- **Pressure** - Atmospheric pressure in hPa
- **Feels Like** - Apparent temperature considering wind and humidity

## 🎨 Customization

### Changing Colors

Modify the CSS variables in `style.css`:

```css
:root {
    --primary-color: #1e3a8a;    /* Main brand color */
    --secondary-color: #3b82f6;  /* Secondary color */
    --accent-color: #60a5fa;     /* Accent color */
    /* ... more variables */
}
```

### Adding New Features

The modular JavaScript structure makes it easy to add new features:

```javascript
// Add new weather details
const newDetail = document.createElement('div');
newDetail.className = 'detail-item';
// ... customize as needed
```

## 🔍 API Configuration

### WeatherAPI.com Endpoints

The app uses the following API endpoints:

- **Current Weather**: `/v1/current.json`
- **Units**: Metric (Celsius, km/h, hPa)
- **Language**: English (configurable)

### Rate Limits

- **Free Tier**: 1,000,000 calls per month
- **Paid Plans**: Higher limits available

## 📁 Project Structure

```
weather-app/
├── index.html          # Main HTML file
├── style.css           # Styles and themes
├── script.js           # JavaScript functionality
├── README.md           # This file
└── REPOSITORY_DESCRIPTION.md  # Project overview
```

## 🚀 Deployment

### GitHub Pages

1. Push your code to GitHub
2. Go to repository Settings > Pages
3. Select source branch (usually `main`)
4. Your app will be available at `https://username.github.io/repository-name`

### Netlify

1. Connect your GitHub repository to Netlify
2. Deploy automatically on every push
3. Get a custom domain and SSL certificate

### Vercel

1. Import your GitHub repository
2. Automatic deployments on push
3. Global CDN and analytics included

## 🤝 Contributing

This is a portfolio project, but contributions are welcome:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** your changes (`git commit -m 'Add some AmazingFeature'`)
4. **Push** to the branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

### Development Guidelines

- Follow existing code style and formatting
- Add comments for complex logic
- Test on multiple browsers and devices
- Update documentation for new features

## 🐛 Known Issues & Limitations

- **API Dependency**: Requires active internet connection
- **City Names**: Some cities may have multiple matches
- **Browser Support**: Modern browsers recommended for best experience

## 🔮 Future Enhancements

- [ ] 5-day weather forecast
- [ ] Weather alerts and notifications
- [ ] Location-based weather (GPS)
- [ ] Weather history and trends
- [ ] Multiple language support
- [ ] Weather maps integration
- [ ] Offline functionality with service workers

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **WeatherAPI.com** for reliable weather data
- **Font Awesome** for beautiful icons
- **Open Source Community** for inspiration and tools

## 📞 Contact & Support

- **Creator**: Laiba Zehra
- **Email**: [your-email@example.com]
- **GitHub**: [@yourusername]
- **Portfolio**: [your-portfolio-url]

---

<div align="center">

⭐ **Star this repository if you found it helpful!** ⭐

Made with ❤️ by [Laiba Zehra](https://github.com/yourusername)

</div>

**Note**: This is a portfolio demonstration project, not an actual business application.
