import "./membertable.css";
import { motion } from "framer-motion";
import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import EditMemberModal from "../EditMemberModal/EditMemberModal";
import MemberProfileModal from "../MemberProfileModal/MemberProfileModal";
import { useToast } from "../../../ context/ToastContext";
import {
  renewMembership,
  updateMemberStatus,
} from "../../../utils/memberUtils";

import { updateMember, deleteMember } from "../../../api/memberService";

const MemberTable = ({ members = [], setMembers }) => {
  const [selectedMember, setSelectedMember] = useState(null);
  const [openProfile, setOpenProfile] = useState(false);
  const [profileMember, setProfileMember] = useState(null);
  const [openEditModal, setOpenEditModal] = useState(false);
  const { showToast } = useToast();

  /* TOGGLE MEMBERSHIP */

  const handleToggle = async (member) => {
    let updatedMember;

    /* TURN OFF */

    if (member.status === "active") {
      updatedMember = {
        ...member,

        status: "inactive",

        remainingDays: 0,

        startDate: null,

        endDate: null,
      };
    } else {
      /* TURN ON */

      updatedMember = renewMembership(member);
    }

    try {
      await updateMember(member.id, updatedMember);

      const normalizedMember = updateMemberStatus(updatedMember);

      setMembers((prev) =>
        prev.map((m) => (m.id === member.id ? normalizedMember : m))
      );
    } catch (error) {
      console.log(error);
    }
  };

  /* DELETE MEMBER */

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete this member?");

    if (!confirmDelete) return;

    try {
      await deleteMember(id);
      setMembers((prev) => prev.filter((member) => member.id !== id));
      showToast({
        message: "Member deleted successfully",
        type: "success",
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div className="members-table-container">
        <table className="members-table">
          <thead>
            <tr>
              <th>Member</th>

              <th>Phone</th>

              <th>Plan</th>

              <th>Workout</th>

              <th>Fee</th>

              <th>Status</th>

              <th>Start Date</th>

              <th>Remaining</th>

              <th>Membership</th>

              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {members.map((member) => (
              <motion.tr
                onClick={() => {
                  setProfileMember(member);

                  setOpenProfile(true);
                }}
                key={member.id}
                initial={{
                  opacity: 0,
                  x: -20,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  duration: 0.3,
                }}
              >
                {/* MEMBER */}

                <td className="member-info">
                  <img
                    src={member.image || "https://i.pravatar.cc/100"}
                    alt={member.name}
                  />

                  <div>
                    <h4>{member.name}</h4>

                    <p>ID: {member.id.slice(0, 6)}</p>
                  </div>
                </td>

                {/* PHONE */}

                <td>{member.phone}</td>

                {/* PLAN */}

                <td>
                  <span className="plan-badge">{member.plan}</span>
                </td>

                {/* WORKOUT */}

                <td>
                  <span className="workout-badge">{member.workoutTime}</span>
                </td>

                {/* FEE */}

                <td className="fee-cell">{member.fee} AF</td>

                {/* STATUS */}

                <td>
                  <span
                    className={
                      member.status === "active"
                        ? "status active-status"
                        : "status inactive-status"
                    }
                  >
                    {member.status}
                  </span>
                </td>

                {/* START DATE */}

                <td>
                  {member.startDate
                    ? new Date(member.startDate).toLocaleDateString()
                    : "--"}
                </td>

                {/* REMAINING */}

                <td
                  className={
                    member.remainingDays > 10
                      ? "remaining-safe"
                      : member.remainingDays > 3
                      ? "remaining-warning"
                      : "remaining-danger"
                  }
                >
                  {member.remainingDays} Days
                </td>

                {/* TOGGLE */}

                <td>
                  <label
                    className="toggle-switch"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <input
                      type="checkbox"
                      checked={member.status === "active"}
                      onChange={() => handleToggle(member)}
                    />

                    <span className="slider"></span>
                  </label>
                </td>

                {/* ACTIONS */}

                <td>
                  <div className="table-actions">
                    <button
                      className="edit-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedMember(member);
                        setOpenEditModal(true);
                      }}
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      className="delete-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(member.id);
                      }}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <EditMemberModal
        open={openEditModal}
        setOpen={setOpenEditModal}
        selectedMember={selectedMember}
        setMembers={setMembers}
      />
      <MemberProfileModal
        open={openProfile}
        setOpen={setOpenProfile}
        member={profileMember}
      />
    </>
  );
};

export default MemberTable;
