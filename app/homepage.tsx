import { redirect } from "next/navigation";
import ChessboardClient from "./chessboard/chessBoard";
import { logout } from "@/lib/authentication";

export const dynamic = "force-dynamic";

const game = {
  "chessyPersonality": "Sakkmester Chessy",
  "hintsLeft": 10,
  "fenArray": [],
  "helpLevel": "Csak egy kis segítség",
  "stockfishAnalysis": [],
  "difficultyLevel": "Ugyanolyan szintű, mint én",
  "userColor": "Fehér",
  "timeCreated": 1723539090199,
  "positions": []
};

const settings = {
  "moveSound": "capture.mp3",
  "predefinedQuestions": [
    "Mit kellene tennem ebben az állásban?",
    "Mik a hosszú távú terveim ebben az állásban?",
    "Mit fenyeget az ellenfelem ebben az állásban?"
  ],
  "boardColor": {
    "lightSquares": "#eeeed2",
    "id": 1,
    "name": "Klasszikus zöld",
    "darkSquares": "#769656"
  },
  "captureSound": "capture.mp3",
  "assistantVoice": {
    "id": "alloy",
    "name": "Morgan"
  },
  "capturedPiecesVisibility": "visible",
  "chessyVoiceSound": "on",
  "checkSound": "game-end.mp3",
  "notation": "icon"
};

const user = {
  "rating": 1000,
  "id": "Sj8pTlyvbkTK2bVesld4uZJCd2p2123",
  "chessName": "Vendég",
  "email": "guest@email.com",
};

async function lout(data: FormData) {
  "use server"
   await logout()
   redirect('/');
}

export default function HomePage() {
  return (
    <>
      <ChessboardClient
        gameId={"thread_8j1kdQFB26mucFW6es3Vli2j123"}
        game={game}
        settings={settings}
        user={user}
        subscription={{}}
        lout={lout}
      ></ChessboardClient>
    </>
  );
}
