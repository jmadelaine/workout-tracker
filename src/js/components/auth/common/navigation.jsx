import React from 'react'
import { Grid } from '@material-ui/core'

const Navigation = props => {
    const { doubleLayout, firstLink, secondLink } = props

    if (doubleLayout) {
        return (
            <Grid container justify="space-between">
                {firstLink && <Grid item>{firstLink}</Grid>}
                {secondLink && <Grid item>{secondLink}</Grid>}
            </Grid>
        )
    } else {
        return (
            <Grid container justify="center">
                {firstLink && <Grid item>{firstLink}</Grid>}
            </Grid>
        )
    }
}

export default Navigation
