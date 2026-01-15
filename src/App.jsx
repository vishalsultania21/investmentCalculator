import { useState } from "react";
import { calculateInvestmentResults } from "./util/investment";
import Logs from "./components/logs";
import UserInput from "./components/Userinput";
const initialInvestmentParameters = {
  initialInvestment: 0,
  annualInvestment: 0,
  expectedReturn: 0,
  duration: 0,
};

function App() {
  const [investmentParameters, setInvestmentParametrs] = useState(
    initialInvestmentParameters
  );
  function handleInvestmentValue(
    investmentParameter,
    investmentParameterValue
  ) {
    setInvestmentParametrs((prev) => {
      return {
        ...prev,
        [investmentParameter]: investmentParameterValue,
      };
    });
  }
  let investmentReturnArray = calculateInvestmentResults(investmentParameters);
  return (
    <>
      <header id="header">
        <h1>React Investment Calculator</h1>
      </header>
      <UserInput
        investmentParameter={investmentParameters}
        onInputValue={handleInvestmentValue}
      />
      {/* {console.log(investmentReturnArray)} */}
      <Logs returnOnInvestmentArray={investmentReturnArray} />
    </>
  );
}

export default App;
