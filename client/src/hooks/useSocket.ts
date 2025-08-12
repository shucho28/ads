import { useEffect, useRef, useState } from 'react';
import io, { Socket } from 'socket.io-client';

export interface SessionState {
  currentPhase: string;
  currentStep: any;
  flowchartNodes: Record<string, boolean>;
  polls: Record<string, any>;
  participants: number;
}

export const useSocket = () => {
  const socketRef = useRef<Socket | null>(null);
  const [sessionState, setSessionState] = useState<SessionState>({
    currentPhase: 'waiting',
    currentStep: null,
    flowchartNodes: {},
    polls: {},
    participants: 0
  });
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const serverUrl = process.env.NODE_ENV === 'production' 
      ? window.location.origin 
      : 'http://localhost:3001';
    
    socketRef.current = io(serverUrl);

    socketRef.current.on('connect', () => {
      setIsConnected(true);
    });

    socketRef.current.on('disconnect', () => {
      setIsConnected(false);
    });

    socketRef.current.on('session-state', (state: SessionState) => {
      setSessionState(state);
    });

    socketRef.current.on('phase-changed', (phase: string) => {
      setSessionState(prev => ({ ...prev, currentPhase: phase }));
    });

    socketRef.current.on('step-changed', (step: any) => {
      setSessionState(prev => ({ ...prev, currentStep: step }));
    });

    socketRef.current.on('participants-update', (count: number) => {
      setSessionState(prev => ({ ...prev, participants: count }));
    });

    socketRef.current.on('poll-started', (poll: any) => {
      setSessionState(prev => ({
        ...prev,
        polls: { ...prev.polls, [poll.id]: poll }
      }));
    });

    socketRef.current.on('poll-response-update', ({ pollId, responses }: any) => {
      setSessionState(prev => ({
        ...prev,
        polls: {
          ...prev.polls,
          [pollId]: { ...prev.polls[pollId], responses }
        }
      }));
    });

    socketRef.current.on('poll-ended', (pollId: string) => {
      setSessionState(prev => ({
        ...prev,
        polls: {
          ...prev.polls,
          [pollId]: { ...prev.polls[pollId], isActive: false }
        }
      }));
    });

    socketRef.current.on('session-reset', () => {
      setSessionState({
        currentPhase: 'waiting',
        currentStep: null,
        flowchartNodes: {},
        polls: {},
        participants: 0
      });
    });

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, []);

  const joinAsPresenter = () => {
    socketRef.current?.emit('join-as-presenter');
  };

  const joinAsAudience = () => {
    socketRef.current?.emit('join-as-audience');
  };

  const startPhase = (phase: string) => {
    socketRef.current?.emit('start-phase', phase);
  };

  const advanceStep = (step: any) => {
    socketRef.current?.emit('advance-step', step);
  };

  const startPoll = (pollData: any) => {
    socketRef.current?.emit('start-poll', pollData);
  };

  const submitPollResponse = (pollId: string, response: any, userId: string) => {
    socketRef.current?.emit('submit-poll-response', { pollId, response, userId });
  };

  const endPoll = (pollId: string) => {
    socketRef.current?.emit('end-poll', pollId);
  };

  const resetSession = () => {
    socketRef.current?.emit('reset-session');
  };

  return {
    sessionState,
    isConnected,
    joinAsPresenter,
    joinAsAudience,
    startPhase,
    advanceStep,
    startPoll,
    submitPollResponse,
    endPoll,
    resetSession
  };
};