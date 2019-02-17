import React, { createContext, useState, cloneElement, Children } from 'react'
import { getCurrentDateString } from '../utils/dateHelpers'

const StoreContext = createContext({})

export const StoreProvider = props => {
    const { children } = props

    // Define store state
    const [isUserAuthenticated, setIsUserAuthenticated] = useState(false)
    const [currentDate, setCurrentDate] = useState(getCurrentDateString)

    return (
        <StoreContext.Provider
            value={{
                store: {
                    // Pass state into store object
                    isUserAuthenticated,
                    setIsUserAuthenticated,
                    currentDate,
                    setCurrentDate,
                },
            }}
        >
            {children}
        </StoreContext.Provider>
    )
}

export const StoreConsumer = props => {
    const { children } = props
    return (
        <StoreContext.Consumer>
            {({ store }) => {
                return Children.map(children, child =>
                    cloneElement(child, {
                        store,
                    })
                )
            }}
        </StoreContext.Consumer>
    )
}
