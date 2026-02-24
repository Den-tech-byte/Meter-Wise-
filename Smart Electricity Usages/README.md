# SmartMeter NG 🔌⚡

A comprehensive **Progressive Web App (PWA)** for monitoring and optimizing electricity consumption for Nigerian prepaid meter users.

## Features ✨

### Core Features

- **📊 Dashboard** - Real-time electricity usage overview with KPI cards and visualizations
- **📅 Daily Usage Calculator** - Estimate daily consumption and costs based on appliances used
- **⚙️ Settings** - Configure tariff bands, currency, and theme preferences
- **🔐 Authentication** - Secure login and signup with meter registration

### Advanced Features

- **📥 CSV Export** - Download usage reports for further analysis
- **📊 Monthly Comparison** - Track monthly trends with charts and insights
- **💾 Appliance Database** - Reference 35+ common Nigerian appliances with power ratings
- **📈 Budget Tracker** - Set and monitor monthly electricity spending
- **🔔 Alert History** - View all high-usage alerts and warnings
- **⏰ Usage Scheduler** - Plan appliance usage to minimize costs
- **❓ FAQ/Support** - Searchable knowledge base with 15+ common questions
- **🛠️ Unit Converters** - 6 electrical unit converters (watts, amps, BTU, etc.)
- **🌙 Dark/Light Mode** - Persistent theme toggle across all pages
- **📱 PWA Support** - Installable app with offline support and service worker

## Tech Stack 🛠️

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Visualization**: Chart.js for data charts
- **Storage**: localStorage for user preferences and data
- **PWA**: Service Worker, Web Manifest, Cache-First Strategy
- **Responsive**: Mobile-first design (breakpoints: 1100px, 900px, 768px, 520px)

## Installation 📦

### Option 1: Local Development

1. Clone this repository
2. Navigate to the project folder
3. Open `index.html` in your web browser
4. On mobile, use "Add to Home Screen" to install as PWA

### Option 2: Web Server

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx http-server

