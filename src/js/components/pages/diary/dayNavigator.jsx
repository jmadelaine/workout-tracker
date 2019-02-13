import React from 'react'
import { withStyles } from '@material-ui/core/styles'
import { Typography, Grid, IconButton, Paper } from '@material-ui/core'
import ChevronLeftIcon from '@material-ui/icons/ChevronLeft'
import ChevronRightIcon from '@material-ui/icons/ChevronRight'

const styles = theme => ({
    paper: {
        margin: '0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: `${theme.spacing.unit * 2}px ${theme.spacing.unit * 3}px ${theme.spacing.unit * 3}px`,
    },
    text: {},
})

const DayNavigator = props => {
    const { classes } = props

    return (
        <Paper className={classes.paper}>
            <Grid container justify="space-between">
                <Grid item>
                    <IconButton color="inherit">
                        <ChevronLeftIcon />
                    </IconButton>
                </Grid>
                <Grid item>
                    <Typography className={classes.text}>Today</Typography>
                </Grid>
                <Grid item>
                    <IconButton color="inherit">
                        <ChevronRightIcon />
                    </IconButton>
                </Grid>
            </Grid>
        </Paper>
    )
}

export default withStyles(styles)(DayNavigator)
