import React, { useState } from "react";
import disableimage from "../assets/disablebutton.png";
import enableimage from "../assets/enableimage.png";
import "../Styles/Footer.css";

const Footer = ({ addNote }) => {
  const [inputText, setInputText] = useState("");

  const isEmpty = inputText.trim() === "";

  const handleSend = () => {
    if (isEmpty) return;
    console.log("Sending:", inputText);
    addNote(inputText.trim());
    setInputText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="input-container">
      <div className="input-wrapper">
        <div className="input-relative">
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="input-box"
            placeholder="Enter your text here..."
            rows={3}
          />
          <button
            className="send-button"
            onClick={handleSend}
            disabled={isEmpty}
            aria-disabled={isEmpty}
            title={isEmpty ? "Type a message to enable" : "Send message"}
          >
            <img
              src={isEmpty ? disableimage : enableimage}
              alt={isEmpty ? "disabled send button" : "send button"}
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Footer;
