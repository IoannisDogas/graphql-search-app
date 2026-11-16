import {ResultsProps} from '../typeDefinitions/Jokes';



const Results = ({ queryResults, loading }: ResultsProps) => {
  if (loading) {
    return <h3>Loading...</h3>;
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