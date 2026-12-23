import React, { useState } from 'react';
import Header from './components/Header.js';
import UserInput from './components/UserInput.js';
import Results from './components/Results.js';

export default function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 300,
    expectedReturn: 5.5,
    duration: 12,
  });

  const inputIsValid = userInput.duration >= 1;

  function handleChange(inputIdentifier, newValue) {
    setUserInput((prevUserInput) => ({
      ...prevUserInput,
      [inputIdentifier]: +newValue,
    }));
  }

  return React.createElement(
    React.Fragment,
    null,
    React.createElement(Header, null),
    React.createElement(UserInput, { userInput, onChange: handleChange }),
    !inputIsValid &&
      React.createElement(
        'p',
        { className: 'center' },
        'Please enter a duration greater than zero.'
      ),
    inputIsValid && React.createElement(Results, { input: userInput })
  );
}