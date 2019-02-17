import React from 'react'

import { withStyles, Grid, Typography } from '@material-ui/core'

const styles = theme => ({
    container: {
        display: 'flex',
        flex: '1 1 auto',
        width: '100%',
        flexWrap: 'nowrap',
    },
    columnContainer: {
        display: 'flex',
        flex: '1 1 auto',
        width: '100%',
        flexWrap: 'nowrap',
    },
    workSetCol: {
        width: '20%',
        flex: '1 1 auto',
    },
    repsCol: {
        width: '40%',
        flex: '1 1 auto',
        padding: `0 0 0 ${theme.spacing.unit * 2}px`,
    },
    weightCol: {
        width: '40%',
        flex: '1 1 auto',
        padding: `0 ${theme.spacing.unit * 2}px`,
    },
})

const WorkSetsTableHeader = props => {
    const { classes } = props

    return (
        <Grid container className={classes.container}>
            <Grid item xs={12}>
                <Grid container className={classes.columnContainer}>
                    <Grid item className={classes.workSetCol}>
                        <Typography variant="body1" className={classes.workSetText}>
                            Set
                        </Typography>
                    </Grid>
                    <Grid item className={classes.repsCol}>
                        <Typography variant="body1" className={classes.workSetText}>
                            Reps
                        </Typography>
                    </Grid>
                    <Grid item className={classes.weightCol}>
                        <Typography variant="body1" className={classes.workSetText}>
                            Weight
                        </Typography>
                    </Grid>
                </Grid>
            </Grid>
            <Grid item className={classes.buttons} />
        </Grid>
    )
}

export default withStyles(styles)(WorkSetsTableHeader)
