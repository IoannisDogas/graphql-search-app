import {ResultsProps} from '../typeDefinitions/Jokes';



const Results = ({ queryResults, loading,searchTerm}: ResultsProps) => {
  if (loading) {
    return <h3>Loading...</h3>;
  }


  if (searchTerm.trim() && queryResults.length === 0) {
    return <h3>No matching jokes were found.</h3>;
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