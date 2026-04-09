import { createEvent, diplayAllEvents, getEventDetail, joinEvent, leaveEvent, myEvents } from "@api/controller/v1/event.controller";
import { authMiddleware } from "@api/middlewares/auth.middleware";
import { optionalAuthMiddleware } from "@api/middlewares/optional-auth.middleware";
import { authorizeRolesMiddleware } from "@api/middlewares/authorize-roles.middleware";
import { Role } from "@user/domain/role.enum";
import { Router } from "express";
import { DIContainer } from "types/di-container";

const eventRoutes = (container: DIContainer): Router => {
    const router = Router();

    // Public
    router.get("/", diplayAllEvents(container));

    // Authenticated (any role) — must be before /:id
    router.get("/my", authMiddleware(container), myEvents(container));

    // Public (with optional auth for isParticipant)
    router.get("/:id", optionalAuthMiddleware(container), getEventDetail(container));
    router.post("/:id/join", authMiddleware(container), joinEvent(container));
    router.delete("/:id/leave", authMiddleware(container), leaveEvent(container));

    // Organizer/admin only
    router.post("/", authMiddleware(container), authorizeRolesMiddleware(Role.organizer, Role.admin), createEvent(container));

    return router;
};

export default eventRoutes;
