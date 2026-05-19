import { createTheme } from "@mui/material/styles";

const backgroundDefault = "#333333";
const backgroundPaper = "#333333";
const accent = "#FBDE09";
const accentDark = "#E0C608";
const textPrimary = "#FAF9F3";
const textSecondary = "#B8B8B8";
const divider = "#4D4D4D";

export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: accent,
      dark: accentDark,
      contrastText: "#1A1A1A",
    },
    secondary: {
      main: textSecondary,
    },
    error: {
      main: "#EF4444",
      dark: "#DC2626",
      contrastText: "#FFFFFF",
    },
    success: {
      main: "#22C55E",
      dark: "#16A34A",
      contrastText: "#FFFFFF",
    },
    background: {
      default: backgroundDefault,
      paper: backgroundPaper,
    },
    text: {
      primary: textPrimary,
      secondary: textSecondary,
    },
    divider,
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: backgroundDefault,
          color: textPrimary,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          borderRadius: 8,
        },
        contained: {
          "&.MuiButton-containedPrimary": {
            backgroundColor: accent,
            color: "#1A1A1A",
            "&:hover": {
              backgroundColor: accentDark,
            },
          },
          "&.MuiButton-containedSuccess": {
            backgroundColor: "#22C55E",
            color: "#FFFFFF",
            "&:hover": {
              backgroundColor: "#16A34A",
            },
          },
        },
        outlined: {
          "&.MuiButton-outlinedPrimary": {
            borderColor: accent,
            color: accent,
            "&:hover": {
              borderColor: accentDark,
              backgroundColor: "rgba(251, 222, 9, 0.08)",
            },
          },
          "&.MuiButton-outlinedError": {
            borderColor: "#EF4444",
            color: "#EF4444",
            "&:hover": {
              borderColor: "#DC2626",
              backgroundColor: "rgba(239, 68, 68, 0.08)",
            },
          },
        },
        text: {
          "&.MuiButton-textPrimary": {
            color: accent,
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          backgroundColor: backgroundPaper,
          border: `1px solid ${divider}`,
          boxShadow: "none",
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: backgroundDefault,
          borderRight: `1px solid ${divider}`,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: backgroundPaper,
          borderBottom: `1px solid ${divider}`,
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          "&.Mui-selected": {
            backgroundColor: "rgba(251, 222, 9, 0.16)",
            "&:hover": {
              backgroundColor: "rgba(251, 222, 9, 0.22)",
            },
          },
          "&:hover": {
            backgroundColor: "rgba(255, 255, 255, 0.06)",
          },
        },
      },
    },
    MuiTableSortLabel: {
      styleOverrides: {
        root: {
          color: textSecondary,
          "&:hover": {
            color: textPrimary,
          },
          "&.Mui-active": {
            color: accent,
          },
        },
        icon: {
          color: `${accent} !important`,
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          color: textSecondary,
          fontWeight: 600,
          borderBottom: `1px solid ${divider}`,
        },
        root: {
          borderBottom: `1px solid ${divider}`,
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          "&:hover": {
            backgroundColor: "rgba(255, 255, 255, 0.04)",
          },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: {
          backgroundColor: accent,
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          "&.Mui-selected": {
            color: accent,
          },
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: textSecondary,
          "&.Mui-checked": {
            color: accent,
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            backgroundColor: backgroundDefault,
            "& fieldset": {
              borderColor: divider,
            },
            "&:hover fieldset": {
              borderColor: textSecondary,
            },
            "&.Mui-focused fieldset": {
              borderColor: accent,
            },
          },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: backgroundPaper,
          overflow: "visible",
        },
      },
    },
    MuiDialogContent: {
      styleOverrides: {
        root: {
          overflow: "visible",
          paddingTop: 20,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          border: "none",
          "&.MuiAlert-standardError": {
            backgroundColor: "rgba(248, 113, 113, 0.12)",
            color: "#fca5a5",
          },
          "&.MuiAlert-filledSuccess": {
            backgroundColor: "#22c55e",
            color: "#ffffff",
          },
          "&.MuiAlert-filledError": {
            backgroundColor: "#ef4444",
            color: "#ffffff",
          },
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          color: accent,
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        colorError: {
          color: "#f87171",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          backgroundColor: "rgba(255, 255, 255, 0.08)",
          color: textPrimary,
          border: `1px solid ${divider}`,
        },
      },
    },
  },
});
