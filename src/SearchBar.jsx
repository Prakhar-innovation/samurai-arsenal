function SearchBar({setSearch}){

return(

<input
className="search-bar"
placeholder="Search weapons..."
onChange={(e)=>setSearch(e.target.value)}
/>

)

}

export default SearchBar