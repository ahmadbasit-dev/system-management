import "./QuickActions.css";
import AddMemberModal from "../../members/AddMemberModal/AddMemberModal";
import { useState } from "react";
import { UserPlus, Wallet, Bell, Import } from "lucide-react";

const QuickActions = ({ setMembers }) => {
  const [openModal, setOpenModal] = useState(false);

  return (
    <div className="quick-actions">
      {/* CARD */}

      <button className="action-card" onClick={() => setOpenModal(true)}>
        <UserPlus size={28} />

        <span>Add Member</span>
      </button>

      {/* CARD */}

      <button className="action-card">
        <Wallet size={28} />

        <span>Payments</span>
      </button>

      {/* CARD */}

      <button className="action-card">
        <Bell size={28} />

        <span>Notifications</span>
      </button>

      <AddMemberModal open={openModal} setMembers={setMembers} setOpen={setOpenModal} />
    </div>
  );
};

export default QuickActions;
