import React, { useState } from 'react'
import {
    Typography,
    IconButton,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    ExpansionPanel,
    ExpansionPanelSummary,
    ExpansionPanelDetails,
    withStyles,
    Grid,
} from '@material-ui/core'
import ExpandMoreIcon from '@material-ui/icons/ExpandMore'
import ExpandLessIcon from '@material-ui/icons/ExpandLess'

const styles = theme => ({
    summaryTextMain: {
        display: 'inline-block',
        padding: `${theme.spacing.unit}px ${theme.spacing.unit * 2}px ${theme.spacing.unit}px`,
    },
    expansionPanelSummaryRoot: {
        padding: '0',
    },
    expansionPanelSummaryContent: {
        margin: '0',
    },
    expansionPanelSummaryExpanded: {
        margin: '0',
        padding: '0',
    },
})

const WorkoutExercise = props => {
    const { classes, workoutExercise } = props
    const [isExpanded, setIsExpanded] = useState(false)

    return (
        <ExpansionPanel expanded={isExpanded}>
            <ExpansionPanelSummary
                onClick={e => e.stopPropagation()}
                classes={{
                    root: classes.expansionPanelSummaryRoot,
                    content: classes.expansionPanelSummaryContent,
                    expanded: classes.expansionPanelSummaryExpanded,
                }}
            >
                <Grid container justify="space-between">
                    <Grid item>
                        <Typography variant="body1" className={classes.summaryTextMain}>
                            {workoutExercise.name}
                        </Typography>
                        <Typography variant="body1" className={classes.summaryTextMain}>
                            {workoutExercise.sets.length} sets
                        </Typography>
                        <Typography variant="body1" className={classes.summaryTextMain}>
                            {8}
                        </Typography>
                    </Grid>
                    <Grid item>
                        {isExpanded ? (
                            <IconButton
                                onClick={() => setIsExpanded(false)}
                                aria-label="Expand"
                                className={classes.expandButton}
                            >
                                <ExpandLessIcon />
                            </IconButton>
                        ) : (
                            <IconButton
                                onClick={() => setIsExpanded(true)}
                                aria-label="Expand"
                                className={classes.expandButton}
                            >
                                <ExpandMoreIcon />
                            </IconButton>
                        )}
                    </Grid>
                </Grid>
            </ExpansionPanelSummary>
            <ExpansionPanelDetails>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Set</TableCell>
                            <TableCell>Reps</TableCell>
                            <TableCell>Weight (kg)</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {workoutExercise.sets.map((s, i) => {
                            return (
                                <TableRow key={i}>
                                    <TableCell>{i + 1}</TableCell>
                                    <TableCell>{s.reps}</TableCell>
                                    <TableCell>{s.weight}</TableCell>
                                </TableRow>
                            )
                        })}
                    </TableBody>
                </Table>
            </ExpansionPanelDetails>
        </ExpansionPanel>
    )
}

export default withStyles(styles)(WorkoutExercise)
