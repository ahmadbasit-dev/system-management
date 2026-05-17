import "./members.css";
import { useState } from "react";
import { Search, Plus } from "lucide-react";
import { MemberTable, AddMemberModal } from "../../components";

const Members = ({ members, setMembers, loading }) => {
  const [openModal, setOpenModal] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [openEditModal, setOpenEditModal] = useState(false);

  const [editingMember, setEditingMember] = useState(null);

  if (loading) {
    return <h1 className="loading">Loading...</h1>;
  }

  /* FILTERED MEMBERS */

  const filteredMembers = members.filter((member) => {
    /* SEARCH */

    const searchValue = search.trim().toLowerCase();

    const matchesSearch =
      member.name.trim().toLowerCase().includes(searchValue) ||
      member.phone.includes(searchValue);

    /* FILTERS */

    let matchesFilter = true;

    switch (filter) {
      case "active":
        matchesFilter = member.status === "active";

        break;

      case "inactive":
        matchesFilter = member.status === "inactive";

        break;

      case "expiring":
        matchesFilter = member.remainingDays <= 3 && member.remainingDays > 0;

        break;

      case "morning":
        matchesFilter = member.workoutTime === "Morning";

        break;

      case "evening":
        matchesFilter = member.workoutTime === "Evening";

        break;

      case "night":
        matchesFilter = member.workoutTime === "Night";

        break;

      default:
        matchesFilter = true;
    }

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="members-page">
      {/* TOP */}

      <div className="members-top">
        {/* TITLE */}

        <div className="members-title">
          <h1>Members</h1>

          <p>Manage all gym members</p>
        </div>

        {/* ACTIONS */}

        <div className="members-actions">
          {/* SEARCH */}

          <div className="members-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search members..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* BUTTON */}

          <button className="add-member-btn" onClick={() => setOpenModal(true)}>
            <Plus size={18} />
            Add Member
          </button>
        </div>
      </div>

      {/* FILTERS */}

      <div className="members-filters">
        <button
          className={`
    filter-btn
    ${filter === "all" ? "active-filter" : ""}
  `}
          onClick={() => setFilter("all")}
        >
          All
        </button>

        <button
          className={`
    filter-btn
    ${filter === "active" ? "active-filter" : ""}
  `}
          onClick={() => setFilter("active")}
        >
          Active
        </button>

        <button
          className={`
    filter-btn
    ${filter === "inactive" ? "active-filter" : ""}
  `}
          onClick={() => setFilter("inactive")}
        >
          Inactive
        </button>

        <button
          className={`
    filter-btn
    ${filter === "expiring" ? "active-filter" : ""}
  `}
          onClick={() => setFilter("expiring")}
        >
          Expiring Soon
        </button>

        <button
          className={`
    filter-btn
    ${filter === "morning" ? "active-filter" : ""}
  `}
          onClick={() => setFilter("morning")}
        >
          Morning
        </button>

        <button
          className={`
    filter-btn
    ${filter === "evening" ? "active-filter" : ""}
  `}
          onClick={() => setFilter("evening")}
        >
          Evening
        </button>

        <button
          className={`
    filter-btn
    ${filter === "night" ? "active-filter" : ""}
  `}
          onClick={() => setFilter("night")}
        >
          Night
        </button>
      </div>

      {/* TABLE */}

      {filteredMembers.length > 0 ? (
        <MemberTable
          members={filteredMembers}
          setMembers={setMembers}
          setEditingMember={setEditingMember}
          setOpenEditModal={setOpenEditModal}
        />
      ) : search.trim() !== "" ? (
        <div className="no-results">
          <h2>No Results Found</h2>

          <p>Try searching with another name or phone number</p>
        </div>
      ) : (
        <div className="no-results">
          <h2>No Members Found</h2>

          <p>There are no members in this category yet.</p>
        </div>
      )}

      <AddMemberModal
        open={openModal}
        setOpen={setOpenModal}
        setMembers={setMembers}
      />
    </div>
  );
};

export default Members;
