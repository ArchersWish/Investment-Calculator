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

  // Updates the userInput state object when any of the four input fields change
  function handleChange(name, value) {
        setUserInput((previousInput) => {
            const updatedInput = {...previousInput};
            updatedInput[name] = Number(value);
            return updatedInput;
        });
    }

  return (
    <>
      <Header />
            <UserInput userInput={userInput} onChange={handleChange} />

            {userInput.duration < 1 ? (
                <p className="center">Please enter a valid duration.</p>
            ) : (
                <Results userInput={userInput} />
            )}
    </>
  );
}

export default App;
