import {
    type RouteConfig,
    route,
    index,
    layout,
    prefix,
  } from "@react-router/dev/routes";

  export default [
    index("./routes/home.tsx"),
    route("login", "./routes/login.tsx"),
    route("signup", "./routes/signup.tsx"),
    route("forgot", "./routes/forgot.tsx"),   
    route("foryou", "./routes/ForYouPage.tsx"),
    route("clubs", "./routes/ClubsPage.tsx"),
    route("events", "./routes/EventsPage.tsx"),
    route("profile", "./routes/profile.tsx"),  
    route("help", "./routes/HelpPage.tsx"),       
    route("friend", "./routes/FriendPage.tsx"), 
  ] satisfies RouteConfig;
