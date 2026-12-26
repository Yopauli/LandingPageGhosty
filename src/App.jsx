import Homepage from "./pages/homepage.jsx";
import UpdateSubscriptionInfo from "./pages/updateSubscriptionInfo.jsx";
import UpdateSubscription from "./pages/updateSubscription.jsx";
import {Routes, Route} from "react-router";

export default function App() {
    return (
        <Routes>
            <Route path={"/"} element={<Homepage/>}/>
            <Route path={"/updateSubscription"} element={<UpdateSubscription/>}/>
            </Routes>

    )
}


