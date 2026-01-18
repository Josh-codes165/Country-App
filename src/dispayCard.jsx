

function Display({found}) {
    if(!found) return null;
    return (
        <div className="display">
            <h2>Informations About {found.name}</h2>
            <h3>Name: {found.name}</h3>
            <p>Capital: {found.capital}</p>
            <p>Continent: {found.region}</p>
            <p>Population: {found.population} people</p>
            <p>Flag:</p><img src={found.flag} loading="lazy" alt={found.name} width="100" />

            
        </div>
    )
}

export default Display