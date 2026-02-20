import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface GameState {
    highScore: bigint;
    collectedItems: Array<string>;
    problemsSolved: bigint;
}
export interface backendInterface {
    getAllHighScores(): Promise<Array<[string, bigint]>>;
    getGameState(playerId: string): Promise<GameState>;
    submitAnswer(playerId: string, problemId: bigint, isCorrect: boolean): Promise<boolean>;
}
