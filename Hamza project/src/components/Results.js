import React from 'react';
import { calculateInvestmentResults, formatter } from '../util/investment.js';

export default function Results({ input }) {
  const resultsData = calculateInvestmentResults(input);
  const initialInvestment =
    resultsData[0].valueEndOfYear -
    resultsData[0].interest -
    resultsData[0].annualInvestment;

  const rows = resultsData.map((yearData) => {
    const totalInterest =
      yearData.valueEndOfYear -
      yearData.annualInvestment * yearData.year -
      initialInvestment;
    const totalAmountInvested = yearData.valueEndOfYear - totalInterest;

    return React.createElement(
      'tr',
      { key: yearData.year },
      React.createElement('td', null, yearData.year),
      React.createElement('td', null, formatter.format(yearData.valueEndOfYear)),
      React.createElement('td', null, formatter.format(yearData.interest)),
      React.createElement('td', null, formatter.format(totalInterest)),
      React.createElement('td', null, formatter.format(totalAmountInvested))
    );
  });

  return React.createElement(
    'table',
    { id: 'result' },
    React.createElement(
      'thead',
      null,
      React.createElement(
        'tr',
        null,
        React.createElement('th', null, 'Year'),
        React.createElement('th', null, 'Investment Value'),
        React.createElement('th', null, 'Interest (Year)'),
        React.createElement('th', null, 'Total Interest'),
        React.createElement('th', null, 'Invested Capital')
      )
    ),
    React.createElement('tbody', null, rows)
  );
}