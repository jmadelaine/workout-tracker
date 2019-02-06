import 'babel-polyfill'
import 'dotenv/config'
import React from 'react'
import { render } from 'react-dom'
import { Provider as ReduxProvider } from 'react-redux'
import configureStore from './js/redux/store/configureStore'
import { BrowserRouter } from 'react-router-dom'
import { ApolloProvider } from 'react-apollo'
import { ApolloClient } from 'apollo-client'
import Root from './js/components/Root.jsx'
import { MuiThemeProvider, createMuiTheme } from '@material-ui/core/styles'
import themeOptions from './js/theme/theme1'
import { HttpLink } from 'apollo-link-http'
import { InMemoryCache } from 'apollo-cache-inmemory'

const mountPointElement = document.getElementById('mountPoint')
const store = configureStore()
const theme = createMuiTheme(themeOptions)

const client = new ApolloClient({
    cache: new InMemoryCache(),
    link: new HttpLink({
        credentials: 'include',
        uri: process.env.GRAPHQL_URI || 'http://localhost:5000/graphql',
    }),
})

const App = () => (
    <BrowserRouter>
        <ApolloProvider client={client}>
            <ReduxProvider store={store}>
                <MuiThemeProvider theme={theme}>
                    <Root />
                </MuiThemeProvider>
            </ReduxProvider>
        </ApolloProvider>
    </BrowserRouter>
)

mountPointElement ? render(<App />, mountPointElement) : false
