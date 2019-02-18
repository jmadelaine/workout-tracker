import React, { createContext, useState, cloneElement, Children } from 'react'
import { getCurrentDateString } from '../utils/dateHelpers'

const StoreContext = createContext({})

const getIsUserAuthenticatedFromLocalStorage = () => {
    const localStorage = window.localStorage
    if (Boolean(localStorage)) {
        return localStorage.getItem('isUserAuthenticated') === 'true'
    }
    return false
}

const setIsUserAuthenticatedToLocalStorage = value => {
    const localStorage = window.localStorage
    if (Boolean(localStorage)) {
        localStorage.setItem('isUserAuthenticated', Boolean(value))
    }
}

export const StoreProvider = props => {
    const { children } = props

    // Define store state
    const [isUserAuthenticated, setIsUserAuthenticatedHook] = useState(getIsUserAuthenticatedFromLocalStorage)
    const [currentDate, setCurrentDate] = useState(getCurrentDateString)

    console.log(`in store: ${isUserAuthenticated}`)

    const setIsUserAuthenticated = value => {
        console.log(`value: ${value}`)
        setIsUserAuthenticatedToLocalStorage(value)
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
