// import { ReactNode } from 'react';
// import { motion } from 'framer-motion';

// interface StaggerProps {
//   children: ReactNode;
//   staggerDelay?: number;
//   className?: string;
// }

// export function StaggerContainer({ children, staggerDelay = 0.1, className = '' }: StaggerProps) {
//   return (
//     <motion.div
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, margin: '-60px' }}
//       variants={{
//         hidden: {},
//         visible: {
//           transition: {
//             staggerChildren: staggerDelay,
//           },
//         },
//       }}
//       className={className}
//     >
//       {children}
//     </motion.div>
//   );
// }

// export function StaggerItem({ children, className = '' }: { children: ReactNode; className?: string }) {
//   return (
//     <motion.div
//       variants={{
//         hidden: { opacity: 0, y: 30 },
//         visible: {
//           opacity: 1,
//           y: 0,
//           transition: {
//             duration: 0.5,
//             ease: [0.25, 0.1, 0.25, 1],
//           },
//         },
//       }}
//       className={className}
//     >
//       {children}
//     </motion.div>
//   );
// }