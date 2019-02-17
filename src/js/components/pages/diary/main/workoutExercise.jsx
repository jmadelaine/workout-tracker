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
    ExpansionPanelDetails,
    withStyles,
    Grid,
    Paper,
    ClickAwayListener,
    Menu,
    MenuItem,
} from '@material-ui/core'
import ExpandMoreIcon from '@material-ui/icons/ExpandMore'
import ExpandLessIcon from '@material-ui/icons/ExpandLess'
import MoreVertIcon from '@material-ui/icons/MoreVert'

const styles = theme => ({
    paper: {
        margin: `${theme.spacing.unit}px`,
    },
    summary: {
        padding: `${theme.spacing.unit}px`,
    },
    summaryTextMain: {
        padding: `0 ${theme.spacing.unit * 2}px 0 ${theme.spacing.unit * 1.5}px`,
        lineHeight: '48px',
    },
    stretchGrid: {
        display: 'flex',
        flex: 1,
        maxWidth: 'calc(100% - 96px)',
    },
    innerGrid: {
        display: 'flex',
        flexWrap: 'nowrap',
    },
    stretchName: {
        flex: '0 1 auto',
        minWidth: '0',
    },
    stretchSets: {
        flex: '0 1 auto',
        minWidth: '112px',
    },
    expansionPanel: {
        boxShadow: 'none',
    },
    expansionPanelDetailsRoot: {
        padding: '0',
        // TODO: remove bottom border of final row
    },
})

const WorkoutExercise = props => {
    const { classes, workoutExercise, onEdit, onDelete } = props
    const [isExpanded, setIsExpanded] = useState(false)
    const [menuAnchorEl, setMenuAnchorEl] = useState(null)

    const workoutReps = workoutExercise.workSets.map(s => s.reps).sort()
    const repsString =
        workoutReps.length > 0
            ? workoutReps.length > 1 && workoutReps[0] !== workoutReps[workoutReps.length - 1]
                ? `${workoutReps[0]}-${workoutReps[workoutReps.length - 1]}`
                : `${workoutReps[0]}`
            : '-'

    return (
        <Paper className={classes.paper}>
            <Grid container>
                <Grid item xs={12}>
                    <Grid container justify="space-between" className={classes.summary}>
                        <Grid item className={classes.stretchGrid}>
                            <Grid container className={classes.innerGrid}>
                                <Grid item className={classes.stretchName}>
                                    <Typography noWrap variant="body1" className={classes.summaryTextMain}>
                                        {workoutExercise.name}
                                    </Typography>
                                </Grid>
                                <Grid item className={classes.stretchSets}>
                                    <Typography noWrap variant="body1" className={classes.summaryTextMain}>
                                        {`${workoutExercise.workSets.length} x ${repsString}`}
                                    </Typography>
                                </Grid>
                            </Grid>
                        </Grid>
                        <Grid item>
                            <IconButton aria-label="Expand" onClick={() => setIsExpanded(!isExpanded)}>
                                {isExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                            </IconButton>
                            <IconButton onClick={event => setMenuAnchorEl(event.target)}>
                                <MoreVertIcon />
                            </IconButton>
                            <ClickAwayListener onClickAway={() => setMenuAnchorEl(null)}>
                                <div>
                                    <Menu
                                        open={menuAnchorEl !== null}
                                        getContentAnchorEl={null}
                                        anchorEl={menuAnchorEl}
                                        anchorOrigin={{
                                            vertical: 'bottom',
                                            horizontal: 'left',
                                        }}
                                    >
                                        <MenuItem onClick={() => onEdit(workoutExercise.id)}>Edit</MenuItem>
                                        <MenuItem onClick={() => onDelete(workoutExercise.id)}>Delete</MenuItem>
                                    </Menu>
                                </div>
                            </ClickAwayListener>
                        </Grid>
                    </Grid>
                </Grid>
                <Grid item xs={12}>
                    <ExpansionPanel expanded={isExpanded} className={classes.expansionPanel}>
                        <ExpansionPanelDetails
                            classes={{
                                root: classes.expansionPanelDetailsRoot,
                            }}
                        >
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell>Set</TableCell>
                                        <TableCell>Reps</TableCell>
                                        <TableCell>Weight (kg)</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {workoutExercise.workSets.map((s, i) => {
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
                </Grid>
            </Grid>
        </Paper>
    )
}

export default withStyles(styles)(WorkoutExercise)
