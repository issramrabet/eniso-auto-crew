import { motion } from 'framer-motion'

// One consistent heading block (title + one line of context) for every section.
export default function SectionHeader({ title, lead, id }) {
  return (
    <motion.header
      className="section-head"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <h2 id={id} className="section-heading section-head__title">
        {title}
      </h2>
      {lead && <p className="section-head__lead">{lead}</p>}
    </motion.header>
  )
}
