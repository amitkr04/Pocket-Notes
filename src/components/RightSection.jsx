import "../Styles/RightSection.css";
import bglogo from "../assets/bg.png";
import lockpic from "../assets/lock.png";

const RightSection = () => {
  return (
    <>
      <div className="notes-area">
        <div className="upper-part">
          <div>
            <img src={bglogo} alt="Pocket Notes" className="bg-logo" />
          </div>
        </div>
        <div className="middle-part">
          <div>
            <h1>Pocket Notes</h1>
          </div>
          <div>
            <p>
              Send and receive messages without keeping your phone online.
              <br /> Use Pocket Notes on up to 4 linked devices and 1 mobile
              phone
            </p>
          </div>
        </div>
        <div className="lower-part">
          <div className="lock">
            <img src={lockpic} alt="lock-pic" />
          </div>
          <div>
            <p>end-to-end encrypted</p>
          </div>
        </div>
      </div>
      ;
    </>
  );
};

export default RightSection;
