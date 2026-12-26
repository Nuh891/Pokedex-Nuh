import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Layout from "./Layout.jsx";
import App from "./App.jsx";
import About from "./About.jsx";
import Roster from "./Roster.jsx";
import PokemonPage from "./PokemonPage.jsx";
import TeamPage from "./TeamPage.jsx";
import ComparePage from "./ComparePage.jsx";
import QuizPage from "./QuizPage.jsx";
import Credits from "./Credits.jsx";
import NotFound from "./NotFound.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <App /> },
      { path: "team", element: <TeamPage /> },
      { path: "compare", element: <ComparePage /> },
      { path: "quiz", element: <QuizPage /> },
      { path: "pokemon", element: <Roster /> },
      { path: "pokemon/:id", element: <PokemonPage /> },
      { path: "about", element: <About /> },
      { path: "credits", element: <Credits /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}