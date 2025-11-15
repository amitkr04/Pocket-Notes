import React, { useCallback, useEffect, useRef, useState } from "react";
import "../Styles/LeftSection.css";
import btnplus from "../assets/+.png";
import GroupModal from "./GroupModal";

const AVATAR_COLORS = [
  "#B38BFA",
  "#FF79F2",
  "#43E6FC",
  "#F19576",
  "#0047FF",
  "#6691FF",
];

const KEY = "groups";
const DEFAULT_COLOR = "#001F8B";

const LeftSection = ({ setSelectedGroup, selectedGroup }) => {
  const [groups, setGroups] = useState(() => {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      console.error("Failed reading groups from localStorage:", err);
      return [];
    }
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newGroupName, setNewGroupName] = useState("");
  const [newGroupColor, setNewGroupColor] = useState(DEFAULT_COLOR);

  const modalRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(groups));
    } catch (err) {
      console.error("Failed to save groups to localStorage:", err);
    }
  }, [groups]);

  const openModal = useCallback(() => setIsModalOpen(true), []);
  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setNewGroupName("");
    setNewGroupColor(DEFAULT_COLOR);
  }, []);

  useEffect(() => {
    if (!isModalOpen) return;

    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        closeModal();
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") closeModal();
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [isModalOpen, closeModal]);

  const handleCreateGroup = useCallback(() => {
    const name = newGroupName.trim();
    if (name.length < 2) {
      alert("Group name must be at least 2 characters.");
      return;
    }
    const exists = groups.some(
      (g) => g.name.toLowerCase() === name.toLowerCase()
    );
    if (exists) {
      alert("Group with this name already exists.");
      return;
    }

    const initials = name
      .split(" ")
      .map((w) => w[0] || "")
      .join("")
      .substring(0, 2)
      .toUpperCase();

    const newGroup = {
      id:
        crypto && crypto.randomUUID
          ? crypto.randomUUID()
          : Date.now().toString(),
      name,
      initials,
      color: newGroupColor || AVATAR_COLORS[0] || DEFAULT_COLOR,
    };
    setGroups((prev) => [...prev, newGroup]);
    closeModal();
  }, [newGroupName, newGroupColor, groups, closeModal, setSelectedGroup]);

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <p>Pocket Notes</p>
      </div>

      <div className="groups-name">
        <ul>
          {groups.map((group) => (
            <li
              key={group.id}
              onClick={() => setSelectedGroup(group)}
              className={`group-item ${
                selectedGroup?.id === group.id ? "selected-group" : ""
              }`}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter") setSelectedGroup(group);
              }}
            >
              <div className="avatar" style={{ backgroundColor: group.color }}>
                {group.initials}
              </div>
              <span>{group.name}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="btn">
        <button type="button" onClick={openModal} aria-label="Create new group">
          <img src={btnplus} alt="plus button" />
        </button>
      </div>

      {isModalOpen && (
        <GroupModal
          modalRef={modalRef}
          newGroupName={newGroupName}
          setNewGroupName={setNewGroupName}
          newGroupColor={newGroupColor}
          setNewGroupColor={setNewGroupColor}
          avatarColors={AVATAR_COLORS}
          handleCreateGroup={handleCreateGroup}
        />
      )}
    </div>
  );
};

export default LeftSection;
