import 'babel-polyfill'
import 'dotenv/config'
import React from 'react'
import { render } from 'react-dom'
import { BrowserRouter } from 'react-router-dom'
import { ApolloProvider } from 'react-apollo'
import { ApolloClient } from 'apollo-client'
import Root from './js/components/Root.jsx'
import { MuiThemeProvider, createMuiTheme } from '@material-ui/core/styles'
import themeOptions from './js/theme/theme1'
import { HttpLink } from 'apollo-link-http'
import { InMemoryCache } from 'apollo-cache-inmemory'
import { StoreProvider, StoreConsumer } from './js/store/index'

const mountPointElement = document.getElementById('mountPoint')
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
            <MuiThemeProvider theme={theme}>
                <StoreProvider>
                    <StoreConsumer>
                        <Root />
                    </StoreConsumer>
                </StoreProvider>
            </MuiThemeProvider>
        </ApolloProvider>
    </BrowserRouter>
)

mountPointElement ? render(<App />, mountPointElement) : false
