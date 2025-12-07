# Getting Started Guide

Here are some guide to whitelabel the web app.

## 1. **Update Branding, Background, PNG, Icon Assets**
- Replace brand logo to brand folder in the `/src/assets/images/brand`
- Replace Login Background to public folder in the `/public`
- Replace PNG image format to the png folder in the `/src/assets/image/png`
- Replace icon to the svgs folder in the `src/assets/images/svgs`

## 2. **Environment Variables**
- Set `VITE_PROJECT_TITLE` for Tab and Branding title
- Set `REACT_PUBLIC_ENVIRONMENT` for spesific public environment
- Set `VITE_SPECIAL_DATE` if there are special background used in Login page

## 3. **Config Base URL Variables**
Base URL Variables located in `/src/config/config.js`

- Change `WebSocketURL` for URL Web Socket
- Change `baseUrl` to differentiate base URL for hit API

## 4. **Color and Theme Variables**
- Modify colors and theme of the web app located in `/src/config/constant/color/index.js`
- Colors and themes that usually changed when whitelabeling is one the `main color` and marked with `adjustable color`

## 5. **Amounts of assets number**
Change the amount of assets to be used located in `/src/config/constant/assets/index.js`

- `countLoginBackgroundDefault` is use to count total Background Login used
- `countLoginBackgroundSpecial` is use to count total Special Background Login used
- `countBannerHome` is use to count total Home Banner used