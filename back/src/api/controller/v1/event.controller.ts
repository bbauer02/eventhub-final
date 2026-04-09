import { CreateEventDto } from "@api/dto/event.dto";
import { logger } from "@api/utils/logger";
import { RequestValidator } from "@api/utils/validate-request";
import { NextFunction, Request, Response } from "express";
import { DIContainer } from "types/di-container";

export const createEvent = (container: DIContainer) => {
    return async (
        req: Request,
        res: Response,
        next: NextFunction
    ) : Promise<any> => {
        try {
            logger.info(`Create event request received: ${JSON.stringify(req.body)}`);
            const {errors, input} = await RequestValidator(CreateEventDto, req.body);

            if (errors) {
                return res.jsonError(errors, 400);
            }

            const organizer = await container.resolve('userRepository').findByEmail(req.user!.email);

            if (!organizer) {
                return res.jsonError('Unauthorized', 403);
            }

            const eventId = await container.resolve('createEventUseCase').execute({
                ...input,
                organizer
            });

            return res.jsonSuccess(eventId, 201);
        } catch (error: any) {
            logger.error(error?.message || error)
            next(error);
        }
    };
}

export const getEventDetail = (container: DIContainer) => {
    return async (
        req: Request,
        res: Response,
        next: NextFunction
    ) : Promise<any> => {
        try {
            const event = await container.resolve('eventRepository').findById(req.params.id);
            if (!event) {
                return res.jsonError('Event not found', 404);
            }

            const participantCount = await container.resolve('participationRepository').countByEvent(req.params.id);

            let isParticipant = false;
            if (req.user) {
                isParticipant = await container.resolve('participationRepository').isParticipant(req.user.userId, req.params.id);
            }

            return res.jsonSuccess({
                id: event.props.id,
                name: event.props.name,
                description: event.props.description,
                startDate: event.props.dates.start,
                endDate: event.props.dates.end,
                capacity: event.props.capacity,
                price: event.props.price,
                status: event.props.status,
                venueId: event.props.venueId,
                organizer: {
                    firstname: event.props.organizer.props.firstname,
                    lastname: event.props.organizer.props.lastname,
                },
                participantCount,
                isParticipant,
            }, 200);
        } catch (error: any) {
            logger.error(error?.message || error)
            next(error);
        }
    };
}

export const joinEvent = (container: DIContainer) => {
    return async (
        req: Request,
        res: Response,
        next: NextFunction
    ) : Promise<any> => {
        try {
            const eventId = req.params.id;
            const userId = req.user!.userId;

            const event = await container.resolve('eventRepository').findById(eventId);
            if (!event) {
                return res.jsonError('Event not found', 404);
            }

            const alreadyJoined = await container.resolve('participationRepository').isParticipant(userId, eventId);
            if (alreadyJoined) {
                return res.jsonError('Already registered for this event', 400);
            }

            const count = await container.resolve('participationRepository').countByEvent(eventId);
            if (count >= event.props.capacity) {
                return res.jsonError('Event is full', 400);
            }

            await container.resolve('participationRepository').join(userId, eventId);
            return res.jsonSuccess({ message: 'Joined' }, 201);
        } catch (error: any) {
            logger.error(error?.message || error)
            next(error);
        }
    };
}

export const leaveEvent = (container: DIContainer) => {
    return async (
        req: Request,
        res: Response,
        next: NextFunction
    ) : Promise<any> => {
        try {
            const eventId = req.params.id;
            const userId = req.user!.userId;

            await container.resolve('participationRepository').leave(userId, eventId);
            return res.jsonSuccess({ message: 'Left' }, 200);
        } catch (error: any) {
            logger.error(error?.message || error)
            next(error);
        }
    };
}

export const myEvents = (container: DIContainer) => {
    return async (
        req: Request,
        res: Response,
        next: NextFunction
    ) : Promise<any> => {
        try {
            const userId = req.user!.userId;
            const events = await container.resolve('participationRepository').findEventsByUser(userId);
            return res.jsonSuccess(events.map((event: any) => ({
                id: event.id,
                name: event.name,
                description: event.description,
                startDate: event.startDate,
                endDate: event.endDate,
                capacity: event.capacity,
                price: event.price,
                venueId: event.venueId,
                status: event.status,
            })), 200);
        } catch (error: any) {
            logger.error(error?.message || error)
            next(error);
        }
    };
}

export const diplayAllEvents = (container: DIContainer) => {
    return async (
        req: Request,
        res: Response,
        next: NextFunction
    ) : Promise<any> => {
        try {
            const events = await container.resolve('eventRepository').findAll();
            return res.jsonSuccess(events.map(event => ({
                id: event.props.id,
                name: event.props.name,
                description: event.props.description,
                startDate: event.props.dates.start,
                endDate: event.props.dates.end,
                capacity: event.props.capacity,
                price: event.props.price,
                venueId: event.props.venueId,
                status: event.props.status,
            })), 200);
        } catch (error) {
            logger.error(error)
            next(error);
        }
    };
}