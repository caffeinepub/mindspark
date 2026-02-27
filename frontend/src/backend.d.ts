import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface PlayerState {
    answeredQuestions: Array<bigint>;
    currentLevel: bigint;
    totalPoints: bigint;
}
export interface Question {
    id: bigint;
    answer: string;
    questionText: string;
    points: bigint;
}
export interface backendInterface {
    advanceLevel(profileId: string): Promise<bigint>;
    createPlayer(profileId: string): Promise<void>;
    getPlayerState(profileId: string): Promise<PlayerState>;
    getQuestion(level: bigint): Promise<Question>;
    initializeQuestions(): Promise<void>;
    submitAnswer(profileId: string, questionId: bigint, answer: string): Promise<{
        correct: boolean;
        pointsEarned: bigint;
    }>;
}
