import { WHATSAPP_NUMBER, shop, sizes, moods, flowers, timeWindows, customSwatches } from '../data/site'

export const waLink = (text = '') => {
  const base = WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}` : 'https://wa.me/'
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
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

export function orderMessage(order) {
  const size = sizes.find((s) => s.id === order.size).label
  const flower = flowers.find((f) => f.id === order.flowers).label
  const slot = timeWindows.find((t) => t.id === order.time)?.label ?? ''
  const lines = [
    `Hi ${shop.name}! I'd like to order a bouquet 💐`,
    '',
    '*Bouquet*',
    `• Size: ${size}`,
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
  if (order.firstOrder) lines.push('', `This is my first order, so I'd like the ${shop.firstOrderDiscount}% first-order discount please 🙏`)
  lines.push('', 'Could you confirm the price and availability? Thank you!')
  return lines.join('\n')
}
