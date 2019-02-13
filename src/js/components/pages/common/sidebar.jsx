import React from 'react'
import { withStyles } from '@material-ui/core/styles'
import { Drawer, List, ListItem, ListItemText, ListItemIcon } from '@material-ui/core'
import MenuIcon from '@material-ui/icons/Menu'

const drawerWidth = 240

const styles = theme => ({
    drawer: {
        width: drawerWidth,
        flexShrink: 0,
    },
    drawerPaper: {
        width: drawerWidth,
    },
    topBarSpacer: theme.mixins.toolbar,
})

const Sidebar = props => {
    const { classes } = props

    return (
        <Drawer
            className={classes.drawer}
            variant="permanent"
            classes={{
                paper: classes.drawerPaper,
            }}
            anchor="left"
        >
            <div className={classes.topBarSpacer} />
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
    )
}

export default withStyles(styles)(Sidebar)
