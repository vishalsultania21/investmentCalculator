export default function Input({
  inputType,
  investmentParameter,
  value,
  onInputValue,
}) {
  return (
    // CHANGE THIS: Use <p> instead of <>
    <p>
      <label>{investmentParameter}</label>
      <input
        type={inputType}
        placeholder={investmentParameter}
        value={value}
        onChange={(e) => {
          const newValue = e.target.value;
          if (newValue === "") {
            onInputValue(investmentParameter, "");
          } else {
            onInputValue(investmentParameter, +newValue);
          }
        }}
      />
    </p>
  );
}
