import React, { useState } from 'react'

import { withStyles } from '@material-ui/core/styles'
import { CssBaseline, Typography } from '@material-ui/core'

import TopBar from '../common/topBar'
import Sidebar from '../common/sidebar'

import { getRelativeDate } from '../../../utils/util'
import DayNavigator from './dayNavigator'
import DiaryWorkout from './diaryWorkout'

const styles = theme => ({
    root: {
        display: 'flex',
    },
    main: {
        flexGrow: 1,
    },
    topBarSpacer: theme.mixins.toolbar,
})

const DiaryPage = props => {
    const { classes, store } = props

    // const [dateShown, setDateShown] = useState(currentDate)
    const [entry, setEntry] = useState(null)

    // decrementDateShown = () => {
    //     this.changeDateShown(-1)
    // }

    // incrementDateShown = () => {
    //     this.changeDateShown(1)
    // }

    // changeDateShown = increment => {
    //     // TODO: create verbose from entry and set to state
    //     setDateShown(getRelativeDate(dateShown, increment))
    //     // TODO: set entry
    // }

    // getWorkoutsJsx = () => {
    //     const entry = this.state.entry
    //     if (entry === undefined) return undefined

    //     return entry.workouts.map((w, i) => <DiaryWorkout key={i} workout={w} onEdit={this.onEditWorkout} />)
    // }

    return (
        <div className={classes.root}>
            <CssBaseline />
            <TopBar heading="Diary" />
            <Sidebar />
            <main className={classes.main}>
                <div className={classes.topBarSpacer} />
                <DayNavigator />
            </main>
        </div>
    )
}

export default withStyles(styles)(DiaryPage)
