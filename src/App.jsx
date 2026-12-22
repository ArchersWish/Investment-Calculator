import { useState } from 'react';
import Header from './Header.jsx';
import UserInput from './UserInput.jsx';
import Results from './Results.jsx';

// Root component that renders the Header, UserInput, and Results layout
function App() {
  // Stores all four investment parameters in a single state object
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 300,
    expectedReturn: 5.5,
    duration: 12,
  });

  // Updates the specific input field that changed while preserving the others
  function handleChange(inputIdentifier, newValue) {
    setUserInput((prevUserInput) => {
      return {
        ...prevUserInput,
        [inputIdentifier]: +newValue, // '+' converts the string input to a number
      };
    });
  }

  return (
    <>
      <Header />
      <UserInput userInput={userInput} onChange={handleChange} />
      <Results />
    </>
  );
}

export default App;
