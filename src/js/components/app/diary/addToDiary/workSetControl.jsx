import React, { useState } from 'react'
import classNames from 'classnames'

import { withStyles, Typography, IconButton, TableRow, TableCell } from '@material-ui/core'
import DeleteIcon from '@material-ui/icons/Delete'
import DragIndicatorIcon from '@material-ui/icons/DragIndicator'

const styles = theme => ({
    container: {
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
    rowDisabled: {
        backgroundColor: theme.palette.grey[200],
    },
    clickable: {
        cursor: 'pointer',
    },
})

const WorkSetControl = props => {
    const { classes, index, workSet, deleteWorkSet, isEditing, editWorkSet, isDisabled } = props

    return (
        <TableRow
            key={workSet.index}
            className={classNames({
                [classes.rowDisabled]: isDisabled,
            })}
        >
            <TableCell className={classes.clickable} onClick={() => editWorkSet(workSet.id)}>
                <Typography variant="body1" align="center" className={classes.workSetText}>
                    {Number(index) + 1}
                </Typography>
            </TableCell>
            <TableCell className={classes.clickable} onClick={() => editWorkSet(workSet.id)}>
                <Typography variant="body1" align="center" className={classes.workSetText}>
                    {workSet.reps}
                </Typography>
            </TableCell>
            <TableCell className={classes.clickable} onClick={() => editWorkSet(workSet.id)}>
                <Typography variant="body1" align="center" className={classes.workSetText}>
                    {workSet.weight}
                </Typography>
            </TableCell>
            <TableCell>
                <IconButton disabled={isDisabled || isEditing} onClick={() => deleteWorkSet(workSet.id)}>
                    <DeleteIcon />
                </IconButton>
                <div className={classes.drag}>
                    <span className={classes.dragLabel}>
                        <DragIndicatorIcon />
                    </span>
                </div>
            </TableCell>
        </TableRow>
    )
}

export default withStyles(styles)(WorkSetControl)
