import React, { createContext, cloneElement, useState, Children } from 'react'

const StoreContext = createContext({})

export const StoreProvider = props => {
    const { children } = props

    // Define store state here
    const [isUserAuthenticated, setIsUserAuthenticated] = useState(false)

    return (
        <StoreContext.Provider
            value={{
                store: {
                    // Pass state into store object here
                    isUserAuthenticated,
                    setIsUserAuthenticated,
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
