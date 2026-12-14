import { SHOP_NUMBER, discounted, formatPrice, shop, sizes, moods, flowers, timeWindows, customSwatches } from '../data/site'

export const waLink = (text = '') => {
  const base = `https://wa.me/${SHOP_NUMBER}`
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
}

// Opens the phone's own texting app (iMessage, Google Messages, ...).
// `?&body=` is the form both iPhone and Android accept.
export const smsLink = (text = '') => {
  const base = `sms:+${SHOP_NUMBER}`
  return text ? `${base}?&body=${encodeURIComponent(text)}` : base
}

export const formatDate = (iso) =>
  iso
    ? new Date(iso + 'T12:00:00').toLocaleDateString('en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : ''

export const moodText = (order) => {
  const mood = moods.find((m) => m.id === order.mood)
  if (order.mood !== 'custom') return mood.label
  const names = order.customColors.map((hex) => customSwatches.find((s) => s.hex === hex)?.name).filter(Boolean)
  const parts = [names.length ? `Custom: ${names.join(', ')}` : 'Custom colours']
  if (order.colorNote.trim()) parts.push(`(${order.colorNote.trim()})`)
  return parts.join(' ')
}

// `plain` drops WhatsApp's *bold* markers, which show up as stray asterisks in a normal text.
export function orderMessage(order, { plain = false } = {}) {
  const { label: size, price } = sizes.find((s) => s.id === order.size)
  const flower = flowers.find((f) => f.id === order.flowers).label
  const slot = timeWindows.find((t) => t.id === order.time)?.label ?? ''
  const lines = [
    `Hi ${shop.name}! I'd like to order a bouquet 💐`,
    '',
    '*Bouquet*',
    `• Size: ${size} (${formatPrice(price)})`,
    `• Colours: ${moodText(order)}`,
    `• Flowers: ${flower}`,
    '',
    '*Delivery*',
    `• From: ${order.name.trim()}`,
    `• Recipient's phone: ${order.phone.trim()}`,
    `• Address: ${order.address.trim().replace(/\s*\n\s*/g, ', ')}`,
    `• Date: ${formatDate(order.date)}`,
    `• Time: ${slot}`,
  ]
  if (order.surprise) lines.push("• It's a surprise: please don't tell them who it's from")
  if (order.card.trim()) lines.push('', '*Card message*', `"${order.card.trim()}"`)
  if (order.firstOrder)
    lines.push(
      '',
      `This is my first order, so I'd like the ${shop.firstOrderDiscount}% first-order discount please 🙏 (${formatPrice(price)} → ${formatPrice(discounted(price, shop.firstOrderDiscount))})`,
    )
  lines.push('', 'Could you confirm availability? Thank you!')
  const text = lines.join('\n')
  return plain ? text.replace(/\*/g, '') : text
}
