import React from 'react'
import { withStyles } from '@material-ui/core/styles'
import { Typography, Grid, Paper, Button } from '@material-ui/core'
import ChevronLeftIcon from '@material-ui/icons/ChevronLeft'
import ChevronRightIcon from '@material-ui/icons/ChevronRight'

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
    },
})

const DayNavigator = props => {
    const { classes } = props

    return (
        <Paper className={classes.paper}>
            <Grid container justify="space-between">
                <Grid item>
                    <Button className={classes.button}>
                        <ChevronLeftIcon color="action" />
                    </Button>
                </Grid>
                <Grid item>
                    <Typography variant="subtitle1" className={classes.text}>
                        Today
                    </Typography>
                </Grid>
                <Grid item>
                    <Button className={classes.button}>
                        <ChevronRightIcon color="action" />
                    </Button>
                </Grid>
            </Grid>
        </Paper>
    )
}

export default withStyles(styles)(DayNavigator)
