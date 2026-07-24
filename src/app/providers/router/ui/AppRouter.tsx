import {Route, Routes} from "react-router"
import { routeConfig } from "../routerConfig"
import { Suspense } from "react"

export default function AppRouter() {
  return (
    <Routes>
      {routeConfig.map(({path, element})=> (
        <Route key={path} 
        path = {path} 
        element = {
            <Suspense key = {path} fallback = {<>Loading...</>} >
            {element}
            </Suspense>
        }
        />
      ))}
    </Routes>
  );
};
