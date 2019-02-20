import React, { useState } from 'react'

import {
    withStyles,
    Grid,
    Typography,
    IconButton,
    ClickAwayListener,
    Menu,
    MenuItem,
    ListItem,
} from '@material-ui/core'
import MoreVertIcon from '@material-ui/icons/MoreVert'
import DragIndicatorIcon from '@material-ui/icons/DragIndicator'

import RepsInput from './repsInput'
import WeightInput from './weightInput'

const styles = theme => ({
    root: {
        padding: '0',
    },
    gutters: {
        padding: '0',
    },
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
    buttonsCol: {
        flex: '0 0 auto',
        padding: `${theme.spacing.unit}px 0`,
    },
    drag: {
        display: 'inline-block',
        cursor: 'move',
        textAlign: 'center',
        flex: '0 0 auto',
        fontSize: theme.typography.pxToRem(24),
        padding: '12px 4px',
        overflow: 'visible', // Explicitly set the default value to solve a bug on IE 11.
        color: theme.palette.grey[500],
        verticalAlign: 'middle',
    },
    dragLabel: {
        width: '100%',
        display: 'flex',
        alignItems: 'inherit',
        justifyContent: 'inherit',
    },
})

const WorkSetControl = props => {
    const { classes, store, workSet, setWorkSet, deleteWorkSet } = props
    const [menuAnchorEl, setMenuAnchorEl] = useState(null)

    return (
        <ListItem
            classes={{
                root: classes.root,
                gutters: classes.gutters,
            }}
        >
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
                            <WeightInput
                                weight={workSet.weight}
                                setWeight={w => setWorkSet({ weight: w, ...workSet })}
                            />
                        </Grid>
                    </Grid>
                </Grid>
                <Grid item className={classes.buttonsCol}>
                    <IconButton onClick={event => setMenuAnchorEl(event.target)}>
                        <MoreVertIcon />
                    </IconButton>
                    <div className={classes.drag}>
                        <span className={classes.dragLabel}>
                            <DragIndicatorIcon />
                        </span>
                    </div>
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
        </ListItem>
    )
}

export default withStyles(styles)(WorkSetControl)
