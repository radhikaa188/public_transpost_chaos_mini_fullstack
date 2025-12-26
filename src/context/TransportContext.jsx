import React, { createContext, useState } from 'react'

//1)Context is created
const TransportContext = createContext()


const TransportProvider = ({ children }) => {
    //3) values are set
    const [city, setCity] = useState("Delhi")
    const [route, setRoute] = useState(null)
    const [stop, setStop] = useState(null)

    return (
        // 2)childern is wrapped inside provider
        // 4)values are provided
        <TransportContext.Provider value={{
            city, setCity, route, setRoute, stop, setStop
        }
        }>
            {children}
        </TransportContext.Provider>
    )
}

export default TransportProvider
export { TransportContext }