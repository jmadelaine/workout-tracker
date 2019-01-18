import './less/style.less'
import 'babel-polyfill'
import React from 'react'
import { render } from 'react-dom'
import { Provider } from 'react-redux'
import configureStore from './js/redux/store/configureStore'
import App from './js/components/App.jsx'

const store = configureStore()
const rootElement = document.getElementById('root')

rootElement
    ? render(
          <Provider store={store}>
              <App />
          </Provider>,
          rootElement
      )
    : false
