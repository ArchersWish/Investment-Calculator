// Displays the results table layout with column headers
export default function Results() {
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
      {/* Yearly calculated rows will be added in a later step */}
      <tbody></tbody>
    </table>
  );
}
