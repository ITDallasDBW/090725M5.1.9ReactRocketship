import "./Modal.css";
import Title from "./Title";

function Modal({title, cancelInModal, confirmInModal}) {
  return (
    <>
      <div className="modal">
        <p className="modal__title">{ title }</p>
        <div className="modal__buttons">
          <button onClick={cancelInModal} className="btn btn__cancel">Cancel</button>
          <button onClick={confirmInModal} className="btn" >Confirm</button>
        </div>
      </div>
      <div className="backdrop" />
    </>
  );
}

export default Modal;
