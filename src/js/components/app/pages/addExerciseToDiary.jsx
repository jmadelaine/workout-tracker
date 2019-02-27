import React, { useState } from 'react'

import { withStyles, Tabs, Tab, Paper } from '@material-ui/core'
import ArrowBackIcon from '@material-ui/icons/ArrowBack'
import AddIcon from '@material-ui/icons/Add'
import MoreVertIcon from '@material-ui/icons/MoreVert'

import PageBase from '../shared/pageBase'

const styles = theme => ({
    tabIndicator: {
        backgroundColor: theme.palette.primary.main,
    },
    tab: {
        display: 'flex',
        flex: '1 1 auto',
        maxWidth: 'none',
    },
})

const AddExerciseToDiaryPage = props => {
    const { classes } = props

    return (
        <PageBase heading="Diary - Add">
            <Paper square>
                <p>something...</p>
            </Paper>
        </PageBase>
    )
}

export default withStyles(styles)(AddExerciseToDiaryPage)
