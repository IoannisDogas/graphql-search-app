import './Results.css';
import {ResultsProps} from '../../typeDefinitions/Jokes';



const Results = ({ queryResults, loading,searchTerm}: ResultsProps) => {
  if (loading) {
    return <h3 className='loading'><span>&#9203;</span> Loading...</h3>;
  }


  if (searchTerm.trim() && queryResults.length === 0) {
    return <h3 className='no-results-warning'><span>&#9888;</span> No matching jokes were found.</h3>;
  }
  return (
    <div className='results-list-container'>
      {queryResults.length>0 && <h4 className='total-results'>{`${queryResults.length} result(s) found`}</h4>}
    <ol className='results-list'>
      {queryResults.map((queryResult) => {
        return <li className='result' key={queryResult.id}>{queryResult.value}</li>;
      })}
    </ol>
    </div>
  );
};

export default Results;