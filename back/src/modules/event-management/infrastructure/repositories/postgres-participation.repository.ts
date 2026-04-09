import { PrismaClient } from "@prisma/client";
import { IParticipationRepository } from "@event/application/ports/participation-repository.interface";

export class PostgresParticipationRepository implements IParticipationRepository {
    constructor(private readonly prisma: PrismaClient) {}

    async join(userId: string, eventId: string): Promise<void> {
        await this.prisma.participation.create({
            data: { userId, eventId }
        });
    }

    async leave(userId: string, eventId: string): Promise<void> {
        await this.prisma.participation.delete({
            where: {
                userId_eventId: { userId, eventId }
            }
        });
    }

    async isParticipant(userId: string, eventId: string): Promise<boolean> {
        const participation = await this.prisma.participation.findUnique({
            where: {
                userId_eventId: { userId, eventId }
            }
        });
        return participation !== null;
    }

    async countByEvent(eventId: string): Promise<number> {
        return this.prisma.participation.count({
            where: { eventId }
        });
    }

    async findEventsByUser(userId: string): Promise<any[]> {
        const participations = await this.prisma.participation.findMany({
            where: { userId },
            include: {
                event: true
            }
        });
        return participations.map(p => p.event);
    }
}
