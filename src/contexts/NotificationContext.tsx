import { createContext, ReactNode, useContext, useState } from "react";
import { Snackbar, Alert, AlertColor, SnackbarOrigin } from "@mui/material";

type NotificationPosition =
  | "topRight"
  | "topLeft"
  | "bottomRight"
  | "bottomLeft";

interface Notification {
  message: string;
  severity?: AlertColor;
  duration?: number;
  action?: React.ReactNode;
  position?: NotificationPosition;
}

interface NotificationContextProps {
  show: (
    message: string,
    severity?: AlertColor,
    duration?: number,
    action?: React.ReactNode,
    position?: NotificationPosition
  ) => void;
}

const NotificationContext = createContext<NotificationContextProps | null>(
  null
);

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [notification, setNotification] = useState<Notification | null>(null);
  const [lastMessage, setLastMessage] = useState<string | null>(null);
  const [anchor, setAnchor] = useState<NotificationPosition>("topRight");

  const show: NotificationContextProps["show"] = (
    message,
    severity = "info",
    duration,
    action,
    position = "topRight"
  ) => {
    if (open && lastMessage === message) return;

    setNotification({ message, severity, duration, action, position });
    setAnchor(position);
    setLastMessage(message);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setLastMessage(null);
  };

  function getAnchorOrigin(position: NotificationPosition): SnackbarOrigin {
    switch (position) {
      case "topLeft":
        return { vertical: "top", horizontal: "left" };
      case "bottomLeft":
        return { vertical: "bottom", horizontal: "left" };
      case "bottomRight":
        return { vertical: "bottom", horizontal: "right" };
      case "topRight":
      default:
        return { vertical: "top", horizontal: "right" };
    }
  }

  return (
    <NotificationContext.Provider value={{ show }}>
      {children}
      <Snackbar
        open={open}
        autoHideDuration={notification?.duration ?? 4000}
        onClose={handleClose}
        anchorOrigin={getAnchorOrigin(anchor)}
      >
        <Alert
          severity={notification?.severity}
          onClose={handleClose}
          variant="filled"
          sx={{ width: "100%" }}
          action={notification?.action}
        >
          {notification?.message}
        </Alert>
      </Snackbar>
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  const ctx = useContext(NotificationContext);
  if (!ctx) {
    throw new Error(
      "useNotification must be used within a NotificationProvider"
    );
  }
  return ctx;
}
