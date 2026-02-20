import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { GameState } from '../backend';

export function useGetGameState(playerId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<GameState>({
    queryKey: ['gameState', playerId],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.getGameState(playerId);
    },
    enabled: !!actor && !isFetching && !!playerId,
  });
}

export function useGetAllHighScores() {
  const { actor, isFetching } = useActor();

  return useQuery<Array<[string, bigint]>>({
    queryKey: ['highScores'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllHighScores();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitAnswer() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      playerId,
      problemId,
      isCorrect,
    }: {
      playerId: string;
      problemId: bigint;
      isCorrect: boolean;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.submitAnswer(playerId, problemId, isCorrect);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['gameState'] });
      queryClient.invalidateQueries({ queryKey: ['highScores'] });
    },
  });
}
