import React, { useState } from 'react';
import { PayPalButtons } from "@paypal/react-paypal-js";
import type {
  CreateOrderData,
  CreateOrderActions,
  OnApproveData,
  OnApproveActions,
  PurchaseUnit 
} from "@paypal/paypal-js";

interface DonateButtonProps {
  onSuccess?: (details: any) => void;
}

const DonateButton: React.FC<DonateButtonProps> = ({ onSuccess }) => {
  const [selectedAmount, setSelectedAmount] = useState<string>("10");
  const [customAmount, setCustomAmount] = useState<string>("");
  const [useCustom, setUseCustom] = useState<boolean>(false);

  const presetAmounts = ["5", "10", "25", "50", "100"];

  const getDonationAmount = (): string => {
    if (useCustom && customAmount) {
      return parseFloat(customAmount).toFixed(2);
    }
    return selectedAmount;
  };

  const createOrder = (data: any, actions: any) => {
  return actions.order.create({
    purchase_units: [
      {
        description: "Donation",
        amount: {
          currency_code: "USD",
          value: getDonationAmount(),
        },
      },
    ],
  });
};

  const onApprove = (
    data: OnApproveData,
    actions: OnApproveActions
  ) => {
    if (actions.order) {
      return actions.order.capture().then((details) => {
        if (onSuccess) {
          onSuccess(details);
        }
      });
    }
    return Promise.reject("No order action available");
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto' }}>
      <h3>Choose your donation amount:</h3>
      
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        {presetAmounts.map((amount) => (
          <button
            key={amount}
            onClick={() => {
              setSelectedAmount(amount);
              setUseCustom(false);
            }}
            style={{
              padding: '10px 20px',
              border: selectedAmount === amount && !useCustom ? '2px solid #0070ba' : '1px solid #ccc',
              borderRadius: '4px',
              background: selectedAmount === amount && !useCustom ? '#e6f3ff' : 'white',
              cursor: 'pointer',
            }}
          >
            ${amount}
          </button>
        ))}
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <input
            type="radio"
            checked={useCustom}
            onChange={() => setUseCustom(true)}
            style={{ marginRight: '8px' }}
          />
          Custom amount: $
        </label>
        <input
          type="number"
          min="1"
          step="0.01"
          value={customAmount}
          onChange={(e) => {
            setCustomAmount(e.target.value);
            setUseCustom(true);
          }}
          placeholder="Enter amount"
          style={{
            marginLeft: '8px',
            padding: '8px',
            border: '1px solid #ccc',
            borderRadius: '4px',
            width: '120px',
          }}
        />
      </div>

      <p style={{ fontWeight: 'bold', marginBottom: '20px' }}>
        Donation amount: ${getDonationAmount()}
      </p>

      <PayPalButtons
        createOrder={createOrder}
        onApprove={onApprove}
        style={{
          layout: "vertical",
          label: "donate",
        }}
      />
    </div>
  );
};

export default DonateButton;