import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { PlayerState, Question } from '../backend';

const PLAYER_ID = 'mindspark-player-1';

export function usePlayerState() {
  const { actor, isFetching } = useActor();

  return useQuery<PlayerState>({
    queryKey: ['playerState', PLAYER_ID],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not ready');
      try {
        return await actor.getPlayerState(PLAYER_ID);
      } catch {
        // Player doesn't exist yet, create them
        await actor.createPlayer(PLAYER_ID);
        await actor.initializeQuestions();
        return await actor.getPlayerState(PLAYER_ID);
      }
    },
    enabled: !!actor && !isFetching,
    retry: 1,
  });
}

export function useQuestion(level: number) {
  const { actor, isFetching } = useActor();

  return useQuery<Question>({
    queryKey: ['question', level],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not ready');
      return await actor.getQuestion(BigInt(level - 1)); // 0-indexed
    },
    enabled: !!actor && !isFetching && level > 0,
    staleTime: 0,
  });
}

export function useSubmitAnswer() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ questionId, answer }: { questionId: bigint; answer: string }) => {
      if (!actor) throw new Error('Actor not ready');
      return await actor.submitAnswer(PLAYER_ID, questionId, answer);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['playerState'] });
    },
  });
}

export function useAdvanceLevel() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not ready');
      return await actor.advanceLevel(PLAYER_ID);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['playerState'] });
      queryClient.invalidateQueries({ queryKey: ['question'] });
    },
  });
}

export function useInitializePlayer() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not ready');
      await actor.createPlayer(PLAYER_ID);
      await actor.initializeQuestions();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['playerState'] });
    },
  });
}
