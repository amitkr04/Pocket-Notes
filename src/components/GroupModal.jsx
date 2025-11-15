import React from "react";
const GroupModal = ({
  modalRef,
  newGroupName,
  setNewGroupName,
  newGroupColor,
  setNewGroupColor,
  avatarColors,
  handleCreateGroup,
}) => {
  return (
    <>
      <div className="modal-overlay">
        <div className="modal" ref={modalRef}>
          <h2>Create New Group</h2>
          <div className="input-row">
            <label className="label-text">Group Name</label>
            <input
              type="text"
              placeholder="Enter group name"
              value={newGroupName}
              onChange={(e) => setNewGroupName(e.target.value)}
            />
          </div>
          <div className="color-options-row">
            <p className="label-text">Choose Color</p>
            <div className="colors">
              {avatarColors.map((color, index) => (
                <div
                  key={index}
                  className={`color-circle ${
                    newGroupColor === color ? "selected" : ""
                  }`}
                  style={{ backgroundColor: color }}
                  onClick={() => setNewGroupColor(color)}
                ></div>
              ))}
            </div>
          </div>
          <div className="modal-buttons">
            <button onClick={handleCreateGroup}>Create</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default GroupModal;
