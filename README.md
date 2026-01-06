# Post-Trade Reporting Rules - Global OTC Derivatives

A comprehensive, searchable web application for global OTC derivatives post-trade reporting requirements across 9 major jurisdictions.

## 🌐 Live Demo
[View Live Application](https://your-site-name.netlify.app) *(Update after deployment)*

## 📋 Features

- **Jurisdiction Rules**: Reporting deadlines, formats, and thresholds for CFTC, ESMA, HKMA, ASIC, MAS, JFSA, OSC, FINMA, and BOI
- **Reportable Fields**: Common Data Elements (CDE) and jurisdiction-specific attributes
- **Reporting Responsibility**: Decision trees and hierarchies for determining who reports
- **Exemptions**: Detailed analysis of non-reportable trade types
- **Short-Dated Products**: Treatment of Tom-Next, O/N swaps, and NDFs
- **Blocks & Allocations**: Lifecycle reporting and CCP workflows

## 🚀 Deployment

### Deploy to Netlify
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy)

Or manually:
1. Drag the entire project folder to [Netlify Drop](https://app.netlify.com/drop)
2. Your site will be live instantly!

### Local Development
Simply open `index.html` in your browser. No build process required.

## 📁 Project Structure

```
post-trade-reporting/
├── index.html              # Main application
├── app.js                  # Application logic
├── style.css               # Styling
├── data.js                 # Bundled JSON data
├── bundle_data.py          # Data bundling script
├── reporting_rules.json    # Jurisdiction rules
├── reportable_attributes.json
├── reporting_responsibility.json
├── exemptions.json
├── short_dated_products.json
└── blocks_allocations_ccp.json
```

## 🔄 Updating Data

1. Edit the relevant JSON file
2. Run `python bundle_data.py` to regenerate `data.js`
3. Refresh your browser (or push to trigger auto-deploy on Netlify)

## 🛠️ Technology Stack

- **Frontend**: Vanilla HTML, CSS, JavaScript
- **Data**: JSON
- **Icons**: Font Awesome 6
- **Fonts**: Google Fonts (Inter)

## 📝 License

This project is for informational purposes. Regulatory data should be verified with official sources.

## 🤝 Contributing

This is a reference tool. For updates or corrections, please verify against official regulatory guidance.
