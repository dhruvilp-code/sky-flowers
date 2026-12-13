import { m } from 'framer-motion'

// Fades content up as it scrolls into view. MotionConfig drops the movement for reduced-motion users.
export default function Reveal({ as = 'div', delay = 0, y = 22, className, children, ...rest }) {
  const C = m[as]
  return (
    <C
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </C>
  )
}
