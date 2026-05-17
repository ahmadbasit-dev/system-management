import "./Toast.css";

import { motion, AnimatePresence } from "framer-motion";

import { CheckCircle, AlertCircle, AlertTriangle, X } from "lucide-react";

const Toast = ({ toast, removeToast }) => {
  /* ICONS */

  const icons = {
    success: <CheckCircle size={20} />,

    error: <AlertCircle size={20} />,

    warning: <AlertTriangle size={20} />,
  };

  return (
    <AnimatePresence>
      <motion.div
        className={`toast toast-${toast.type}`}
        initial={{
          opacity: 0,
          x: 100,
          scale: 0.9,
        }}
        animate={{
          opacity: 1,
          x: 0,
          scale: 1,
        }}
        exit={{
          opacity: 0,
          x: 100,
          scale: 0.9,
        }}
        transition={{
          duration: 0.25,
        }}
      >
        {/* LEFT */}

        <div className="toast-left">
          <div className="toast-icon">{icons[toast.type]}</div>

          <p>{toast.message}</p>
        </div>

        {/* CLOSE */}

        <button className="toast-close" onClick={() => removeToast(toast.id)}>
          <X size={18} />
        </button>
      </motion.div>
    </AnimatePresence>
  );
};

export default Toast;
