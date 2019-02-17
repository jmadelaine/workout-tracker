import React from 'react'
import { withStyles } from '@material-ui/core/styles'
import { Typography, Grid, Paper, Button } from '@material-ui/core'
import ChevronLeftIcon from '@material-ui/icons/ChevronLeft'
import ChevronRightIcon from '@material-ui/icons/ChevronRight'

import { getFriendlyRelativeDateString } from '../../../../utils/dateHelpers'

const styles = theme => ({
    paper: {
        margin: '0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    text: {
        lineHeight: `${theme.spacing.unit * 5}px`,
    },
    button: {
        padding: `${theme.spacing.unit}px ${theme.spacing.unit * 3.5}px`,
        borderRadius: '0',
    },
})

const DayNavigator = props => {
    const { classes, date, showPreviousDay, showNextDay } = props
    return (
        <Paper className={classes.paper} square>
            <Grid container justify="space-between">
                <Grid item>
                    <Button className={classes.button} onClick={showPreviousDay}>
                        <ChevronLeftIcon color="action" />
                    </Button>
                </Grid>
                <Grid item>
                    <Typography variant="subtitle1" className={classes.text}>
                        {getFriendlyRelativeDateString(date)}
                    </Typography>
                </Grid>
                <Grid item>
                    <Button className={classes.button} onClick={showNextDay}>
                        <ChevronRightIcon color="action" />
                    </Button>
                </Grid>
            </Grid>
        </Paper>
    )
}

export default withStyles(styles)(DayNavigator)
