
import React from "react";

function ThankYou({ onBack }) {
  return (
    <div className="thankyou-container">
      <h2>Thank You!</h2>

      <p>
        Your feedback has been submitted successfully.
        We appreciate your response!
      </p>

      <button onClick={onBack}>
        Submit Another Response
      </button>
    </div>
  );
}

export default ThankYou;
