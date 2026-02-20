import Array "mo:core/Array";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Iter "mo:core/Iter";

actor {
  type GameState = {
    problemsSolved : Nat;
    collectedItems : [Text];
    highScore : Nat;
  };

  let defaultGameState : GameState = {
    problemsSolved = 0;
    collectedItems = [];
    highScore = 0;
  };

  let gameStates = Map.empty<Text, GameState>();

  public shared ({ caller }) func submitAnswer(playerId : Text, problemId : Nat, isCorrect : Bool) : async Bool {
    let currentState = switch (gameStates.get(playerId)) {
      case (null) { defaultGameState };
      case (?state) { state };
    };

    if (isCorrect) {
      let updatedState : GameState = {
        problemsSolved = currentState.problemsSolved + 1;
        collectedItems = currentState.collectedItems.concat(["Item" # Nat.toText(problemId)]);
        highScore = if (currentState.problemsSolved + 1 > currentState.highScore) {
          currentState.problemsSolved + 1;
        } else { currentState.highScore };
      };
      gameStates.add(playerId, updatedState);
    };
    isCorrect;
  };

  public query ({ caller }) func getGameState(playerId : Text) : async GameState {
    switch (gameStates.get(playerId)) {
      case (null) { defaultGameState };
      case (?state) { state };
    };
  };

  public query ({ caller }) func getAllHighScores() : async [(Text, Nat)] {
    let allStates = gameStates.toArray();
    allStates.map(
      func(entry) {
        let (playerId, state) = entry;
        (playerId, state.highScore);
      }
    );
  };
};
