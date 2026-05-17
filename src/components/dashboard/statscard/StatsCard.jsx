import "./statscard.css";
import { motion } from "framer-motion";
const StatsCard = ({ title, value, icon, cls }) => {
  return (
    <motion.div
      className={`stats-card ${cls}`}
      initial={{
        opacity: 0,
        scale: 0.9,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      transition={{
        duration: 0.4,
      }}
    >
      <div className={`stats-top ${cls}`}>
        <div className="stats-icon">{icon}</div>
      </div>

      <div className={`stats-info ${cls}`}>
        <h3>{title}</h3>

        <h1>{value}</h1>
      </div>
    </motion.div>
  );
};

export default StatsCard;
