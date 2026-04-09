import { useSelector } from "react-redux";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useAppDispatch, type AppState } from "../../../../store/store";
import { Box, Button, Stack } from "@mui/material";
import { authActions } from "@eventhub/modules/login-user/store/login-user.slice";
import axios from "axios";

export const Header : React.FC<{}> = () => {
    const { isAuthenticated, user } = useSelector((state: AppState) => state.auth);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    
    return (
        <Box
        sx={{
            py: 2,
            px: 3,
            borderBottom: "1px solid",
            borderColor: "divider",
            bgcolor: "background.paper",
        }}
        >
        <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{ width: "100%" }}
        >
            <Button
                component={RouterLink}
                to="/"
                variant="text"
                color="primary"
                sx={{ fontWeight: 700, fontSize: "1.1rem" }}
            >
                EventHub
            </Button>

            {!isAuthenticated ? (
            <Stack direction="row" spacing={2}>
                <Button
                    component={RouterLink}
                    to="/login"
                    variant="outlined"
                    color="primary"
                >
                Login
                </Button>
                <Button
                    component={RouterLink}
                    to="/register"
                    variant="contained"
                    color="primary"
                >
                Register
                </Button>
            </Stack>
            ) : (
            <Stack direction="row" spacing={2}>
                {user?.role === "organizer" && (
                <Button
                    component={RouterLink}
                    to="/create-event"
                    variant="contained"
                    color="secondary"
                >
                    Nouvel Event
                </Button>
                )}
                <Button
                    component={RouterLink}
                    to="/my-events"
                    variant="outlined"
                    color="primary"
                >
                    Mes inscriptions
                </Button>
                <Button
                    onClick={async () => {
                        await axios.post("/api/v1/user/logout", {}, { withCredentials: true });
                        dispatch(authActions.logout());
                        navigate("/login");
                    }}
                    variant="outlined"
                    color="error"
                >
                Logout
                </Button>
            </Stack>
            )}
        </Stack>
        </Box>
    );
};
