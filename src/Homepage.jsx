import { useState } from "react";
import PrinterButton from "./PrinterButton.jsx";
import Printerpage from "./Printerpage.jsx";

function Homepage() {
    const printers = [
        { id: 1, occupied: true, order: 1000, orderFull: false },
        { id: 2, occupied: true, order: 1001, orderFull: true },
        { id: 3, occupied: false, order: 1002, orderFull: false },
        { id: 4, occupied: true, order: 1003, orderFull: true },
        { id: 5, occupied: true, order: 1004, orderFull: true },
        { id: 6, occupied: false, order: 1005, orderFull: true },
        { id: 7, occupied: false, order: 1006, orderFull: true },
        { id: 33, occupied: true, order: 1007, orderFull: true },
    ];


    const [printerpageShown, setPrinterpageShown] = useState(false);
    const [selectedPrinter, setSelectedPrinter] = useState(null);

    function onPrinterButtonClick(printer) {
        setSelectedPrinter(printer);
        setPrinterpageShown(true);
    }

    function onBackClick() {
        setPrinterpageShown(false);
        setSelectedPrinter(null);
    }

    return (
        <>
            <div className="printer_grid">
                {printers.map((printer) => (
                    <PrinterButton
                        key={printer.id}
                        id={printer.id}
                        occupied={printer.occupied}
                        order={printer.order}
                        orderFull={printer.orderFull}
                        onClick={() => onPrinterButtonClick(printer)}
                    />
                ))}
            </div>

            {printerpageShown && selectedPrinter && (
                <Printerpage
                    printerId={selectedPrinter.id}
                    printerOccupied={selectedPrinter.occupied}
                    order={selectedPrinter.order}
                    orderFull={selectedPrinter.orderFull}
                    onBackClick={onBackClick}
                />
            )}
        </>
    );
}

export default Homepage;
