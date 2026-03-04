// Adding Additional information in API URLs 

// Example of Google 
// https://www.google.com/search?q=border
// Key value pair 
// Where q = key and border = value

// Exmaple 👆
// ?name=shradha&marks=95


// https://docs.potterdb.com/apis/rest
// https://api.potterdb.com/v1/characters 
// v1 : version one / movies 

// where v1/movies called api_routes

// identical routes
"v1/movies/:id"

// https://api.potterdb.com/v1/movies/harry-potter-and-the-philosopher-s-stone
// we create api routes to access the data 


// ?name=shradha&marks=95 
// Example : 
// /search?name=Nigeria&state=Delhi 
// Will get the Data of College Which are in nigeria and Delhi State will be ingnored because it does not make any sens 🥳
// API simply ingore 


// url /:id null q {{id}} <id> 
// https://api.potterdb.com/v1/movies/movie_name
// They all replace by valid value



let url = "https://icanhazdadjoke.com/"
async function getJokes() {
    try {
        let config = { headers : { Accept: "application/json" } }
        let res = await axios.get(url, config)
        console.log(res.data.joke) // the data is in the html form so now we will convert it into application.json
        // using header 
    } catch (err) {
        console.log(err)
    }
}

getJokes() // How do locomotives know where they're going? Lots of training