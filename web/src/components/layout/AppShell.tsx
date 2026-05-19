import CloseIcon from "@mui/icons-material/Close";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuIcon from "@mui/icons-material/Menu";
import {
  Box,
  Button,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate, useParams } from "react-router-dom";
import { Logo } from "../brand/Logo";
import { useAuth } from "../../hooks/useAuth";
import { useConnections } from "../../hooks/useConnections";
import { logOut } from "../../services/auth";

const DRAWER_WIDTH = 260;

const drawerPaperStyles = {
  width: DRAWER_WIDTH,
  boxSizing: "border-box",
  borderRight: 1,
  borderColor: "divider",
  display: "flex",
  flexDirection: "column",
} as const;

export const AppShell = () => {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
  const [mobileOpen, setMobileOpen] = useState(false);

  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { connectionId } = useParams();
  const { connections } = useConnections(user?.uid);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (isDesktop) setMobileOpen(false);
  }, [isDesktop]);

  const closeMobileMenu = () => {
    if (!isDesktop) setMobileOpen(false);
  };

  const handleLogout = async () => {
    await logOut();
    navigate("/login");
  };

  const goToConnections = () => {
    navigate("/connections");
    closeMobileMenu();
  };

  const sidebarContent = (
    <>
      <Box
        className="flex h-12 shrink-0 items-center justify-center px-3"
        sx={{ borderBottom: 1, borderColor: "divider", bgcolor: "background.default" }}
      >
        <Logo height={22} maxWidth={120} />
        {!isDesktop && (
          <IconButton
            onClick={closeMobileMenu}
            aria-label="Fechar menu"
            size="small"
            sx={{ color: "text.secondary" }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        )}
      </Box>

      <Box className="shrink-0 p-3">
        <Button fullWidth variant="contained" onClick={goToConnections}>
          Conexões
        </Button>
      </Box>

      <List dense className="min-h-0 flex-1 overflow-y-auto px-2">
        {connections.map((connection) => (
          <ListItemButton
            key={connection.id}
            component={NavLink}
            to={`/connections/${connection.id}`}
            selected={connectionId === connection.id}
            onClick={closeMobileMenu}
            sx={{ borderRadius: 2, mb: 0.5 }}
          >
            <ListItemText
              primary={connection.name}
              slotProps={{ primary: { noWrap: true } }}
            />
          </ListItemButton>
        ))}
      </List>

      <Box className="shrink-0 p-3" sx={{ borderTop: 1, borderColor: "divider" }}>
        <Typography
          variant="caption"
          color="text.secondary"
          className="mb-2 block truncate text-center"
          title={user?.email ?? undefined}
        >
          {user?.email}
        </Typography>
        <Button
          fullWidth
          variant="outlined"
          color="error"
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
          size="small"
        >
          Sair
        </Button>
      </Box>
    </>
  );

  return (
    <Box className="flex min-h-screen" sx={{ bgcolor: "background.default" }}>
      <Box
        component="nav"
        aria-label="Navegação principal"
        sx={{ width: { md: DRAWER_WIDTH }, flexShrink: { md: 0 } }}
      >
        {isDesktop ? (
          <Drawer
            variant="permanent"
            open
            sx={{
              "& .MuiDrawer-paper": drawerPaperStyles,
            }}
          >
            {sidebarContent}
          </Drawer>
        ) : (
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={closeMobileMenu}
            ModalProps={{ keepMounted: true }}
            sx={{
              "& .MuiDrawer-paper": drawerPaperStyles,
            }}
          >
            {sidebarContent}
          </Drawer>
        )}
      </Box>

      <Box className="flex min-h-screen min-w-0 flex-1 flex-col">
        {!isDesktop && (
          <Box
            component="header"
            className="sticky top-0 z-10 flex shrink-0 items-center gap-2 px-2 py-2"
            sx={{
              borderBottom: 1,
              borderColor: "divider",
              bgcolor: "background.default",
            }}
          >
            <IconButton
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu"
              edge="start"
              sx={{ color: "primary.main" }}
            >
              <MenuIcon />
            </IconButton>
            <Logo height={20} maxWidth={96} />
          </Box>
        )}

        <Box
          component="main"
          sx={{
            flex: 1,
            p: { xs: 2, sm: 3 },
            minWidth: 0,
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};
