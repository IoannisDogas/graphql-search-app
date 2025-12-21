const Results = ({ queryResults, loading }) => {
  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <ol>
      {queryResults.map((queryResult) => {
        return <li key={queryResult.id}>{queryResult.value}</li>;
      })}
    </ol>
  );
};

export default Results;
