import "../css/NavBar.css"
import {useState} from "react"
function NavBar({searchQuery, setSearchQuery, onSearch}){
//  const [searchQuery, setSearchQuery] = useState("")
 const handleSearch = (e) => {
    e.preventDefault()
    // alert(searchQuery)
    onSearch(searchQuery);
 }

    return (
    <nav className="navbar">
        <div className="navbar-app">
             Weather app
            </div>

            <form onSubmit={handleSearch} className="search-form">
                    <input 
                        type="text"
                        placeholder="Search City..."
                        className="search-input"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
            </form>
    </nav>
    )
}

export default NavBar;