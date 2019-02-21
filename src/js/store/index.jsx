import React, { createContext, useState, cloneElement, Children } from 'react'
import { getCurrentDateString } from '../utils/dateHelpers'
import { getStoredValue, setStoredValue } from './persistentState'

const StoreContext = createContext({})

export const StoreProvider = props => {
    const { children } = props

    // Define store's initial state
    // const [isUserAuthenticated, setIsUserAuthenticatedHook] = useState(Boolean(getStoredValue('isUserAuthenticated')))
    const [isUserAuthenticated, setIsUserAuthenticatedHook] = useState(true)
    const [currentDate, setCurrentDate] = useState(getCurrentDateString())

    const setIsUserAuthenticated = value => {
        setStoredValue('isUserAuthenticated', value)
        setIsUserAuthenticatedHook(value)
    }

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
