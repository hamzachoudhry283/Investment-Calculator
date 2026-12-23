import React from 'react';

function makeField(labelText, value, onChange, fieldName) {
  return React.createElement(
    'p',
    null,
    React.createElement('label', null, labelText),
    React.createElement('input', {
      type: 'number',
      required: true,
      value,
      onChange: (event) => onChange(fieldName, event.target.value),
    })
  );
}

export default function UserInput({ onChange, userInput }) {
  return React.createElement(
    'section',
    { id: 'user-input' },
    React.createElement(
      'div',
      { className: 'input-group' },
      makeField('Initial Investment', userInput.initialInvestment, onChange, 'initialInvestment'),
      makeField('Annual Investment', userInput.annualInvestment, onChange, 'annualInvestment')
    ),
    React.createElement(
      'div',
      { className: 'input-group' },
      makeField('Expected Return', userInput.expectedReturn, onChange, 'expectedReturn'),
      makeField('Duration', userInput.duration, onChange, 'duration')
    )
  );
}