import Printerbutton from "./Printerbutton.jsx";

function Printerpage({ onBackClick, printerId, printerOccupied, order, orderFull }) {

    return (
        <>
            <div className="printer_page">
                <Printerbutton occupied={printerOccupied} id={printerId} />
                <div className="infoHolder">
                    <p>Order: #{order}</p>
                    <p>State: <span className={orderFull ? "full" : "partial"}>{orderFull ? "full" : "partial"}</span></p>
                </div>

                <div className="action_btn_holder">
                    <button className="finish_btn action_btn">Finish</button>
                    <button className="fail_btn action_btn">Fail</button>
                </div>
                <button className="back_btn action_btn" onClick={onBackClick}>Back</button>
            </div>
        </>
    );
}

export default Printerpage;
