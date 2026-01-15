import Input from "./Input.jsx";

export default function UserInput({ investmentParameter, onInputValue }) {
  return (
    <section id="user-input">
      {/* Group 1: The Top Row */}
      <div className="input-group">
        <Input
          inputType="number"
          investmentParameter="initialInvestment"
          onInputValue={onInputValue}
          value={investmentParameter.initialInvestment}
        />
        <Input
          inputType="number"
          investmentParameter="annualInvestment"
          onInputValue={onInputValue}
          value={investmentParameter.annualInvestment}
        />
      </div>

      {/* Group 2: The Bottom Row */}
      <div className="input-group">
        <Input
          inputType="number"
          investmentParameter="expectedReturn"
          onInputValue={onInputValue}
          value={investmentParameter.expectedReturn}
        />
        <Input
          inputType="number"
          investmentParameter="duration"
          onInputValue={onInputValue}
          value={investmentParameter.duration}
        />
      </div>
    </section>
  );
}