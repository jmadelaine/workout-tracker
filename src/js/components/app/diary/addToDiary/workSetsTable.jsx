import React from 'react'

import { withStyles, Grid, Typography, List } from '@material-ui/core'
import WorkSetControl from './workSetControl'

const styles = theme => ({
    container: {
        display: 'flex',
        flex: '1 1 auto',
        width: '100%',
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
        padding: `0 ${theme.spacing.unit * 4}px`,
    },
    repsCol: {
        width: '40%',
        flex: '1 1 auto',
        padding: `0 ${theme.spacing.unit * 4}px`,
    },
    weightCol: {
        width: '40%',
        flex: '1 1 auto',
        padding: `0 ${theme.spacing.unit * 4}px`,
    },
    buttonsColHeaderSpacer: {
        padding: `${theme.spacing.unit}px 0`,
        width: `${theme.spacing.unit * 11}px`,
    },
})

const testData = [
    {
        index: 0,
        reps: 8,
        weight: 100,
    },
    {
        index: 1,
        reps: 8,
        weight: 100,
    },
    {
        index: 2,
        reps: 8,
        weight: 100,
    },
    {
        index: 3,
        reps: 8,
        weight: 100,
    },
]

const WorkSetsTableHeader = props => {
    const { classes, sets } = props

    return (
        <Grid container className={classes.container}>
            <Grid item xs={12}>
                <Grid container className={classes.columnContainer}>
                    <Grid item className={classes.workSetCol}>
                        <Typography variant="body1" align="center" className={classes.workSetText}>
                            Set
                        </Typography>
                    </Grid>
                    <Grid item className={classes.repsCol}>
                        <Typography variant="body1" align="center" className={classes.workSetText}>
                            Reps
                        </Typography>
                    </Grid>
                    <Grid item className={classes.weightCol}>
                        <Typography variant="body1" align="center" className={classes.workSetText}>
                            Weight
                        </Typography>
                    </Grid>
                    <Grid item className={classes.buttonsColHeaderSpacer} />
                </Grid>
            </Grid>
            <Grid item xs={12}>
                <List>
                    {testData.map(s => (
                        <WorkSetControl
                            key={s.index}
                            workSet={s}
                            classes={{
                                workSetCol: classes.workSetCol,
                                repsCol: classes.repsCol,
                                weightCol: classes.weightCol,
                            }}
                        />
                    ))}
                </List>
            </Grid>
        </Grid>
    )
}

export default withStyles(styles)(WorkSetsTableHeader)