# Open browser to http://localhost:8000
```

### Option 3: Live Server (VS Code)

1. Install "Live Server" extension
2. Right-click `index.html` → "Open with Live Server"

## File Structure 📂

```
Smart Electricity Usages/
├── index.html              # Homepage with features overview
├── login.html              # User login page
├── signup.html             # User registration page
├── dashboard.html          # Main dashboard view
├── usage.html              # Daily usage calculator
├── services.html           # Services overview & tools
├── settings.html           # User settings & preferences
├── converter.html          # Electrical unit converters
├── forgot-password.html    # Password reset flow
├── faq.html                # Searchable FAQ & support
├── appliances.html         # Appliance database (35+ items)
├── monthly.html            # Monthly comparison & trends
├── alerts.html             # Alert history log
├── scheduler.html          # Usage scheduler for cost optimization
├── budget.html             # Monthly budget tracker
├── style.css               # Global styles (3800+ lines)
├── script.js               # Core application logic (1250+ lines)
├── manifest.json           # PWA manifest
├── service-worker.js       # Service worker for offline support
└── README.md               # This file
```

## Key Pages & Features 📄

### Dashboard (`dashboard.html`)

- Real-time KPI cards (Units, Days, Cost, Daily Usage)
- 7-day consumption chart
- Appliance breakdown table
- Usage insights with recommendations
- Recharge predictor

### Daily Usage (`usage.html`)

- Add custom appliances with duration
- Real-time cost calculation
- Monthly projection
- Tariff-aware pricing

### Services (`services.html`)

- Unit converter links
- Electrical formula guide
- Educational content

### Settings (`settings.html`)

- Tariff band selection (A-E + custom)
- Currency setting
- Dark/Light mode toggle (persistent across all pages)
- Appliance quick-add

### Database Pages

- **Appliances** - Search & filter 35+ appliances by category
- **FAQ** - 5 categories with 15+ Q&A pairs
- **Converters** - 6 real-time converters (kW↔W, A↔W, BTU, etc.)

### Monthly Tracking

- **Monthly** - Side-by-side comparison with trend charts
- **Budget** - Track spending against monthly budget
- **Alerts** - Timeline of all notifications and warnings
- **Scheduler** - Plan appliance usage for cost optimization

## Usage Guide 🎯

### 1. Get Started

- Enter your meter ID in the dashboard
- Configure your tariff band in settings
- Select your electrical appliances

### 2. Monitor Usage

- View daily consumption on the dashboard
- Check appliance breakdown table
- Use the usage calculator for future planning

### 3. Optimize Costs

- Set a monthly budget in Budget Tracker
- Use Usage Scheduler to plan heavy appliance use
- Check optimization tips on dashboard insights

### 4. Track History

- View all alerts in Alert History
- Compare current month vs previous month
- Export data as CSV for analysis

## Settings Configuration ⚙️

### Tariff Bands (Nigerian NERC Standard)

- **Band A**: ₦66.50/kWh (Minimum)
- **Band B**: ₦71.50/kWh
- **Band C**: ₦83.50/kWh
- **Band D**: ₦100.50/kWh
- **Band E**: ₦127.50/kWh (Maximum)
- **Custom**: Set your own rate

### Electrical Standard

- Voltage: **230V (Nigerian single-phase)**
- Frequency: **50Hz**
- Power Calculations: P = V × I (Watts)
- Current Calculations: I = P / V (Amperes)

## Appliances Database 💡

35+ pre-loaded appliances with accurate:

- Power consumption (Watts)
- Expected daily usage (Hours)
- Current draw at 230V (Amperes)

**Categories**: Cooling, Cooking, Heating, Lighting, Leisure, Cleaning

## PWA Features 📱

### Install Instructions

1. **Mobile (iOS)**: Share → Add to Home Screen
2. **Mobile (Android)**: Menu → Install App (or Add to Home Screen)
3. **Desktop (Chrome/Edge)**: URL bar → Install button

### Offline Support

- All pages cached for offline access
- Last successful load available offline
- Automatic sync when online
- Service Worker manages caching

### Features When Installed

- Full app-like experience
- No address bar (standalone mode)
- Push notifications ready
- Splash screen on launch

## Browser Support ✅

- ✅ Chrome/Chromium (v60+)
- ✅ Firefox (v55+)
- ✅ Safari (v11+)
- ✅ Edge (v79+)
- ✅ Mobile Safari (iOS 13+)
- ✅ Chrome Mobile (Android)

## Data & Privacy 🔒

- **No Server**: All data stored locally in browser (`localStorage`)
- **No Tracking**: No analytics or third-party scripts
- **Open Source**: Review the code anytime
- **Offline First**: Works without internet connection

### Local Storage Used

- `settings` - Tariff, currency, theme preference
- `appliances` - User-added custom appliances
- `schedule` - Usage scheduler data
- `budgetLimit` - Monthly budget amount

## Calculator & Formula Reference 📐

### Energy Consumption

```
Daily kWh = (Watts × Hours × 30) / 1000
Monthly Cost = Daily kWh × 30 × Tariff Rate
```

### Electrical Current

```
Current (A) = Power (W) / Voltage (V)
At 230V: I = P / 230
```

### Cost Estimation

```
Running Cost = (P in kW) × Hours × Tariff per kWh
Example: AC (3000W) × 8h × ₦66.50/kWh = ₦1,596
```

## Known Issues & Limitations ⚠️

- **Demo Data**: Sample appliances & consumption provided (not real meter data)
- **Offline Maps**: Google Maps offline not included
- **Backend**: No user account sync across devices (localStorage only)
- **Notifications**: Native push notifications not yet implemented

## Future Enhancements 🚀

- [ ] Backend API integration for real meter data
- [ ] Cloud storage for multi-device sync
- [ ] Real-time alerts with notifications
- [ ] Integration with NERC/DISCO provider APIs
- [ ] Carbon footprint calculator
- [ ] IoT smart meter support
- [ ] Video tutorials & guides
- [ ] Multi-language support

## Development Notes 👨‍💻

### Local Development

```bash
# No build process needed - just open HTML files!
# Use Live Server for hot reload during development

# To minify CSS/JS (optional):
# - CSS: Use online minifier or build tool
# - JS: Use webpack, esbuild, or terser
```

### CSS Variables (Theming)

All colors use CSS custom properties for easy theming:

```css
--primary: #00b4ff;
--accent: #00d4ff;
--bg-card: rgba(255, 255, 255, 0.08);
--text-primary: #ffffff;
--text-secondary: #8899bb;
--danger: #ff4757;
--success: #2ecc71;
--warning: #ffa502;
```

### Adding New Appliances

Edit the appliance data in relevant files:

1. `usage.html` - APPLIANCE_DATA array
2. `appliances.html` - appliances array
3. Update power ratings if needed

## Support 📞

Have questions? Check out:

- **FAQ Page**: Searchable answers to 15+ common questions
- **Services Page**: Links to tools and resources
- **Settings**: Configuration help and examples

## License 📄

This project is part of the **Enyata Hackathon Event** (2025).
Built as an open-source solution for Nigerian electricity consumers.

## Credits 👏

**SmartMeter NG Team**

- Developed during Hackathon 2025
- Dedicated to making electricity monitoring accessible

---

**⚡ Smart Usage. Smart Savings. Smart Future. ⚡**

_For Nigerian Prepaid Meter Users_
