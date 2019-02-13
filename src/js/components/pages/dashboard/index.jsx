import React, { useState, Fragment } from 'react'

import { withStyles } from '@material-ui/core/styles'
import {
    CssBaseline,
    AppBar,
    Toolbar,
    Typography,
    Button,
    Drawer,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
} from '@material-ui/core'
import MenuIcon from '@material-ui/icons/Menu'

const drawerWidth = 240

const styles = theme => ({
    root: {
        display: 'flex',
    },
    appBar: {
        zIndex: '1300',
    },
    drawer: {
        width: drawerWidth,
        flexShrink: 0,
    },
    drawerPaper: {
        width: drawerWidth,
    },
    drawerTopSpace: theme.mixins.toolbar,
    grow: {
        flexGrow: 1,
    },
    main: {
        flexGrow: 1,
        backgroundColor: theme.palette.background.default,
        padding: theme.spacing.unit * 3,
    },
})

const Dashboard = props => {
    const { classes } = props

    return (
        <div className={classes.root}>
            <CssBaseline />
            <AppBar position="fixed" className={classes.appBar}>
                <Toolbar>
                    <Typography variant="h6" color="inherit" className={classes.grow} noWrap>
                        Dashboard
                    </Typography>
                    <Button color="inherit">Login</Button>
                </Toolbar>
            </AppBar>
            <Drawer
                className={classes.drawer}
                variant="permanent"
                classes={{
                    paper: classes.drawerPaper,
                }}
                anchor="left"
            >
                <div className={classes.drawerTopSpace} />
                <List>
                    {['Item 1', 'Item 2'].map((text, index) => (
                        <ListItem button key={text}>
                            <ListItemIcon>
                                <MenuIcon />
                            </ListItemIcon>
                            <ListItemText primary={text} />
                        </ListItem>
                    ))}
                </List>
            </Drawer>
            <main className={classes.main}>
                <p />
            </main>
        </div>
    )
}

export default withStyles(styles)(Dashboard)
