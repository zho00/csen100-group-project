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
    route("data", "./routes/data.tsx"),
  ] satisfies RouteConfig;
