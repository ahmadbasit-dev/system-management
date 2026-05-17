import "./AddMemberModal.css";
import { useToast } from "../../../ context/ToastContext";
import { motion } from "framer-motion";
import { UploadCloud, X } from "lucide-react";
import { useState } from "react";
import { addMember } from "../../../api/memberService";
import { planDuration } from "../../../utils/memberUtils";

const AddMemberModal = ({ open, setOpen, setMembers }) => {
  if (!open) return null;

  const [dragActive, setDragActive] = useState(false);
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    fee: "",
    workoutTime: "Morning",
    plan: "monthly",
    startDate: new Date().toISOString().slice(0, 10),
    image: "",
  });

  /* HANDLE CHANGE */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,

      [name]: value,
    }));
  };

  /* IMAGE UPLOAD */

  const handleImage = (file) => {
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);

    setFormData((prev) => ({
      ...prev,

      image: imageUrl,
    }));
  };

  /* FILE INPUT */

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    handleImage(file);
  };

  /* DRAG */

  const handleDragOver = (e) => {
    e.preventDefault();

    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();

    setDragActive(false);

    const file = e.dataTransfer.files[0];

    handleImage(file);
  };

  /* SUBMIT */

  const handleSubmit = async (e) => {
    e.preventDefault();

    /* VALIDATION */

    if (!formData.name.trim() || !formData.phone.trim() || !formData.fee) {
      showToast({
        message: "Please fill all required fields",
        type: "warning"
      });
      return;
    }

    /* START DATE */

    const startDate = new Date(formData.startDate);

    /* END DATE */

    const endDate = new Date(startDate);

    endDate.setMonth(endDate.getMonth() + planDuration[formData.plan]);

    /* REMAINING DAYS */

    const remainingDays = Math.ceil(
      (endDate - new Date()) / (1000 * 60 * 60 * 24)
    );

    /* NEW MEMBER */

    const newMember = {
      id: crypto.randomUUID(),

      ...formData,

      startDate: startDate.toISOString(),

      endDate: endDate.toISOString(),

      remainingDays,

      status: "active",
    };

    try {
      const savedMember = await addMember(newMember);
      setMembers((prev) => [...prev, savedMember]);
      showToast({
        message: "Member added successfully",
        type: "success",
      });
      setOpen(false);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      {/* OVERLAY */}

      <div className="modal-overlay" onClick={() => setOpen(false)} />

      {/* MODAL */}

      <motion.div
        className="add-member-modal"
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
            <h2>Add New Member</h2>

            <p>Create new gym membership</p>
          </div>

          <button className="close-btn" onClick={() => setOpen(false)}>
            <X size={22} />
          </button>
        </div>

        {/* FORM */}

        <form className="member-form" onSubmit={handleSubmit}>
          {/* IMAGE */}

          <div
            className={`upload-box ${dragActive ? "drag-active" : ""}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <input
              type="file"
              accept="image/*"
              id="fileUpload"
              hidden
              onChange={handleFileChange}
            />

            <label htmlFor="fileUpload">
              {formData.image ? (
                <img
                  src={formData.image}
                  alt="preview"
                  className="preview-image"
                />
              ) : (
                <>
                  <UploadCloud size={38} />

                  <h4>Upload Profile Image</h4>

                  <p>Click or drag & drop image</p>
                </>
              )}
            </label>
          </div>

          {/* ROW */}

          <div className="form-row">
            <div className="input-group">
              <label>Name</label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Member name"
                required
                
              />
            </div>

            <div className="input-group">
              <label>Phone</label>

              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone number"
                required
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
                placeholder="Membership fee"
                required
              />
            </div>

            <div className="input-group">
              <label>Workout Time</label>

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
          </div>

          {/* ROW */}

          <div className="form-row">
            <div className="input-group">
              <label>Plan</label>

              <select name="plan" value={formData.plan} onChange={handleChange}>
                <option value="monthly">Monthly</option>

                <option value="3months">3 Months</option>

                <option value="6months">6 Months</option>
              </select>
            </div>

            <div className="input-group">
              <label>Start Date</label>

              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* BUTTON */}

          <button className="submit-btn">Add Member</button>
        </form>
      </motion.div>
    </>
  );
};

export default AddMemberModal;
