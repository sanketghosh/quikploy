import { SignUp } from "@/pages/sign-up";
import { SignIn } from "@/pages/sign-in";
import { Landing } from "@/pages/landing";
import { lazy } from "react";

const Dashboard = lazy(() => import("./dashboard"));
const Deploy = lazy(() => import("./deploy"));
const Profile = lazy(() => import("./profile"));

export { SignUp, Landing, SignIn, Dashboard, Deploy, Profile };
