import { Container, Grid, Skeleton, Stack, Typography } from "@mui/material";
import EventCard from "./components/EventCard";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, type AppState } from "@eventhub/store/store";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import type { Dependencies } from "@eventhub/store/dependencies";
import { extractErrorMessage } from "@eventhub/shared/error.utils";
import { listEventsActions } from "../store/list-events.slice";

// Inline action to fetch my events (uses /api/v1/event/my)
const fetchMyEventsAction = async (
    dispatch: any,
    _: any,
    dependencies: Dependencies
) => {
    try {
        dispatch(listEventsActions.handleLoading());
        const events = await dependencies.myEventsApi.list();
        dispatch(listEventsActions.loaded(events));
    } catch (error) {
        dispatch(listEventsActions.failed(extractErrorMessage(error)));
    }
};

export default function MyEventsPage() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const events = useSelector((state: AppState) => state.listEvents.events.data);
    const loading = useSelector((state: AppState) => state.listEvents.events.status === "loading");

    useEffect(() => {
        dispatch(fetchMyEventsAction);
    }, [dispatch]);

    return (
        <Container sx={{ py: 3 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h5">Mes inscriptions</Typography>
            </Stack>

            {!loading && events.length === 0 && (
                <Typography color="text.secondary" textAlign="center" sx={{ mt: 4 }}>
                    Vous n'êtes inscrit à aucun événement.
                </Typography>
            )}

            <Grid container spacing={2}>
                {loading
                    ? Array.from({ length: 4 }).map((_, i) => (
                        <Grid item xs={12} sm={6} md={3} key={i}>
                            <Skeleton variant="rounded" height={220} />
                        </Grid>
                    ))
                    : events.map((event) => (
                        <Grid item xs={12} sm={6} md={3} key={event.id}>
                            <EventCard
                                event={event}
                                onClick={(id) => navigate(`/event/${id}`)}
                            />
                        </Grid>
                    ))}
            </Grid>
        </Container>
    );
}
