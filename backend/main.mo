import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import MixinStorage "blob-storage/Mixin";

actor {
  include MixinStorage();

  type Question = {
    id : Nat;
    questionText : Text;
    answer : Text;
    points : Nat;
  };

  type PlayerState = {
    totalPoints : Nat;
    currentLevel : Nat;
    answeredQuestions : [Nat];
  };

  let questions = List.empty<Question>();
  let playerStates = Map.empty<Text, PlayerState>();

  // Initialize questions
  public shared ({ caller }) func initializeQuestions() : async () {
    let initialQuestions = [
      {
        id = 0;
        questionText = "What is 5 + 3?";
        answer = "8";
        points = 10;
      },
      {
        id = 1;
        questionText = "What is 10 - 4?";
        answer = "6";
        points = 10;
      },
      {
        id = 2;
        questionText = "What is 7 * 2?";
        answer = "14";
        points = 15;
      },
      {
        id = 3;
        questionText = "What is 20 / 4?";
        answer = "5";
        points = 15;
      },
      {
        id = 4;
        questionText = "What is the capital of France?";
        answer = "Paris";
        points = 20;
      },
      {
        id = 5;
        questionText = "What comes next in the sequence: 2, 4, 6, ?";
        answer = "8";
        points = 15;
      },
      {
        id = 6;
        questionText = "What is 12 + 15?";
        answer = "27";
        points = 20;
      },
      {
        id = 7;
        questionText = "What is 18 - 9?";
        answer = "9";
        points = 10;
      },
      {
        id = 8;
        questionText = "What is 3 * 6?";
        answer = "18";
        points = 15;
      },
      {
        id = 9;
        questionText = "What is 49 / 7?";
        answer = "7";
        points = 15;
      },
      {
        id = 10;
        questionText = "What is the opposite of hot?";
        answer = "Cold";
        points = 10;
      },
      {
        id = 11;
        questionText = "What is 8 + 12?";
        answer = "20";
        points = 15;
      },
      {
        id = 12;
        questionText = "What is 17 - 5?";
        answer = "12";
        points = 20;
      },
      {
        id = 13;
        questionText = "What is 9 * 3?";
        answer = "27";
        points = 15;
      },
      {
        id = 14;
        questionText = "What is 81 / 9?";
        answer = "9";
        points = 15;
      },
      {
        id = 15;
        questionText = "What color do you get when you mix red and blue?";
        answer = "Purple";
        points = 20;
      },
      {
        id = 16;
        questionText = "What is 25 + 7?";
        answer = "32";
        points = 20;
      },
      {
        id = 17;
        questionText = "What is 30 - 15?";
        answer = "15";
        points = 15;
      },
      {
        id = 18;
        questionText = "What is 7 * 5?";
        answer = "35";
        points = 20;
      },
      {
        id = 19;
        questionText = "What is 100 / 25?";
        answer = "4";
        points = 20;
      },
      {
        id = 20;
        questionText = "What is the largest planet in our solar system?";
        answer = "Jupiter";
        points = 25;
      },
      {
        id = 21;
        questionText = "What is 40 + 9?";
        answer = "49";
        points = 20;
      },
      {
        id = 22;
        questionText = "What is 60 - 22?";
        answer = "38";
        points = 25;
      },
      {
        id = 23;
        questionText = "What is 4 * 12?";
        answer = "48";
        points = 20;
      },
      {
        id = 24;
        questionText = "What is 144 / 12?";
        answer = "12";
        points = 25;
      },
      {
        id = 25;
        questionText = "What is 15 + 24?";
        answer = "39";
        points = 20;
      },
      {
        id = 26;
        questionText = "What is 50 - 31?";
        answer = "19";
        points = 25;
      },
      {
        id = 27;
        questionText = "What is 11 * 3?";
        answer = "33";
        points = 20;
      },
      {
        id = 28;
        questionText = "What is 64 / 8?";
        answer = "8";
        points = 20;
      },
      {
        id = 29;
        questionText = "What is the square root of 49?";
        answer = "7";
        points = 25;
      },
    ];

    for ((i, q) in initialQuestions.enumerate()) {
      questions.add(q);
    };
  };

  public shared ({ caller }) func createPlayer(profileId : Text) : async () {
    let initialState : PlayerState = {
      totalPoints = 0;
      currentLevel = 1;
      answeredQuestions = [];
    };
    playerStates.add(profileId, initialState);
  };

  public query ({ caller }) func getPlayerState(profileId : Text) : async PlayerState {
    switch (playerStates.get(profileId)) {
      case (null) { Runtime.trap("Player not found") };
      case (?state) { state };
    };
  };

  public query ({ caller }) func getQuestion(level : Nat) : async Question {
    if (level >= questions.size()) {
      Runtime.trap("No question for this level");
    };
    let questionsArray = questions.toArray();
    questionsArray[level];
  };

  public shared ({ caller }) func submitAnswer(profileId : Text, questionId : Nat, answer : Text) : async {
    correct : Bool;
    pointsEarned : Nat;
  } {
    let questionsArray = questions.toArray();
    let question = questionsArray[questionId];
    let isCorrect = question.answer == answer;

    switch (playerStates.get(profileId)) {
      case (null) {
        {
          correct = false;
          pointsEarned = 0;
        };
      };
      case (?state) {
        var points = state.totalPoints;
        if (isCorrect) {
          points += question.points;
        };

        let filteredQuestions = state.answeredQuestions.filter(func(id) { id != questionId });
        let newAnsweredQuestions = filteredQuestions;

        let newState : PlayerState = {
          totalPoints = points;
          currentLevel = state.currentLevel;
          answeredQuestions = newAnsweredQuestions.concat([questionId]);
        };
        playerStates.add(profileId, newState);

        {
          correct = isCorrect;
          pointsEarned = if (isCorrect) { question.points } else { 0 };
        };
      };
    };
  };

  public shared ({ caller }) func advanceLevel(profileId : Text) : async Nat {
    switch (playerStates.get(profileId)) {
      case (null) { Runtime.trap("Player not found") };
      case (?state) {
        let newLevel = state.currentLevel + 1;
        let newState : PlayerState = {
          totalPoints = state.totalPoints;
          currentLevel = newLevel;
          answeredQuestions = [];
        };
        playerStates.add(profileId, newState);
        newLevel;
      };
    };
  };
};
