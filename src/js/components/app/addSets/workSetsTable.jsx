import React, { useState } from 'react'

import { withStyles, Typography, Table, TableHead, TableCell, TableRow, TableBody, Paper } from '@material-ui/core'
import WorkSetControl from './workSetControl'

const styles = theme => ({
    paper: {
        display: 'flex',
        flex: '1 1 auto',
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
    const { classes, workSets, deleteWorkSet, editWorkSet, idOfWorkSetBeingEdited } = props

    return (
        <Paper className={classes.paper}>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>
                            <Typography variant="body1" align="center" className={classes.workSetText}>
                                Set
                            </Typography>
                        </TableCell>
                        <TableCell>
                            <Typography variant="body1" align="center" className={classes.workSetText}>
                                Reps
                            </Typography>
                        </TableCell>
                        <TableCell>
                            <Typography variant="body1" align="center" className={classes.workSetText}>
                                Weight
                            </Typography>
                        </TableCell>
                        <TableCell />
                    </TableRow>
                </TableHead>
                <TableBody>
                    {workSets.map((s, i) => (
                        <WorkSetControl
                            key={s.id}
                            index={i}
                            workSet={s}
                            deleteWorkSet={deleteWorkSet}
                            isEditing={s.id === idOfWorkSetBeingEdited}
                            isDisabled={s.id !== idOfWorkSetBeingEdited && idOfWorkSetBeingEdited !== null}
                            editWorkSet={editWorkSet}
                        />
                    ))}
                </TableBody>
            </Table>
        </Paper>
    )
}

export default withStyles(styles)(WorkSetsTableHeader)
