import {
    Alert,
    Box,
    Button,
    Chip,
    LinearProgress,
    Paper,
    Skeleton,
    Stack,
    Typography,
} from "@mui/material";
import { useEventDetail } from "../../hooks/use-event-detail";
import { useNavigate } from "react-router-dom";

export const EventDetailPage: React.FC = () => {
    const { event, loading, error, isAuthenticated, join, leave } = useEventDetail();
    const navigate = useNavigate();

    if (loading || !event) {
        return (
            <Box sx={{ p: 4 }}>
                <Skeleton variant="text" width="60%" height={50} />
                <Skeleton variant="rounded" height={200} sx={{ mt: 2 }} />
            </Box>
        );
    }

    if (error) {
        return (
            <Box sx={{ p: 4 }}>
                <Alert severity="error">{error}</Alert>
            </Box>
        );
    }

    const isFull = event.participantCount >= event.capacity;
    const spotsLeft = event.capacity - event.participantCount;
    const fillPercent = (event.participantCount / event.capacity) * 100;

    return (
        <Box sx={{ p: 4, maxWidth: 700, mx: "auto" }}>
            <Button variant="text" onClick={() => navigate("/")} sx={{ mb: 2 }}>
                Retour
            </Button>

            <Paper elevation={3} sx={{ p: 4 }}>
                <Stack spacing={3}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="h4" fontWeight={700}>
                            {event.name}
                        </Typography>
                        <Chip
                            label={event.status}
                            color={
                                event.status === "published"
                                    ? "success"
                                    : event.status === "scheduled"
                                    ? "info"
                                    : "error"
                            }
                            variant="outlined"
                        />
                    </Stack>

                    <Typography variant="body1" color="text.secondary">
                        {event.description}
                    </Typography>

                    <Stack spacing={1}>
                        <Typography variant="body2">
                            Organisateur : {event.organizer.firstname} {event.organizer.lastname}
                        </Typography>
                        <Typography variant="body2">
                            Date : {new Date(event.startDate).toLocaleDateString("fr-FR", {
                                weekday: "long", year: "numeric", month: "long", day: "numeric"
                            })}
                        </Typography>
                        <Typography variant="body2">
                            Horaires : {new Date(event.startDate).toLocaleTimeString("fr-FR", {
                                hour: "2-digit", minute: "2-digit"
                            })} - {new Date(event.endDate).toLocaleTimeString("fr-FR", {
                                hour: "2-digit", minute: "2-digit"
                            })}
                        </Typography>
                        <Typography variant="body2">
                            Prix : {event.price > 0 ? `${event.price} \u20AC` : "Gratuit"}
                        </Typography>
                    </Stack>

                    <Box>
                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                            <Typography variant="body2" fontWeight={600}>
                                Participants : {event.participantCount} / {event.capacity}
                            </Typography>
                            <Typography variant="body2" color={isFull ? "error" : "text.secondary"}>
                                {isFull ? "Complet" : `${spotsLeft} place${spotsLeft > 1 ? "s" : ""} restante${spotsLeft > 1 ? "s" : ""}`}
                            </Typography>
                        </Stack>
                        <LinearProgress
                            variant="determinate"
                            value={fillPercent}
                            color={isFull ? "error" : "primary"}
                            sx={{ height: 8, borderRadius: 4 }}
                        />
                    </Box>

                    {!isAuthenticated ? (
                        <Button
                            variant="contained"
                            size="large"
                            onClick={() => navigate("/login")}
                        >
                            Se connecter pour rejoindre
                        </Button>
                    ) : event.isParticipant ? (
                        <Button
                            variant="outlined"
                            color="error"
                            size="large"
                            onClick={leave}
                        >
                            Quitter l'événement
                        </Button>
                    ) : (
                        <Button
                            variant="contained"
                            size="large"
                            onClick={join}
                            disabled={isFull}
                        >
                            {isFull ? "Complet" : "Rejoindre l'événement"}
                        </Button>
                    )}
                </Stack>
            </Paper>
        </Box>
    );
};
