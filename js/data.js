/*
 * Static store data. Edit this file to change what the store shows.
 * Placeholder text and numbers are for layout only: review and correct them.
 *
 * Screenshots: put real images in assets/<app-id>/ and list them in `screenshots`,
 * for example ['assets/darzihub/1.png', 'assets/darzihub/2.png'].
 * While the list is empty, generated placeholder screens are shown.
 * downloadUrl stays null until real releases are linked.
 */
window.STORE = {
  name: 'Nova Store',
  tagline: 'All our apps in one place',
  heroTitle: 'Apps built to <span class="grad">get work done</span>',
  heroText: 'Fast, offline-friendly Android apps. Pick one, read what is new, and download the latest version.',
  footer: '© 2026 Nova Store. All rights reserved.',
  categories: ['All', 'Business', 'Health', 'Productivity', 'Games'],
  apps: [
    {
      id: 'darzihub', name: 'DarziHub', category: 'Business', icon: 'scissors', colors: ['#8b5cf6', '#ec4899'],
      tagline: 'Run your tailoring shop without paper registers',
      version: '1.0.0', date: '2026-11-20', size: '48 MB', platform: 'Android', isNew: true, downloadUrl: null,
      about: 'DarziHub keeps customer measurements, orders, delivery dates and payments in one app, so nothing is lost in a notebook. Built for tailors and boutiques who want a clear view of every order.',
      benefits: [
        { icon: 'ruler', title: 'Measurements saved', text: 'Store every customer\'s measurements and reuse them for repeat orders.' },
        { icon: 'calendar', title: 'Delivery tracking', text: 'See which suits are due today, this week or overdue.' },
        { icon: 'wallet', title: 'Payments and balance', text: 'Record advances and remaining balance for each order.' },
        { icon: 'offline', title: 'Works offline', text: 'No internet needed in the shop. Your data stays on your phone.' }
      ],
      releases: [
        { v: '1.0.0', date: '2026-11-20', new: ['Customer and measurement book', 'Order and delivery tracking', 'Payment and balance records'], improved: ['Faster search across customers'], fixed: [] },
        { v: '0.9.0', date: '2026-11-05', new: ['Receipt sharing'], improved: ['Smoother list scrolling'], fixed: ['Date picker showing wrong month'] }
      ]
    },
    {
      id: 'restaurant-pos', name: 'Restaurant POS', category: 'Business', icon: 'utensils', colors: ['#f97316', '#ef4444'],
      tagline: 'Orders, tables and billing for restaurants',
      version: '1.2.0', date: '2026-12-02', size: '62 MB', platform: 'Android', isNew: true, downloadUrl: null,
      about: 'Take orders at the table, send them to the counter and print the bill. Link several phones together so waiters and the cashier always see the same orders, even without internet.',
      benefits: [
        { icon: 'devices', title: 'Multi-device sync', text: 'Connect waiter phones to the main device over the local network.' },
        { icon: 'shield', title: 'Staff roles', text: 'Give cashiers, waiters and managers only the access they need.' },
        { icon: 'bolt', title: 'Quick billing', text: 'Split bills, apply discounts and close a table in a few taps.' },
        { icon: 'chart', title: 'Daily sales', text: 'See today\'s sales and best-selling items at a glance.' }
      ],
      releases: [
        { v: '1.2.0', date: '2026-12-02', new: ['Split bill by item', 'Kitchen order slip'], improved: ['Device pairing is faster'], fixed: ['Table status not refreshing'] },
        { v: '1.1.0', date: '2026-11-18', new: ['Role-based access'], improved: ['Cleaner order screen'], fixed: [] },
        { v: '1.0.0', date: '2026-11-12', new: ['First release'], improved: [], fixed: [] }
      ]
    },
    {
      id: 'dpos', name: 'D POS', category: 'Business', icon: 'cart', colors: ['#0ea5e9', '#6366f1'],
      tagline: 'A simple retail register in your pocket',
      version: '1.0.0', date: '2026-12-10', size: '41 MB', platform: 'Android', isNew: true, downloadUrl: null,
      about: 'Scan or search items, make a sale and give a receipt. D POS is a light register for small shops that need stock and daily sales without a computer.',
      benefits: [
        { icon: 'bolt', title: 'Fast checkout', text: 'Add items, take payment and print or share the receipt quickly.' },
        { icon: 'box', title: 'Stock control', text: 'Know what is running low before it runs out.' },
        { icon: 'chart', title: 'Sales reports', text: 'Daily and monthly totals without any spreadsheet work.' },
        { icon: 'offline', title: 'Offline first', text: 'Sell even when the internet is down.' }
      ],
      releases: [
        { v: '1.0.0', date: '2026-12-10', new: ['Sales register', 'Inventory list', 'Daily report'], improved: [], fixed: [] }
      ]
    },
    {
      id: 'retailx-crm', name: 'RetailX CRM', category: 'Business', icon: 'users', colors: ['#14b8a6', '#3b82f6'],
      tagline: 'Keep every customer conversation in one place',
      version: '1.1.0', date: '2026-11-25', size: '39 MB', platform: 'Android', isNew: false, downloadUrl: null,
      about: 'An offline CRM for small businesses. Track leads, follow-ups and customer notes so no enquiry is forgotten.',
      benefits: [
        { icon: 'users', title: 'All contacts together', text: 'Leads and customers with their full history.' },
        { icon: 'calendar', title: 'Follow-up reminders', text: 'Get reminded when it is time to call back.' },
        { icon: 'shield', title: 'Private by design', text: 'Your customer data stays on your device.' }
      ],
      releases: [
        { v: '1.1.0', date: '2026-11-25', new: ['Follow-up reminders'], improved: ['Faster contact import'], fixed: ['Notes not saving on rotate'] },
        { v: '1.0.0', date: '2026-11-15', new: ['First release'], improved: [], fixed: [] }
      ]
    },
    {
      id: 'estateflow', name: 'EstateFlow', category: 'Business', icon: 'home', colors: ['#22c55e', '#0ea5e9'],
      tagline: 'Properties, clients and deals for real estate dealers',
      version: '1.0.0', date: '2026-11-28', size: '52 MB', platform: 'Android', isNew: false, downloadUrl: null,
      about: 'Manage property listings, buyers, sellers and deal progress in an offline-first app made for property dealers.',
      benefits: [
        { icon: 'home', title: 'Property listings', text: 'Keep details and photos of every property handy.' },
        { icon: 'users', title: 'Client matching', text: 'Link buyers and sellers to the right listings.' },
        { icon: 'offline', title: 'Offline first', text: 'Works on site with weak or no signal.' }
      ],
      releases: [
        { v: '1.0.0', date: '2026-11-28', new: ['Listings', 'Clients', 'Deal tracking'], improved: [], fixed: [] }
      ]
    },
    {
      id: 'mobilix', name: 'Mobilix', category: 'Business', icon: 'phone', colors: ['#a855f7', '#06b6d4'],
      tagline: 'Buy, sell and track phones for your mobile shop',
      version: '1.0.0', date: '2026-11-22', size: '44 MB', platform: 'Android', isNew: false, downloadUrl: null,
      about: 'Record new and used phone purchases and sales, and keep the shop balance and ledger clear.',
      benefits: [
        { icon: 'phone', title: 'Phone records', text: 'IMEI, condition and price for every phone.' },
        { icon: 'wallet', title: 'Shop ledger', text: 'Know your balance and who owes what.' },
        { icon: 'chart', title: 'Profit view', text: 'See profit per phone and per month.' }
      ],
      releases: [
        { v: '1.0.0', date: '2026-11-22', new: ['Buy and sell flow', 'Ledger'], improved: [], fixed: [] }
      ]
    },
    {
      id: 'bp-journey', name: 'BP Journey', category: 'Health', icon: 'heart', colors: ['#ef4444', '#f472b6'],
      tagline: 'Track your blood pressure over time',
      version: '1.0.0', date: '2026-10-30', size: '30 MB', platform: 'Android', isNew: false, downloadUrl: null,
      about: 'Log readings in seconds and see simple charts of how your blood pressure changes. Share the history with your doctor.',
      benefits: [
        { icon: 'chart', title: 'Clear trends', text: 'Charts that make changes easy to see.' },
        { icon: 'calendar', title: 'Daily log', text: 'Add morning and evening readings quickly.' },
        { icon: 'shield', title: 'Private', text: 'Your health data stays on your phone.' }
      ],
      releases: [
        { v: '1.0.0', date: '2026-10-30', new: ['Reading log', 'Trend charts'], improved: [], fixed: [] }
      ]
    },
    {
      id: 'contracthub', name: 'ContractHub', category: 'Productivity', icon: 'file', colors: ['#3b82f6', '#8b5cf6'],
      tagline: 'Keep contracts and their deadlines organised',
      version: '1.0.0', date: '2026-11-02', size: '35 MB', platform: 'Android', isNew: false, downloadUrl: null,
      about: 'Store contracts, see renewal dates and never miss an important deadline.',
      benefits: [
        { icon: 'file', title: 'One place for contracts', text: 'Find any agreement in seconds.' },
        { icon: 'calendar', title: 'Renewal alerts', text: 'Be reminded before a contract expires.' },
        { icon: 'shield', title: 'Stays on device', text: 'Documents are not uploaded anywhere.' }
      ],
      releases: [
        { v: '1.0.0', date: '2026-11-02', new: ['Contract list', 'Renewal reminders'], improved: [], fixed: [] }
      ]
    },
    {
      id: 'urdu-literary', name: 'Urdu Literary Diary', category: 'Productivity', icon: 'book', colors: ['#d97706', '#be123c'],
      tagline: 'Write and design beautiful Urdu cards',
      version: '1.3.0', date: '2026-11-30', size: '58 MB', platform: 'Android', isNew: false, downloadUrl: null,
      about: 'A diary and card studio with a fully Urdu interface. Write poetry and thoughts, style them and share as pictures.',
      benefits: [
        { icon: 'palette', title: 'Card studio', text: 'Fonts, colours and layouts for shareable cards.' },
        { icon: 'book', title: 'Personal diary', text: 'Keep your writing organised by date.' },
        { icon: 'offline', title: 'No internet needed', text: 'Write anywhere, anytime.' }
      ],
      releases: [
        { v: '1.3.0', date: '2026-11-30', new: ['Advanced card studio'], improved: ['Nastaleeq text rendering'], fixed: [] },
        { v: '1.0.0', date: '2026-11-21', new: ['First release'], improved: [], fixed: [] }
      ]
    },
    {
      id: 'sindh-pole-runner', name: 'Sindh Pole Runner', category: 'Games', icon: 'gamepad', colors: ['#f59e0b', '#10b981'],
      tagline: 'Dodge the poles. Beat your best run.',
      version: '1.0.0', date: '2026-11-03', size: '70 MB', platform: 'Android', isNew: false, downloadUrl: null,
      about: 'A funny endless runner. Keep running, jump over obstacles and try to beat your high score.',
      benefits: [
        { icon: 'bolt', title: 'One-tap fun', text: 'Easy to learn, hard to put down.' },
        { icon: 'chart', title: 'High scores', text: 'Challenge yourself to go further each run.' },
        { icon: 'offline', title: 'Play offline', text: 'No internet or login needed.' }
      ],
      releases: [
        { v: '1.0.0', date: '2026-11-03', new: ['First release'], improved: [], fixed: [] }
      ]
    }
  ]
};
