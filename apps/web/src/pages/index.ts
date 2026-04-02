import { SignUp } from "@/pages/sign-up";
import { SignIn } from "@/pages/sign-in";
import { Landing } from "@/pages/landing";
import { lazy } from "react";

const Dashboard = lazy(() => import("./dashboard"));
const Create = lazy(() => import("./create"));
const Profile = lazy(() => import("./profile"));
const Deploy = lazy(() => import("./deploy"));

export { SignUp, Landing, SignIn, Dashboard, Deploy, Profile, Create };
