import React, { useEffect, useState } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import { useNavigate } from "react-router-dom";

const QRScanner = () => {
    const [url, setUrl] = useState(null)
    const navPage = useNavigate()
  useEffect(() => {
    const qrCodeSuccessCallback = (decodedText, decodedResult) => {

      console.log("Decoded QR Code:", decodedText);
      setUrl(decodedText)
      // Do something with the decoded text (e.g., display it, save it, etc.)
    };

    const qrCodeErrorCallback = (errorMessage) => {
        setUrl(null)
      console.log("Error scanning QR Code: ", errorMessage);
      // Handle errors here
    };

    const scanner = new Html5QrcodeScanner("qr-reader", {
      fps: 10,  // Frames per second
      qrbox: 250,  // Size of the scanning box
    });

    scanner.render(qrCodeSuccessCallback, qrCodeErrorCallback);

    // Cleanup the scanner on component unmount
    return () => {
      scanner.clear();
    };
  }, []);

  return (
    <div>
      <h3>Scan a QR Code</h3>
      <button className="btn btn-primary m-2" disabled={!url} onClick={()=>window.open(url)}>Open URL</button>
      <div id="qr-reader" style={{ width: "100%" }}></div>
    </div>
  );
};

export default QRScanner;
