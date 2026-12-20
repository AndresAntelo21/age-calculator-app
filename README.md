# Age Calculator

Enter a birth date to see your age in years, months, and days. The calculator uses today's date in your local time zone and runs entirely in the browser.

**[Try the live app](https://age-calculator-app-two-tau.vercel.app/)** · [Frontend Mentor challenge](https://www.frontendmentor.io/challenges/age-calculator-app-dF9DFFpj-Q) · [Source code](https://github.com/AndresAntelo21/age-calculator-app)

## Overview

### The challenge

Build a responsive calculator that accepts a day, month, and year, checks that they form a real date, and animates the result. The form flags empty fields, out-of-range values, impossible dates, and future birthdays.

### Screenshots

Both screenshots show the deployed app with the same birth date. The result changes with the current date.

| Desktop | Mobile |
| :--- | :--- |
| <img src="docs/screenshots/desktop.png" alt="Desktop calculator with the arrow button on the right and the age below" width="720"> | <img src="docs/screenshots/mobile.png" alt="Mobile calculator with the arrow centered between the inputs and results" width="190"> |

## My process

### Built with

- React and TypeScript for the form, validation state, and results
- Tailwind CSS v4, CSS Grid, and Flexbox for responsive layouts
- Vite for development and production builds
- Node's built-in test runner for calendar calculations
- Vercel for deployment

I separated the [calendar logic](src/features/age-calculator/age.ts) from the [React components](src/features/age-calculator/components/). The calculation accepts a reference date, so the [tests](tests/age.test.mjs) can check the same result every day. For example, someone born on September 24, 1984 was 38 years, 3 months, and 26 days old on January 19, 2023.

### What I learned

**A valid day depends on the month and year.** JavaScript converts April 31 to May 1 automatically. Comparing the resulting day with the submitted day catches that rollover. The form then highlights all three fields and links them to one shared error message.

**Calendar days and elapsed hours are different.** I read today's date locally, then use UTC midnight for date arithmetic. This keeps a daylight saving change from adding or subtracting an hour when counting the remaining days.

### Challenges

The trickiest case was counting complete months when the starting day doesn't exist in the next month. I use the last available day in that month. For example, January 31 to February 29, 2024 counts as one month. On March 1, the result is one month and one day.

For accessibility, the form focuses the first invalid field. Screen readers get the final result without hearing every animation frame, and the counter skips the animation when reduced motion is enabled.

### Continued development

The next step is to add browser tests for keyboard submission, focus after validation errors, and reduced motion. I would also test the error messages at high zoom on narrow screens.

## Run locally

With Node.js 24 and npm installed, run these commands from the project directory.

| Command | Purpose |
| --- | --- |
| `npm ci` | Install the versions in the lockfile |
| `npm run dev` | Start the local development server |
| `node --test tests/age.test.mjs` | Check date validation, leap years, and month boundaries |
| `npm run lint` | Run ESLint |
| `npm run build` | Type-check and build for production |

## Author

AndresAntelo21 · [Frontend Mentor](https://www.frontendmentor.io/profile/AndresAntelo21) · [GitHub](https://github.com/AndresAntelo21)
