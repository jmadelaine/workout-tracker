import React, { useState } from 'react'

import { withStyles, Typography, Table, TableHead, TableCell, TableRow, TableBody } from '@material-ui/core'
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
    const { classes, sets } = props
    const [menuAnchorEl, setMenuAnchorEl] = useState(null)

    return (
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
                {testData.map((s, i) => (
                    <WorkSetControl key={i} workSet={s} />
                ))}
            </TableBody>
        </Table>
    )
}

export default withStyles(styles)(WorkSetsTableHeader)
