# Template Association page

## About

This is a webbapplication template for association. Couldbe used for student associations or sport clubs to distribute information to its members and recute new once.

## Packages to install

* `npm install` --> Installing node modules
* `npm install tailwindcss @tailwindcss/vite` --> Installing Tailwind CSS package for styling
* `npm install react-router-dom` --> Intalling package for managing different routs
* `npm install @heroicons/react` --> Heroic icons

## Run developer server

* `npm run dev` --> Running a localhost developer server to test webapplication 

## Componets and icons

The frontend in `\Frontend` utilizes components from HyperUI and componets from `Heroicons`

## Colors

The following colors are used in this template

´´´css

:root {
    /* Navigation */
    --color-navbar: #0F172A;
    --color-navbar-text: #F8FAFC;
    --color-navbar-hover: #5EEAD4;

    /* Primärfärger */
    --color-primary: #0F766E;
    --color-primary-hover: #115E59;
    --color-primary-light: #CCFBF1;
    --color-on-primary: #FFFFFF;

    /* Sekundärfärger */
    --color-secondary: #334155;
    --color-secondary-hover: #1E293B;

    /* Accentfärger */
    --color-accent: #F59E0B;
    --color-accent-hover: #D97706;

    /* Bakgrundsfärger */
    --color-background: #F8FAFC;
    --color-surface: #FFFFFF;
    --color-surface-secondary: #F1F5F9;

    /* Textfärger */
    --color-text-primary: #0F172A;
    --color-text-secondary: #475569;
    --color-text-light: #F8FAFC;

    /* Kantlinjer */
    --color-border: #CBD5E1;

    /* Statusfärger */
    --color-success: #15803D;
    --color-warning: #B45309;
    --color-error: #DC2626;
    --color-info: #2563EB;

    /* Footer */
    --color-footer: #0F172A;
    --color-footer-text: #CBD5E1;
}
´´´


## Project structure

Frontend/
├── node_modules/
├── public/
├── src/
│   ├── assets/
│   ├── componets/
│   │    └──tabs/
│   └──style/
├── .gitignoew
├── Frontend.md
├── index.html
├── package.json
├── tsconfig.json
└──	vite.config.js
