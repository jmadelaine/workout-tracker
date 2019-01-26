import 'babel-polyfill'
import 'dotenv/config'
import React from 'react'
import { render } from 'react-dom'
import { Provider as ReduxProvider } from 'react-redux'
import configureStore from './js/redux/store/configureStore'
import ApolloClient from 'apollo-boost'
import { ApolloProvider } from 'react-apollo'
import Root from './js/components/Root.jsx'
import { MuiThemeProvider, createMuiTheme } from '@material-ui/core/styles'
import themeOptions from './js/theme/theme1'

const mountPointElement = document.getElementById('mountPoint')
const client = new ApolloClient({ uri: process.env.GRAPHQL_URI })
const store = configureStore()
const theme = createMuiTheme(themeOptions)

const App = () => (
    <ApolloProvider client={client}>
        <ReduxProvider store={store}>
            <MuiThemeProvider theme={theme}>
                <Root />
            </MuiThemeProvider>
        </ReduxProvider>
    </ApolloProvider>
)

mountPointElement ? render(<App />, mountPointElement) : false
