function PrinterButton({ id, occupied, onClick }) {
    return (
        <button className={`printer_btn ${occupied ? "occupied" : "free"}`} onClick={onClick}>{id}</button>
    )
}
export default PrinterButton
