import { join } from "path";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { User } from "./user.entity";


export enum integrationProvideEnum {
    GOOGLE = 'GOOGLE',
    ZOOM = 'ZOOM',
}

export enum IntegrationAppTypeEnum {
   GOOGLE_MEET_AND_CALENDAR = 'GOOGLE_MEET_AND_CALENDAR',
    ZOOM_MEETING = 'ZOOM_MEETING',
    OUTLOOK_CALENDAR = 'OUTLOOK_CALENDAR',
}

export enum IntegrationCategoryEnum {
   CALENDER_AND_VIDEO_CONFERENCING = 'CALENDER_AND_VIDEO_CONFERENCING',
    CALENDER = 'CALENDER',
    VIDEO_CONFERENCING = 'VIDEO_CONFERENCING',
}

interface GoogleAndCalenderMetadata {
    scope: string;
    token_type: string;
}

interface ZoomMetadata {
    scope: string;
    token_type: string;
}

type IntegrationMetadata = GoogleAndCalenderMetadata | ZoomMetadata;

@Entity({ name: "integration" })
export class Integration{
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({type: "enum", enum: integrationProvideEnum})
    provider: integrationProvideEnum;

    @Column({type: "enum", enum: IntegrationCategoryEnum})
    category: IntegrationCategoryEnum;

    @Column({type: "enum", enum: IntegrationAppTypeEnum})
    app_type: IntegrationAppTypeEnum;

    @Column()
    access_token: string;

    @Column({nullable: true})
    refresh_token: string;

    @Column({ type:"bigint", nullable: true})
    expires_date: number | null;

    @Column({type : "json"})
    metadata: IntegrationMetadata;

    @Column({default: true})
    isConnected: boolean;

    @Column({nullable: false})
    userId: string;

    @ManyToOne(() => User, (user) => user.integrations)
    @JoinColumn({ name: "userId" })
    user: User;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}