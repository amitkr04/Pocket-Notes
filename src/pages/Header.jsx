import React from "react";
import "../Styles/Header.css";
import backicon from "../assets/Vector.png";

const Header = ({ group, setSelectedGroup }) => {
  const handleBack = () => {
    setSelectedGroup(null);
  };
  return (
    <>
      <div className="header">
        <div className="back-btn" type="button" onClick={handleBack}>
          <img src={backicon} alt="back button" />
        </div>
        <div className="avatar" style={{ backgroundColor: group.color }}>
          <span className="avatar-text">{group.initials}</span>
        </div>
        <h1 className="header-title">{group.name}</h1>
      </div>
    </>
  );
};

export default Header;
