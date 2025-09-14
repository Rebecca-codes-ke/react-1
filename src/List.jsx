function List(){

    const movies = [{id: 1, name:"Avatar", year:2001},
                    {id: 2, name:"The Flash", year:2002},
                    {id: 3, name:"Superman", year:2003},
                    {id: 4, name:"Ironman", year:2004}];
    
                   
    const listItems = movies.map(movie => <li key={movie.id}>
                                            {movie.name}: &nbsp;
                                            {movie.year}</li>);
    return(<ol>{listItems}</ol>);
}
export default List