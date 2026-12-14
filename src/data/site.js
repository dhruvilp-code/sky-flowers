// Everything a non-developer should need to edit lives in this file.
// Anything marked TODO is a placeholder: confirm it with Sky Flowers before going live.

// The shop's number in international format, digits only (no +, spaces or dashes).
// Orders go to it as a text message first, with WhatsApp offered as a backup.
export const SHOP_NUMBER = '14254437105'
// How the number is written on the page.
export const SHOP_NUMBER_DISPLAY = '+1 (425) 443-7105'

export const shop = {
  name: 'Sky Flowers',
  tagline: 'Hand-wrapped bouquets',
  firstOrderDiscount: 10, // percent, from the shop
  credit: 'Concept site by Dhruvil Patel',
}

export const copy = {
  promo: 'First order? Take 10% off. We’ll add it when you order through the builder.',
  hero: {
    eyebrow: 'Hand-wrapped bouquets, ordered by text',
    titleStart: 'Bouquets made',
    titleAccent: 'for them,',
    titleEnd: 'not off a shelf.',
    body: 'Roses, tulips and seasonal stems in the colours you choose. Pick a size, tell us who it’s for, and we’ll handle the delivery.',
    primary: 'Build a bouquet',
    secondary: 'See our work',
  },
  builder: {
    eyebrow: 'Bouquet builder',
    title: 'Make it theirs',
    body: 'Six quick steps. Your order lands in your messages, ready to send.',
  },
  gallery: {
    eyebrow: 'Recent work',
    title: 'From the workbench',
    body: 'A few of the bouquets we’ve wrapped lately.',
  },
  how: {
    title: 'Ordering takes two minutes',
    body: 'The builder collects these four things. Prefer to just chat? Message us and we’ll sort it out.',
    steps: [
      { title: 'Your name', body: 'So we know who it’s from.' },
      { title: 'Recipient’s phone', body: 'For the driver, so the surprise isn’t spoiled.' },
      { title: 'Address', body: 'Where it’s going.' },
      { title: 'Delivery window', body: 'Pick a day and a time slot.' },
    ],
  },
  notes: [
    {
      title: 'Sending a surprise?',
      body: 'Use your name for the order and the recipient’s number for delivery. We won’t tell them who it’s from unless you want us to.',
    },
    {
      title: 'First time here?',
      body: 'Your first order is 10% off. Tick the box in the builder and it goes straight into your message.',
    },
  ],
}

// Sizes and prices from the shop (US dollars). `stems` only controls the drawing, not a real stem count.
export const sizes = [
  { id: 'small', label: 'Small', price: 65, blurb: 'A sweet hello', stems: 6, scale: 0.9 },
  { id: 'medium', label: 'Medium', price: 85, blurb: 'Birthdays, thank-yous', stems: 9, scale: 0.95 },
  { id: 'large', label: 'Large', price: 150, blurb: 'Go big', stems: 14, scale: 1 },
]

// $65, $76.50: whole dollars stay whole, anything else shows cents.
export const formatPrice = (n) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`

// Price after the first-order discount, rounded to the cent.
export const discounted = (price, percent) => Math.round(price * (100 - percent)) / 100

// Colour moods. `colors` are the flower colours; `paper` and `ribbon` dress the wrap.
export const moods = [
  {
    id: 'pastel',
    label: 'Soft pastels',
    blurb: 'Blush, cream and lilac.',
    colors: ['#f4b6c4', '#fff1d6', '#c9b8e8', '#f7cfd6'],
    paper: '#fff6f1',
    ribbon: '#b9a3e0',
    tint: ['#fbeae6', '#f1dcd8'],
  },
  {
    id: 'warm',
    label: 'Bright & warm',
    blurb: 'Orange, peach and coral. Loud in the best way.',
    colors: ['#f08e72', '#f7d1a0', '#e86f7e', '#ffb59c'],
    paper: '#ecd8c3',
    ribbon: '#d9674f',
    tint: ['#fcebdc', '#f6d6c3'],
  },
  {
    id: 'red',
    label: 'Classic red',
    blurb: 'Red with white accents. Hard to get wrong.',
    colors: ['#d93a4b', '#ffffff', '#b02a3e', '#e5525f'],
    paper: '#f7f1ea',
    ribbon: '#8f1f30',
    tint: ['#f8e7e3', '#efd3cf'],
  },
  {
    id: 'custom',
    label: 'Your colours',
    blurb: 'Pick up to three and we’ll match them.',
    colors: null, // comes from the swatches below
    paper: '#f3e7da',
    ribbon: '#2f4a3a',
    tint: ['#f4efe6', '#e8e4d6'],
  },
]

export const customSwatches = [
  { name: 'Blush', hex: '#f4b6c4' },
  { name: 'Hot pink', hex: '#e8608a' },
  { name: 'Red', hex: '#d93a4b' },
  { name: 'Coral', hex: '#f08e72' },
  { name: 'Peach', hex: '#f7c9a0' },
  { name: 'Butter yellow', hex: '#f6e08a' },
  { name: 'Cream', hex: '#fff1d6' },
  { name: 'White', hex: '#ffffff' },
  { name: 'Lilac', hex: '#c9b8e8' },
  { name: 'Purple', hex: '#8e6cc4' },
  { name: 'Sky blue', hex: '#a9c4ec' },
  { name: 'Burgundy', hex: '#8f1f30' },
]

export const flowers = [
  { id: 'tulips', label: 'Tulips', blurb: 'Clean, cheerful, spring-y.' },
  { id: 'roses', label: 'Roses', blurb: 'Classic and full.' },
  { id: 'mixed', label: 'Mixed', blurb: 'Roses, tulips and seasonal stems. Our pick.' },
]

// TODO: confirm real delivery slots with the shop. These are placeholders.
export const timeWindows = [
  { id: 'morning', label: 'Morning', hint: 'Placeholder slot' },
  { id: 'afternoon', label: 'Afternoon', hint: 'Placeholder slot' },
  { id: 'evening', label: 'Evening', hint: 'Placeholder slot' },
]

export const cardMessageMax = 200

// Gallery: any images in /public/photos are shown automatically (filename order).
// Add alt text / captions by filename here, e.g. '01.jpg': 'Pastel tulips, Medium size'.
export const photoCaptions = {
  '01.jpg': 'A huge round bouquet of red, blush and white roses in white wrap',
  '02.jpg': 'Pink and blue hydrangeas with cream roses, peach roses and delphinium',
  '03.jpg': 'Red and lavender roses, alternated, in white paper',
  '04.jpg': 'Sunflowers, blue hydrangeas and cream roses with a pale blue ribbon',
  '05.jpg': 'Peach garden roses wrapped in white',
  '06.jpg': 'Pink roses and pink lilies with baby’s breath and eucalyptus',
}

// How many "photo coming soon" slots to show while /public/photos is empty.
export const placeholderSlots = 6
