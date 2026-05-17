import "./MemberProfileModal.css";

import { motion, AnimatePresence } from "framer-motion";

import { X, Phone, Calendar, CreditCard, Dumbbell } from "lucide-react";

const MemberProfileModal = ({ open, setOpen, member }) => {
  if (!open || !member) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="profile-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setOpen(false)}
      />

      <motion.div
        className="profile-modal"
        initial={{
          opacity: 0,
          scale: 0.8,
          y: "-40%",
          x: "-40%",
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: "-50%",
          x: "-50%",
        }}
        exit={{
          opacity: 0,
          scale: 0.8,
          y: "-40%",
          x: "-40%",
        }}
        transition={{
          duration: 0.3,
        }}
      >
        {/* CLOSE */}

        <button className="profile-close" onClick={() => setOpen(false)}>
          <X size={24} />
        </button>

        {/* HEADER */}

        <div className="profile-header">
          <img
            src={member.image || "https://i.pravatar.cc/300"}
            alt={member.name}
          />

          <div>
            <h2>{member.name}</h2>

            <span
              className={
                member.status === "active"
                  ? "profile-status active-status"
                  : "profile-status inactive-status"
              }
            >
              {member.status}
            </span>
          </div>
        </div>

        {/* BODY */}

        <div className="profile-grid">
          <div className="profile-card">
            <Phone size={20} />

            <div>
              <h4>Phone</h4>

              <p>{member.phone}</p>
            </div>
          </div>

          <div className="profile-card">
            <CreditCard size={20} />

            <div>
              <h4>Plan</h4>

              <p>{member.plan}</p>
            </div>
          </div>

          <div className="profile-card">
            <Dumbbell size={20} />

            <div>
              <h4>Workout</h4>

              <p>{member.workoutTime}</p>
            </div>
          </div>

          <div className="profile-card">
            <Calendar size={20} />

            <div>
              <h4>Remaining</h4>

              <p>{member.remainingDays} Days</p>
            </div>
          </div>
        </div>

        {/* DATES */}

        <div className="dates-section">
          <div>
            <h4>Start Date</h4>

            <p>
              {member.startDate
                ? new Date(member.startDate).toLocaleDateString()
                : "--"}
            </p>
          </div>

          <div>
            <h4>End Date</h4>

            <p>
              {member.endDate
                ? new Date(member.endDate).toLocaleDateString()
                : "--"}
            </p>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default MemberProfileModal;
