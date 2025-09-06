import * as React from 'react';
import { styled, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { Link, Switch, Route, useLocation } from 'react-router-dom';
import './sidebar.css'
import Dashboard from '../Dashboard/Dashboard';
import Admin from '../admin/Admin';
import UserComponent from '../User/UserComponent';
import CommitteComponent from '../Committe/CommitteComponent'
import JobComponent from '../Job/JobComponent';
import NewsComponent from '../News/NewsComponent';
import EventComponents from '../Events/EventComponents';
import { useEffect } from 'react';
import GalleryComponents from '../Gallery/GalleryComponents';
import BlogComponent from '../Blog/BlogComponent';
import ShowAdmin from '../admin/ShowAdmin';
import AllContext from '../../Context/AllContext';
import ShowUser from '../User/ShowUser';
import ShowJob from '../Job/ShowJob';
import ShowJobUser from '../Job/ShowJobUser';
import ShowNews from '../News/ShowNews';
import ShowNewsUser from '../News/ShowNewsUser';
import ShowEvents from '../Events/ShowEvents';
import ShowEventUser from '../Events/ShowEventUser';
import PollIcon from '@mui/icons-material/Poll';
import PollComponent from '../Poll/PollComponent';
import ChatIcon from '@mui/icons-material/Chat';
import DiscussionComponents from '../Discussion/DiscussionComponents';
import FAQComponents from '../FAQ/FAQComponents';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AccountComponents from '../Account/AccountComponents';
import ConteactComponent from '../ContectUs/ConteactComponent';
import NoticeComponents from '../Notice/NoticeComponents';
import AboutSpeech from '../About/AboutSpeech';
const drawerWidth = 240;

const Main = styled('main', { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme, open }) => ({
    flexGrow: 1,
    padding: theme.spacing(3),
    transition: theme.transitions.create('margin', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    marginLeft: `-${drawerWidth}px`,
    ...(open && {
      transition: theme.transitions.create('margin', {
        easing: theme.transitions.easing.easeOut,
        duration: theme.transitions.duration.enteringScreen,
      }),
      marginLeft: 0,
    }),
  }),
);

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
  transition: theme.transitions.create(['margin', 'width'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    width: `calc(100% - ${drawerWidth}px)`,
    marginLeft: `${drawerWidth}px`,
    transition: theme.transitions.create(['margin', 'width'], {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
  justifyContent: 'flex-end',
}));

export default function PersistentDrawerLeft() {
  const Context = React.useContext(AllContext)
  const { settoken } = Context

  const location = useLocation()
  // console.log(location.pathname.split("/")[1])
  useEffect(() => {
    document.title = `Admin/${location.pathname.split("/")[1] === "" ? "Dashboard" : location.pathname.split("/")[1]}`
    // AllAdmin()
    // Alluser()
  }, [location.pathname]);


  const theme = useTheme();
  const [open, setOpen] = React.useState(false);

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar position="fixed" open={open} style={{ height: "60px" }}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            sx={{ mr: 2, ...(open && { display: 'none' }) }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div">
            <Link to="/" className='text-white' style={{ textDecoration: "none" }}>Admin Panel</Link> {location.pathname}
          </Typography>

        </Toolbar>
      </AppBar>
      <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
          },
        }}
        variant="persistent"
        anchor="left"
        open={open}
      >
        <DrawerHeader className='adminheader' style={{ height: "20vh" }}>
          <img className="adminimg" src={require("./adminlogo.png")} alt="" srcSet="" />
          <IconButton onClick={handleDrawerClose}>
            {theme.direction === 'ltr' ? <ChevronLeftIcon /> : <ChevronRightIcon />}
          </IconButton>
        </DrawerHeader>
        <Divider style={{ margin: "20px 0px 0px 0px" }} />
        <List>
          <li className='text-center' style={{ fontSize: "15px", color: "#787471", margin: "0px 65px" }}>PERSONAL</li>
          <Link to="/Dashboard" onClick={handleDrawerClose} style={{ textDecoration: "none", color: "#787471" }}>
            <ListItem className={`${location.pathname === "/Dashboard" && "onhover"} hovers`}>
              <ListItemIcon>
                <i className="fas fa-tachometer-alt"></i>
              </ListItemIcon>
              <ListItemText primary="Dashboard" />
            </ListItem>
          </Link>
          <Link to="/Addadmin" onClick={handleDrawerClose} style={{ textDecoration: "none", color: "#787471" }}>
            <ListItem className={`${location.pathname === "/Addadmin" && "onhover"} hovers`}>
              <ListItemIcon>
                <i className="far fa-plus-square"></i>
              </ListItemIcon>
              <ListItemText primary="Add Admin" />
            </ListItem>
          </Link>
        </List>
        <Divider />
        <List>
          <li className='text-center' style={{ fontSize: "15px", color: "#787471", margin: "0px 50px" }}>MASTER ENTRY</li>
          <Link to="/User" onClick={handleDrawerClose} style={{ textDecoration: "none", color: "#787471" }}>
            <ListItem className={`${location.pathname === "/User" && "onhover"} hovers`}>
              <ListItemIcon>
                <i className="fas fa-user"></i>
              </ListItemIcon>
              <ListItemText primary="User" />
            </ListItem>
          </Link>
          <Link to="/Commite" onClick={handleDrawerClose} style={{ textDecoration: "none", color: "#787471" }}>
            <ListItem className={`${location.pathname === "/Commite" && "onhover"} hovers`}>
              <ListItemIcon>
                <i className="fas fa-users"></i>
              </ListItemIcon>
              <ListItemText primary="Committe" />
            </ListItem>
          </Link>
          <Link to="/Jobs" onClick={handleDrawerClose} style={{ textDecoration: "none", color: "#787471" }}>
            <ListItem className={`${location.pathname === "/Jobs" && "onhover"} hovers`}>
              <ListItemIcon>
                <i className="fa fa-briefcase"></i>
              </ListItemIcon>
              <ListItemText primary="Jobs" />
            </ListItem>
          </Link>
          <Link to="/News" onClick={handleDrawerClose} style={{ textDecoration: "none", color: "#787471" }}>
            <ListItem className={`${location.pathname === "/News" && "onhover"} hovers`}>
              <ListItemIcon>
                <i className="fas fa-newspaper"></i>
              </ListItemIcon>
              <ListItemText primary="News" />
            </ListItem>
          </Link>
          <Link to="/Events" onClick={handleDrawerClose} style={{ textDecoration: "none", color: "#787471" }}>
            <ListItem className={`${location.pathname === "/Events" && "onhover"} hovers`}>
              <ListItemIcon>
                <i className="fas fa-calendar-week"></i>
              </ListItemIcon>
              <ListItemText primary="Events" />
            </ListItem>
          </Link>
          <Link to="/Gallery" onClick={handleDrawerClose} style={{ textDecoration: "none", color: "#787471" }}>
            <ListItem className={`${location.pathname === "/Gallery" && "onhover"} hovers`}>
              <ListItemIcon>
                <i className="fas fa-images"></i>
              </ListItemIcon>
              <ListItemText primary="Gallery" />
            </ListItem>
          </Link>
          {/* <Link to="/Blog" onClick={handleDrawerClose} style={{ textDecoration: "none", color: "#787471" }}>
            <ListItem className={`${location.pathname === "/Blog" && "onhover"} hovers`}>
              <ListItemIcon>
                <i className="fas fa-blog"></i>
              </ListItemIcon>
              <ListItemText primary="Blog" />
            </ListItem>
          </Link> */}
          <Link to="/Poll" onClick={handleDrawerClose} style={{ textDecoration: "none", color: "#787471" }}>
            <ListItem className={`${location.pathname === "/Poll" && "onhover"} hovers`}>
              <ListItemIcon>
                <i className="fas fa-poll"></i>
              </ListItemIcon>
              <ListItemText primary="Poll" />
            </ListItem>
          </Link>
          <Link to="/Discussion" onClick={handleDrawerClose} style={{ textDecoration: "none", color: "#787471" }}>
            <ListItem className={`${location.pathname === "/Discussion" && "onhover"} hovers`}>
              <ListItemIcon>
                <i className="fab fa-rocketchat"></i>
              </ListItemIcon>
              <ListItemText primary="Discussion" />
            </ListItem>
          </Link>
          <Link to="/Contectus" onClick={handleDrawerClose} style={{ textDecoration: "none", color: "#787471" }}>
            <ListItem className={`${location.pathname == "/Contectus" && "onhover"} hovers`}>
              <ListItemIcon>
                <i className="fas fa-phone-volume"></i>
              </ListItemIcon>
              <ListItemText primary="Contact Us" />
            </ListItem>
          </Link>
          <Link to="/FAQ" onClick={handleDrawerClose} style={{ textDecoration: "none", color: "#787471" }}>
            <ListItem className={`${location.pathname === "/FAQ" && "onhover"} hovers`}>
              <ListItemIcon>
                <i className="fa fa-question-circle"></i>
              </ListItemIcon>
              <ListItemText primary="FAQ" />
            </ListItem>
          </Link>
          <Link to="/Notice" onClick={handleDrawerClose} style={{ textDecoration: "none", color: "#787471" }}>
            <ListItem className={`${location.pathname === "/Notice" && "onhover"} hovers`}>
              <ListItemIcon>
                <i className="fas fa-sticky-note"></i>
              </ListItemIcon>
              <ListItemText primary="Notice" />
            </ListItem>
          </Link>
          <Link to="/about" onClick={handleDrawerClose} style={{ textDecoration: "none", color: "#787471" }}>
            <ListItem className={`${location.pathname === "/about" && "onhover"} hovers`}>
              <ListItemIcon>
                <i className="fas fa-comment-alt"></i>
              </ListItemIcon>
              <ListItemText primary="About" />
            </ListItem>
          </Link>
          <Link to="/yourdetail" onClick={handleDrawerClose} style={{ textDecoration: "none", color: "#787471" }}>
            <ListItem className={`${location.pathname == "/yourdetail" && "onhover"} hovers`}>
              <ListItemIcon>
                <i className="fas fa-user-circle"></i>
              </ListItemIcon>
              <ListItemText primary="Your Detail" />
            </ListItem>
          </Link>

          <a href="/" style={{ textDecoration: "none", color: "#827e7b" }}>
            <ListItem onClick={() => settoken(localStorage.removeItem("admintoken"))} className={`${location.pathname === "/Logout" && "onhover"} hovers`}>
              <ListItemIcon>
                <i className="fas fa-sign-out-alt"></i>
              </ListItemIcon>
              <ListItemText primary="LogOut" />
            </ListItem>
          </a>
        </List>
      </Drawer>
      <Main open={open} style={{ width: "100%" }}>
        <DrawerHeader />
        <div>
          <Switch>
            <Route exact path="/" component={Dashboard} />
            <Route exact path="/Dashboard" component={Dashboard} />
            <Route exact path="/Addadmin" component={Admin} />
            <Route exact path="/Addadmin/ShowAdmin/:id" component={ShowAdmin} />
            <Route exact path="/User" component={UserComponent} />
            <Route exact path="/User/detailUser/:id" component={ShowUser} />
            <Route exact path="/Commite" component={CommitteComponent} />
            <Route exact path="/Jobs" component={JobComponent} />
            <Route exact path="/Jobs/detailJob/:id" component={ShowJob} />
            <Route exact path="/Jobs/detailUser/:id" component={ShowJobUser} />
            <Route exact path="/News" component={NewsComponent} />
            <Route exact path="/News/detailNews/:id" component={ShowNews} />
            <Route exact path="/News/detailUser/:id" component={ShowNewsUser} />
            <Route exact path="/Events" component={EventComponents} />
            <Route exact path="/Events/detailEvents/:id" component={ShowEvents} />
            <Route exact path="/Events/detailUser/:id" component={ShowEventUser} />
            <Route exact path="/Gallery" component={GalleryComponents} />
            <Route exact path="/Notice" component={NoticeComponents} />
            <Route exact path="/Poll" component={PollComponent} />
            <Route exact path="/Discussion" component={DiscussionComponents} />
            <Route exact path="/FAQ" component={FAQComponents} />
            <Route exact path="/yourdetail" component={AccountComponents} />
            <Route exact path="/Contectus" component={ConteactComponent} />
            <Route exact path="/about" component={AboutSpeech} />

          </Switch>

        </div>
      </Main>
    </Box>
  );
}
