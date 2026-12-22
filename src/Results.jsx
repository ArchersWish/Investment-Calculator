import {calculateInvestmentResults, formatter} from "./util/investment.js";
// Displays the results table layout with column headers
export default function Results({ userInput }) {
  const results = calculateInvestmentResults(userInput);

  return (
    <table id="result">
      {/* Table column headers */}
      <thead>
        <tr>
          <th>Year</th>
          <th>Investment Value</th>
          <th>Interest (Year)</th>
          <th>Total Interest</th>
          <th>Invested Capital</th>
        </tr>
      </thead>
      
      <tbody>
                {results.map((data) => {
                    const capital = userInput.initialInvestment +
                        userInput.annualInvestment * data.year;

                    const interest = data.valueEndOfYear - capital;

                    return (
                        <tr key={data.year}>
                            <td>{data.year}</td>
                            <td>{formatter.format(data.valueEndOfYear)}</td>
                            <td>{formatter.format(data.interest)}</td>
                            <td>{formatter.format(interest)}</td>
                            <td>{formatter.format(capital)}</td>
                        </tr>
                    );
                })}
            </tbody>
    </table>
  );
}
