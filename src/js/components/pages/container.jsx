import React, { useState } from 'react'
import { Route, Switch, Redirect } from 'react-router-dom'

import ROUTES from '../../routes'

import DashboardPage from './dashboard/index'

const PagesContainer = props => {
    const { signUserIn, isUserAuthenticated } = props

    return <Switch />
}

export default PagesContainer
