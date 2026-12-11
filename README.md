# Sportix React frontend prototype

## Run on Windows
Install Node.js 22 LTS or another supported Node version. Extract this archive. Open the extracted sportix-react folder in VS Code. In Terminal run:

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (normally http://localhost:5173). Use **Demo portals** at the bottom right to open any stakeholder dashboard without needing an account.

## Demo routes
- `/#/` Home; `/#/sports`; `/#/venues`; `/#/about`; `/#/contact`
- `/#/login`; `/#/register`; `/#/verify`; `/#/forgot`; `/#/reset`
- `/#/customer/dashboard`; `/#/customer/my-bookings`
- `/#/owner/dashboard`; `/#/admin/dashboard`; `/#/school/dashboard`; `/#/coordinator/dashboard`; `/#/student/dashboard`; `/#/organizer/dashboard`; `/#/scorekeeper/live-scoring`; `/#/scoreboard`

## Scope and limitations
This is a front-end prototype, not production software. It recreates the green/white visual direction using editable React components and cropped illustrative sports imagery from the design references. It is not a pixel-identical recreation. Some screens use shared dashboard components or placeholder views, particularly management subpages. Local storage demo bookings, demo login, venue filters, court selection, checkout navigation and local scoring are illustrative only. No real authentication, payment, availability, refund, message delivery, file upload, language translation, server authorization or cross-user synchronization is implemented. The reference bank details and personal information are not used. Never deploy this as a real booking system without backend integration and security testing.

The package registry could not be reached in the creation environment; dependency installation and Vite build/browser testing could not be completed here. Run `npm run build` after installing dependencies locally.
