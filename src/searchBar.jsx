import React from "react"

function Search({search}) {
    const [input, setInput] = React.useState("")

    const handleSubmit = (e) => {
        e.preventDefault()
        if(!input) return
        console.log(input)
        search(input)
        setInput("")

    }


    return (
        <form action="" onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter Country"  value={input} onChange={(e) => {
                setInput(e.target.value)
            }}/>
            <button type="submit">Search</button>
        </form>
    )
}

export default Search