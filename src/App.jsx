import "./styles/index.css";
import AppRouter from "./routes/AppRouter.jsx";
import {PortfolioProvider} from "./context/PortfolioContext.jsx";
import {ModalProvider} from "./context/ModalContext.jsx";

function App() {

    return (
        <ModalProvider>
            <PortfolioProvider>
                <AppRouter/>
            </PortfolioProvider>
        </ModalProvider>
    )
}

export default App
