import React from 'react'
import { Mutation } from 'react-apollo'

import { withStyles, Typography, Button } from '@material-ui/core'
import MenuIcon from '@material-ui/icons/Menu'
import PersonIcon from '@material-ui/icons/Person'

import PageBase from '../shared/pageBase'
import Loading from '../shared/loadingSection'

import STRING_TABLE from '../../../stringTable'
import MUTATIONS from '../../../database/mutations'

const styles = theme => ({})

const DashboardPage = props => {
    const { classes, store } = props
    const { setIsUserAuthenticated } = store

    return (
        <Mutation
            mutation={MUTATIONS.SIGN_OUT}
            onError={err => {
                setErrorMessage(STRING_TABLE.FORMS.ERRORS.SUBMIT)
            }}
            onCompleted={data => {
                if (data.signOut) {
                    setIsUserAuthenticated(false)
                } else {
                    setErrorMessage(STRING_TABLE.FORMS.ERRORS.SUBMIT)
                }
            }}
        >
            {(signOut, { loading }) =>
                loading ? (
                    <Loading />
                ) : (
                    <PageBase heading="Dashboard">
                        <Typography>Nothing to see here...</Typography>
                        <Button onClick={signOut}>Sign out</Button>
                    </PageBase>
                )
            }
        </Mutation>
    )
}

export default withStyles(styles)(DashboardPage)
