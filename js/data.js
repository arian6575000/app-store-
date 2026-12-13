/*
 * Static store data. Edit this file to change what the store shows.
 * All names, versions, sizes, dates and descriptions are PLACEHOLDERS for layout: review and correct them.
 *
 * Feature `art` picks the illustration: ruler, calendar, wallet, offline, devices, shield, bolt,
 * chart, box, users, home, phone, file, palette, book, gamepad.
 *
 * Screenshots: put images in assets/<app-id>/ and list them in `screenshots`,
 * e.g. ['assets/darzihub/1.png']. While empty, generated placeholder screens are shown.
 * downloadUrl stays null until real releases are linked.
 */
window.STORE = {
  name: 'Nova Store',
  headline: ['All our apps,', 'always up to date.'],
  heroText: 'Download once. New versions arrive on their own, straight from this store.',
  footer: '© 2026 Nova Store. All rights reserved.',
  brand: ['#6c4cff', '#ff6f91'],
  categories: ['All', 'Business', 'Health', 'Productivity', 'Games'],
  perks: [
    { art: 'bolt', title: 'Updates arrive on their own', text: 'When we publish a new version, your app tells you and downloads it in the background. You only tap Install.', points: ['Update notice inside the app', 'Downloads quietly in the background', 'Release notes before you install'] },
    { art: 'shield', title: 'Every download is checked', text: 'Each file is signed by us and checked before it installs, so you always get the real app and not a copy.', points: ['Same signature on every version', 'Checksum shown for each release', 'No ads and no extra installers'] },
    { art: 'offline', title: 'Made for weak internet', text: 'Our apps keep working without a connection. Your data stays on your phone and the internet is only needed to update.', points: ['Works fully offline', 'Small downloads', 'Your data stays on your device'] }
  ],
  apps: [
    {
      id: 'darzihub', name: 'DarziHub', category: 'Business', icon: 'scissors', colors: ['#8b5cf6', '#ec4899'],
      tagline: 'Run your tailoring shop without paper registers',
      version: '1.0.0', date: '2026-11-20', size: '48 MB', platform: 'Android', isNew: true, downloadUrl: null,
      about: 'Measurements, orders, delivery dates and payments in one app.',
      features: [
        { art: 'ruler', title: 'Measurements saved for every customer', text: 'Write a customer measurements once and reuse them for every repeat order. No more searching through old notebooks.', points: ['Separate sizes for each garment type', 'Find any customer by name or phone', 'Copy measurements into a new order'] },
        { art: 'calendar', title: 'Know what is due today', text: 'See which suits are due today, this week or already late, and remind customers before the delivery date.', points: ['Today, week and overdue views', 'Delivery date on every order', 'Mark orders ready or delivered'] },
        { art: 'wallet', title: 'Payments and balance, always clear', text: 'Record the advance and the remaining balance for each order and see who still owes you.', points: ['Advance and balance per order', 'Daily cash summary', 'Share a receipt in one tap'] },
        { art: 'offline', title: 'Works without internet', text: 'The app runs fully on your phone, so a slow connection in the shop never stops your work.', points: ['No account needed to start', 'Data stays on your device', 'Back up whenever you choose'] }
      ],
      releases: [
        { v: '1.0.0', date: '2026-11-20', new: ['Customer and measurement book', 'Order and delivery tracking', 'Payment and balance records'], improved: ['Faster search across customers'], fixed: [] },
        { v: '0.9.0', date: '2026-11-05', new: ['Receipt sharing'], improved: ['Smoother list scrolling'], fixed: ['Date picker showing the wrong month'] }
      ]
    },
    {
      id: 'restaurant-pos', name: 'Restaurant POS', category: 'Business', icon: 'utensils', colors: ['#f97316', '#ef4444'],
      tagline: 'Orders, tables and billing for restaurants',
      version: '1.2.0', date: '2026-12-02', size: '62 MB', platform: 'Android', isNew: true, downloadUrl: null,
      about: 'Take orders at the table and bill from the counter.',
      features: [
        { art: 'devices', title: 'Waiter phones linked to the counter', text: 'Connect several phones to the main device over your local network, so everyone sees the same orders even without internet.', points: ['Pair devices in seconds', 'Orders appear on the counter at once', 'Works on the shop Wi-Fi only'] },
        { art: 'shield', title: 'The right access for each person', text: 'Give cashiers, waiters and managers only the screens they need, protected by their own PIN.', points: ['Cashier, waiter and manager roles', 'PIN for every staff member', 'Discounts need manager approval'] },
        { art: 'bolt', title: 'Close a table in a few taps', text: 'Split the bill by item, apply a discount and print or share the receipt without leaving the table screen.', points: ['Split bill by item or by person', 'Kitchen order slip', 'Print or share the bill'] },
        { art: 'chart', title: 'Today sales at a glance', text: 'See what you sold today, which dishes sell best and how each shift went.', points: ['Daily and monthly totals', 'Best-selling items', 'Sales by staff member'] }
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
      about: 'Sell, track stock and see daily totals without a computer.',
      features: [
        { art: 'bolt', title: 'Fast checkout', text: 'Search or scan an item, take payment and hand over the receipt in a few seconds.', points: ['Search by name or scan a barcode', 'Cash, card and credit sales', 'Print or share the receipt'] },
        { art: 'box', title: 'Stock you can trust', text: 'Every sale updates your stock, so you know what is running low before it runs out.', points: ['Low stock warnings', 'Add new stock in one screen', 'Item list with prices'] },
        { art: 'chart', title: 'Reports without spreadsheets', text: 'Daily and monthly totals and best sellers are ready when you close the shop.', points: ['Daily and monthly sales', 'Profit per item', 'Export a summary'] },
        { art: 'offline', title: 'Sells offline', text: 'The register never waits for the internet. Sell now and back up later.', points: ['No connection needed', 'Data stays on your phone', 'Simple backup file'] }
      ],
      releases: [
        { v: '1.0.0', date: '2026-12-10', new: ['Sales register', 'Inventory list', 'Daily report'], improved: [], fixed: [] }
      ]
    },
    {
      id: 'retailx-crm', name: 'RetailX CRM', category: 'Business', icon: 'users', colors: ['#14b8a6', '#3b82f6'],
      tagline: 'Keep every customer conversation in one place',
      version: '1.1.0', date: '2026-11-25', size: '39 MB', platform: 'Android', isNew: false, downloadUrl: null,
      about: 'An offline CRM for small businesses.',
      features: [
        { art: 'users', title: 'Every contact, with its history', text: 'Leads and customers sit together with their notes, calls and past orders, so you never ask the same question twice.', points: ['Notes on every contact', 'Import from your phone contacts', 'Tags to group customers'] },
        { art: 'calendar', title: 'Follow-ups that do not slip', text: 'Set a reminder when a customer asks you to call back and get a notice on the day.', points: ['Reminder with date and time', 'List of calls due today', 'Mark follow-ups as done'] },
        { art: 'shield', title: 'Private by design', text: 'Your customer list stays on your device. Nothing is uploaded unless you back it up yourself.', points: ['Optional app lock', 'No account required', 'Manual backup and restore'] }
      ],
      releases: [
        { v: '1.1.0', date: '2026-11-25', new: ['Follow-up reminders'], improved: ['Faster contact import'], fixed: ['Notes not saving after rotating the phone'] },
        { v: '1.0.0', date: '2026-11-15', new: ['First release'], improved: [], fixed: [] }
      ]
    },
    {
      id: 'estateflow', name: 'EstateFlow', category: 'Business', icon: 'home', colors: ['#22c55e', '#0ea5e9'],
      tagline: 'Properties, clients and deals for real estate dealers',
      version: '1.0.0', date: '2026-11-28', size: '52 MB', platform: 'Android', isNew: false, downloadUrl: null,
      about: 'Listings, clients and deal progress for property dealers.',
      features: [
        { art: 'home', title: 'Every property in one list', text: 'Keep the details, photos and asking price of each property handy, and share them with a client in seconds.', points: ['Photos and location notes', 'Status: available, booked, sold', 'Filter by area and price'] },
        { art: 'users', title: 'Match buyers with the right listing', text: 'Note what each buyer wants and see which of your listings fit, then track every deal step by step.', points: ['Buyer and seller records', 'Deal stages from first visit to closing', 'Next action on each deal'] },
        { art: 'offline', title: 'Works on site', text: 'Open listings and add notes while standing in front of the property, even with no signal.', points: ['Fully offline', 'Fast on older phones', 'Backup when you are back online'] }
      ],
      releases: [
        { v: '1.0.0', date: '2026-11-28', new: ['Listings', 'Clients', 'Deal tracking'], improved: [], fixed: [] }
      ]
    },
    {
      id: 'mobilix', name: 'Mobilix', category: 'Business', icon: 'phone', colors: ['#a855f7', '#06b6d4'],
      tagline: 'Buy, sell and track phones for your mobile shop',
      version: '1.0.0', date: '2026-11-22', size: '44 MB', platform: 'Android', isNew: false, downloadUrl: null,
      about: 'New and used phone records with a clear shop ledger.',
      features: [
        { art: 'phone', title: 'A record for every phone', text: 'Save the model, IMEI, condition and price for each phone you buy or sell.', points: ['IMEI and condition notes', 'New and used stock together', 'Search by model or IMEI'] },
        { art: 'wallet', title: 'A ledger that balances', text: 'See your shop balance and who owes what, with every payment written down.', points: ['Customer and supplier balances', 'Cash in and cash out', 'Full payment history'] },
        { art: 'chart', title: 'Know your profit', text: 'See the profit on each phone and your total for the month.', points: ['Profit per phone', 'Monthly summary', 'Best selling brands'] }
      ],
      releases: [
        { v: '1.0.0', date: '2026-11-22', new: ['Buy and sell flow', 'Shop ledger'], improved: [], fixed: [] }
      ]
    },
    {
      id: 'bp-journey', name: 'BP Journey', category: 'Health', icon: 'heart', colors: ['#ef4444', '#f472b6'],
      tagline: 'Track your blood pressure over time',
      version: '1.0.0', date: '2026-10-30', size: '30 MB', platform: 'Android', isNew: false, downloadUrl: null,
      about: 'Log readings in seconds and see how they change.',
      features: [
        { art: 'chart', title: 'Trends you can read', text: 'Simple charts show how your readings change over weeks and months.', points: ['Line chart of every reading', 'Weekly and monthly averages', 'Highlights for high readings'] },
        { art: 'calendar', title: 'A daily log in seconds', text: 'Add your morning and evening readings with a few taps and set a reminder to measure.', points: ['Quick entry screen', 'Daily reminder', 'Notes for each reading'] },
        { art: 'shield', title: 'Your health data stays yours', text: 'Readings stay on your phone. Share a summary with your doctor only when you decide to.', points: ['No sign-up', 'Stored on your device', 'Export a summary to share'] }
      ],
      releases: [
        { v: '1.0.0', date: '2026-10-30', new: ['Reading log', 'Trend charts'], improved: [], fixed: [] }
      ]
    },
    {
      id: 'contracthub', name: 'ContractHub', category: 'Productivity', icon: 'file', colors: ['#3b82f6', '#8b5cf6'],
      tagline: 'Keep contracts and their deadlines organised',
      version: '1.0.0', date: '2026-11-02', size: '35 MB', platform: 'Android', isNew: false, downloadUrl: null,
      about: 'Store contracts and never miss a renewal.',
      features: [
        { art: 'file', title: 'Every agreement in one place', text: 'Add a contract with its parties, amount and dates, and find it again in seconds.', points: ['Attach photos or PDFs', 'Search by name or party', 'Group by client or project'] },
        { art: 'calendar', title: 'Reminders before it expires', text: 'Get a notice before a contract ends so you can renew or renegotiate in time.', points: ['Choose how early to be reminded', 'Calendar of upcoming deadlines', 'Renewal history'] },
        { art: 'shield', title: 'Stays on your device', text: 'Your documents are not uploaded anywhere. Lock the app if you share the phone.', points: ['Optional app lock', 'No account needed', 'Manual backup'] }
      ],
      releases: [
        { v: '1.0.0', date: '2026-11-02', new: ['Contract list', 'Renewal reminders'], improved: [], fixed: [] }
      ]
    },
    {
      id: 'urdu-literary', name: 'Urdu Literary Diary', category: 'Productivity', icon: 'book', colors: ['#d97706', '#be123c'],
      tagline: 'Write and design beautiful Urdu cards',
      version: '1.3.0', date: '2026-11-30', size: '58 MB', platform: 'Android', isNew: false, downloadUrl: null,
      about: 'A diary and card studio with a fully Urdu interface.',
      features: [
        { art: 'palette', title: 'A studio for shareable cards', text: 'Pick a font, colours and a layout, then turn your verse or thought into a picture you can share.', points: ['Nastaleeq and other fonts', 'Colours, backgrounds and borders', 'Save and share as an image'] },
        { art: 'book', title: 'A diary that stays in order', text: 'Keep your writing sorted by date and come back to any page when you want.', points: ['One page per day', 'Search your old entries', 'Favourite lines in one list'] },
        { art: 'offline', title: 'Write anywhere', text: 'No internet is needed to write or design. Your pages stay on your phone.', points: ['Fully offline', 'Fully Urdu interface', 'Backup when you choose'] }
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
      about: 'A funny endless runner. Jump, dodge and go further.',
      features: [
        { art: 'gamepad', title: 'One tap to play', text: 'Easy to learn and hard to put down. Tap to jump and keep running as the road gets busier.', points: ['Simple one-tap control', 'Short rounds', 'Funny road obstacles'] },
        { art: 'chart', title: 'Beat your own record', text: 'Your best distance is saved, so every run is a chance to go a little further.', points: ['High score saved', 'Distance shown as you run', 'Faster pace as you go'] },
        { art: 'offline', title: 'Play offline', text: 'No login and no internet needed. Open the game and run.', points: ['Works without a connection', 'No account', 'Light on battery'] }
      ],
      releases: [
        { v: '1.0.0', date: '2026-11-03', new: ['First release'], improved: [], fixed: [] }
      ]
    }
  ]
};
