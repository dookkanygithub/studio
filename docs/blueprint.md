# **App Name**: Mahnfazaty

## Core Features:

- Single-View Dashboard: A high-clarity main screen showing the current balance, total income, and total expenses in vibrant top-aligned cards.
- Dynamic Transaction Log: An organized list displaying transaction type, amount, category, and timestamps with immediate delete functionality.
- Bimodal Entry Forms: Simplified input fields specifically optimized for adding income or categorized expenses like electricity, groceries, and medical.
- Automated Financial Summary Tool: A feature powered by generative AI that acts as a tool to provide a single, supportive sentence of advice based on the day's transaction patterns.
- Instant Balance Calculation: Logic that recalculates all totals instantly as soon as an item is added or removed without requiring a page refresh.
- LocalStorage Data Persistence: Full storage management within the browser to ensure user data remains safe and available across sessions without needing a login.

## Style Guidelines:

- Primary color is a Deep Slate Blue (#2D3E50) for a sense of financial stability. Background is a very light Cool Grey (#F1F4F9) to provide maximum readability.
- Accent colors follow strict functional roles: Emerald Green (#2E7D32) for income indicators and Crimson Red (#C62828) for expense highlights.
- Headline and body font: 'PT Sans', a humanist sans-serif chosen for its warmth and approachability, making financial data less intimidating for beginners.
- Simple, solid-fill line icons for transaction categories like internet, food, and water to keep the mobile-first interface clean and legible.
- Mobile-first stack architecture where interactive forms are separated by white space to prevent accidental taps, prioritizing the numeric summary at the top.
- Micro-transitions like a soft scale-up for new transactions added to the list and a smooth slide-out for deleted items.