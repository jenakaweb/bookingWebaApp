import { AppDataSource } from "../config/database.config";
import { CreateEventDto } from "../database/dto/event.dto";
import { Event, EventLocationEnumType } from "../database/entities/event.entity";
import { User } from "../database/entities/user.entity";
import { BadRequestException, NotFoundException } from "../utils/app-error";
import { slugify } from "../utils/helper";

export const createEventService = async(userId:string, createEventDto: CreateEventDto) => {
    const eventRepository = AppDataSource.getRepository(Event);

        if (!Object.values(EventLocationEnumType)?.includes(createEventDto.locationType)) {
        throw new BadRequestException("invalid locationType");
    }

    const slug = slugify(createEventDto.title);
    
    const event = eventRepository.create({
        ...createEventDto,
        slug,
        user: {id: userId}, 
    });

    await eventRepository.save(event);
    return event;
};


export const getUserEventService = async(userId: string) => {
    const userRepository = AppDataSource.getRepository(User);

    const user = await userRepository
        .createQueryBuilder("user")
        .leftJoinAndSelect("user.events", "event")
        .loadRelationCountAndMap("event._count.meetings", "event.meetings")
        .where("user.id - :userId", {userId})
        .orderBy("event.createdAt", "DESC")
        .getOne();

        if(!user){
            throw new NotFoundException("User Not Found");
        }

        return{
            events: user.events,
            username: user.username,
        };
};  