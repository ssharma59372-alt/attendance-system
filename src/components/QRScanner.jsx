import React, { useEffect } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

export default function QRScanner() {
  useEffect(() => {
    const scanner = new Html5QrcodeScanner("reader", {
      fps: 10,
      qrbox: 250,
    });

    scanner.render(
      (text) => {
        console.log("Scanned:", text);
      },
      (err) => {
        console.log(err);
      }
    );

    return () => {
      scanner.clear();
    };
  }, []);

  return <div id="reader"></div>;
}