import React, { useEffect, useState } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

const QRScanner = () => {
  useEffect(() => {
    const qrCodeSuccessCallback = (decodedText, decodedResult) => {

      window.open(decodedText)
      // Do something with the decoded text (e.g., display it, save it, etc.)
    };

    const qrCodeErrorCallback = (errorMessage) => {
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
    <div className="mt-5">
      <h3>Scan the container's QR code</h3>
      <button className="btn btn-primary m-2" disabled={!url} onClick={()=>window.open(url)}>Open URL</button>
      <div id="qr-reader" style={{ width: "100%" }}></div>
    </div>
  );
};

export default QRScanner;
