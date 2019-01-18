import React from 'react'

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
} from '@material-ui/core'
import ExpandMoreIcon from '@material-ui/icons/ExpandMore'
import ExpandLessIcon from '@material-ui/icons/ExpandLess'

export default class extends React.Component {
    state = {
        expanded: false,
    }

    toggleExpandPanel = () => {
        this.setState(prevState => ({
            expanded: !prevState.expanded,
        }))
    }

    getExpandIcon = () => {
        return this.state.expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />
    }

    getSetsDisplay = () => {
        return this.props.exercise.sets.map((s, i) => {
            return (
                <TableRow key={i}>
                    <TableCell>{i + 1}</TableCell>
                    <TableCell>{s.reps}</TableCell>
                    <TableCell>{s.weightInKg}</TableCell>
                </TableRow>
            )
        })
    }

    render = () => {
        const expandIcon = this.getExpandIcon()
        const sets = this.getSetsDisplay()
        return (
            <ExpansionPanel expanded={this.state.expanded}>
                <ExpansionPanelSummary onClick={e => e.stopPropagation()}>
                    <Typography
                        variant="body1"
                        style={{ display: 'inline-block' }}
                    >
                        {this.props.exercise.name}
                    </Typography>
                    <Typography
                        variant="body1"
                        style={{ display: 'inline-block' }}
                    >
                        {this.props.exercise.sets.length} sets
                    </Typography>
                    <IconButton
                        onClick={this.toggleExpandPanel}
                        aria-label="Expand"
                        style={{ paddingRight: '12px' }}
                    >
                        {expandIcon}
                    </IconButton>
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
                        <TableBody>{sets}</TableBody>
                    </Table>
                </ExpansionPanelDetails>
            </ExpansionPanel>
        )
    }
}
