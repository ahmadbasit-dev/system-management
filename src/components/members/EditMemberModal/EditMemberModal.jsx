import "./EditMemberModal.css";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useToast } from "../../../ context/ToastContext";
import { useEffect, useState } from "react";
import { renewMembership, planDuration } from "../../../utils/memberUtils";
import { updateMember } from "../../../api/memberService";

const EditMemberModal = ({ open, setOpen, selectedMember, setMembers }) => {
  const [formData, setFormData] = useState(null);
  const [preview, setPreview] = useState("");
  const { showToast } = useToast();
  /* LOAD MEMBER */

  useEffect(() => {
    if (selectedMember) {
      setFormData({ ...selectedMember });
      setPreview(selectedMember.image || "");
    }
  }, [selectedMember]);

  if (!open || !formData) return null;

  const recalculateMembership = (data) => {
    if (!data.startDate) return data;

    const startDate = new Date(data.startDate);

    const endDate = new Date(startDate);

    endDate.setMonth(endDate.getMonth() + planDuration[data.plan]);

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    endDate.setHours(0, 0, 0, 0);

    let remainingDays = Math.ceil((endDate - today) / (1000 * 60 * 60 * 24));

    if (remainingDays < 0) {
      remainingDays = 0;
    }

    return {
      ...data,

      endDate: endDate.toISOString(),

      remainingDays,

      status: remainingDays > 0 ? "active" : "inactive",
    };
  };

  /* HANDLE CHANGE */

  const handleChange = (e) => {
    const { name, value } = e.target;

    const updatedData = {
      ...formData,
      [name]: value,
    };

    /* RECALCULATE */

    if (name === "startDate" || name === "plan") {
      setFormData(recalculateMembership(updatedData));
    } else {
      setFormData(updatedData);
    }
  };

  // HUNDLE IMAGE

  const handleImageUpload = (file) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please upload an image");
      return;
    }

    const img = new Image();

    const reader = new FileReader();

    reader.onload = (e) => {
      img.src = e.target.result;
    };

    img.onload = () => {
      const canvas = document.createElement("canvas");

      const MAX_WIDTH = 300;

      const scaleSize = MAX_WIDTH / img.width;

      canvas.width = MAX_WIDTH;

      canvas.height = img.height * scaleSize;

      const ctx = canvas.getContext("2d");

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const compressedBase64 = canvas.toDataURL("image/jpeg", 0.7);

      setPreview(compressedBase64);

      setFormData((prev) => ({
        ...prev,
        image: compressedBase64,
      }));
    };

    reader.readAsDataURL(file);
  };

  /* TOGGLE MEMBERSHIP */

  const handleToggle = () => {
    if (formData.status === "active") {
      setFormData((prev) => ({
        ...prev,

        status: "inactive",

        remainingDays: 0,

        startDate: null,

        endDate: null,
      }));
    } else {
      const renewedMember = renewMembership(formData);

      setFormData(renewedMember);
    }
  };

  /* SAVE */

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateMember(formData.id, formData);

      setMembers((prev) =>
        prev.map((member) => (member.id === formData.id ? formData : member))
      );
      showToast({
        message: "Member updated successfully",
        type: "success",
      });
      setOpen(false);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="modal-overlay"
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        exit={{
          opacity: 0,
        }}
        onClick={() => setOpen(false)}
      />

      <motion.div
        className="edit-member-modal"
        initial={{
          opacity: 0,
          scale: 0.8,
          y: "-30%",
          x: "-30%",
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
          y: "-30%",
          x: "-30%",
        }}
        transition={{
          duration: 0.3,
        }}
      >
        {/* TOP */}

        <div className="modal-top">
          <div>
            <h2>Edit Member</h2>

            <p>Update member information</p>
          </div>

          <button className="close-btn" onClick={() => setOpen(false)}>
            <X size={22} />
          </button>
        </div>

        {/* FORM */}

        <form className="edit-form" onSubmit={handleSubmit}>
          {/* ROW */}

          <div className="form-row">
            <div className="input-group">
              <label>Name</label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Phone</label>

              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* ROW */}

          <div className="form-row">
            <div className="input-group">
              <label>Fee</label>

              <input
                type="number"
                name="fee"
                value={formData.fee}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Plan</label>

              <select name="plan" value={formData.plan} onChange={handleChange}>
                <option value="monthly">Monthly</option>

                <option value="3months">3 Months</option>

                <option value="6months">6 Months</option>
              </select>
            </div>
          </div>

          {/* ROW */}

          <div className="form-row">
            <div className="input-group">
              <label>Workout</label>

              <select
                name="workoutTime"
                value={formData.workoutTime}
                onChange={handleChange}
              >
                <option>Morning</option>

                <option>Evening</option>

                <option>Night</option>
              </select>
            </div>

            <div className="input-group">
              <label>Start Date</label>

              <input
                type="date"
                name="startDate"
                value={
                  formData.startDate ? formData.startDate.slice(0, 10) : ""
                }
                onChange={handleChange}
              />
            </div>
          </div>

          {/* IMAGE */}

          <div className="input-group">
            <label>Profile Image</label>

            <div
              className="image-upload"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();

                const file = e.dataTransfer.files[0];

                handleImageUpload(file);
              }}
            >
              <input
                type="file"
                accept="image/*"
                id="imageUpload"
                hidden
                onChange={(e) => handleImageUpload(e.target.files[0])}
              />

              <label htmlFor="imageUpload">
                {preview ? (
                  <img src={preview} alt="Preview" className="preview-image" />
                ) : (
                  <div className="upload-placeholder">
                    <h4>Drop image here</h4>

                    <p>or click to upload</p>
                  </div>
                )}
              </label>
            </div>
          </div>

          {/* MEMBERSHIP */}

          <div className="membership-row">
            <div>
              <h4>Membership</h4>

              <p>Activate or deactivate membership</p>
            </div>

            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={formData.status === "active"}
                onChange={handleToggle}
              />

              <span className="slider"></span>
            </label>
          </div>

          {/* BUTTONS */}

          <div className="modal-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={() => setOpen(false)}
            >
              Cancel
            </button>

            <button className="save-btn">Save Changes</button>
          </div>
        </form>
      </motion.div>
    </AnimatePresence>
  );
};

export default EditMemberModal;
