import React, { useState } from 'react'

import { withStyles, Grid, Typography, IconButton, ClickAwayListener, Menu, MenuItem } from '@material-ui/core'
import MoreVertIcon from '@material-ui/icons/MoreVert'
import DragIndicatorIcon from '@material-ui/icons/DragIndicator'

import RepsInput from './repsInput'
import WeightInput from './weightInput'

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
    workSetText: {
        width: '100%',
        lineHeight: `${theme.spacing.unit * 8}px`,
        textAlign: 'center',
    },
    workSetCol: {
        width: '33%',
        flex: '1 1 auto',
    },
    repsCol: {
        width: '33%',
        flex: '1 1 auto',
        padding: `0 0 0 ${theme.spacing.unit * 2}px`,
    },
    weightCol: {
        width: '34%',
        flex: '1 1 auto',
        padding: `0 ${theme.spacing.unit * 2}px`,
    },
    buttons: {
        flex: '0 0 auto',
    },
    dragButton: {
        transform: 'rotate(90deg)',
        cursor: 'move',
    },
})

const WorkSetControl = props => {
    const { classes, store, workSet, setWorkSet, deleteWorkSet } = props
    const [menuAnchorEl, setMenuAnchorEl] = useState(null)

    return (
        <Grid container className={classes.container}>
            <Grid item xs={12}>
                <Grid container className={classes.columnContainer}>
                    <Grid item className={classes.workSetCol}>
                        <Typography variant="body1" className={classes.workSetText}>
                            {workSet.index + 1}
                        </Typography>
                    </Grid>
                    <Grid item className={classes.repsCol}>
                        <RepsInput reps={workSet.reps} setReps={r => setWorkSet({ reps: r, ...workSet })} />
                    </Grid>
                    <Grid item className={classes.weightCol}>
                        <WeightInput weight={workSet.weight} setWeight={w => setWorkSet({ weight: w, ...workSet })} />
                    </Grid>
                </Grid>
            </Grid>
            <Grid item className={classes.buttons}>
                <IconButton className={classes.dragButton}>
                    <DragIndicatorIcon />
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
                            <MenuItem onClick={() => onEdit(workoutExercise.id)}>Duplicate</MenuItem>
                            <MenuItem onClick={() => onDelete(workoutExercise.id)}>Delete</MenuItem>
                        </Menu>
                    </div>
                </ClickAwayListener>
            </Grid>
        </Grid>
    )
}

export default withStyles(styles)(WorkSetControl)
