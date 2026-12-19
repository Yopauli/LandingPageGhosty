import {useState} from "react";

export default function Homepage() {
    const [selected, setSelected] = useState(true);
    return (
        <div className="app">
            <div className={"logo"}> <img src={"public/images/icon.svg"} alt={"ghosty logo"}/></div>
            <Header/>
            {selected ?
                <AvailableExtensions onSelected={() => setSelected((selected) => !selected)}/> :
                <Install onSelected={() => setSelected(true)} selected={selected}/>}
            <Footer/>
        </div>
    )

}


function ReturnButton({onSelected}){
    return (
        <button onClick={onSelected}> Zurück </button>
    )
}

function Header() {
    return (
        <header className="header">
            <h1> Ghosty </h1>
            <h2> Dein persönlicher Login Assistant </h2>
        </header>
    )
}

function AvailableExtensions({onSelected}) {
    return (
        <main className="container">
            <h3 className={"gradient-text"}> verfügbare Login Erweiterungen </h3>
            <button id={"ilias-btn"} onClick={onSelected}> ILIAS Uni Marburg </button>
            <img src={"public/images/gemini-svg-2.svg"} alt={"castle"}/>
            <div className={"info-text"}>
                <p style={{color: "gold"}}> Wir haben keinen Zugriff auf deine Accountdaten! </p>
                <p className={"gradient-text"}> Datenschutz liegt uns am Herzen, deshalb verlassen deine Login Daten verlassen niemals dein Gerät </p>
                <p className={"gradient-text"}> Du hast dein Masterpasswort vergessen? - kein Problem, deinstalliere einfach Ghosty und folge der Installationsanleitung </p>
            </div>
        </main>
    )
}

function Footer() {
    return (
        <footer className="footer">
            <p>Du möchtest andere Anmeldungen automatisieren?
                Dann melde dich bei uns ghosty.login@gmail.com </p>
            <div className={"contact-data"}>
                © 2026 Ghosty ·
                <a href={"public/legal/datenschutz.html"} color={"#60A5FA"}> Datenschutzerklärung </a>
                <a href={"public/legal/impressum.html"} color={"#60A5FA"} > Impressum </a>
            </div>
        </footer>
    )
}

function Install({onSelected, selected}) {
    const [mobileActive, setMobileActive] = useState(false);

    return (
        <main className="container">
            <h3 className={"gradient-text"}> Installationsanleitung für ILIAS Uni Marburg </h3>
            <CompatibleOS onMobileActive={() => setMobileActive((state)=> !state)} mobileActive={mobileActive} selected={selected}/>
            <ReturnButton onSelected={onSelected}/>
            {mobileActive? <InstallMobile /> : <InstallDesktop /> }
        </main>
    )
}
function InstallDesktop(){

    function showMessage() {
        alert(
            "Hinweis: Für iPhone/iPad gibt es bereits eine Beta-Version. " +
            "Eine offizielle Integration ist für uns allerdings mit hohen Kosten verbunden.\n\n" +
            "Bei genügend Interesse würden wir eine entsprechende Version zur Verfügung stellen."
        );
    }
    return (
        <div>
            <ol>
                <li> Lade die Erweiterung für Google Chrome herunter:
                    <a href={"#"} alt="Chrome Extension download"> ⬇️ Download </a>
                </li>
                <li> Lege dein persönliches Masterpasswort fest 🔐</li>
                <li> Besuche <a target="_blank"
                                href={"https://ilias.uni-marburg.de/login.php"}
                                alt={"Link uni marburg ilias"}> https://ilias.uni-marburg.de/login.php </a>🌐</li>
                <li> <p>Öffne die Uni Marburg App und folge der Installationsanleitung </p>
                    <img src={"public/images/IMG_1504.jpg"} alt={"Mein Studium "}/>
                    <img src={"public/images/IMG_1505.jpg"} alt={"Zwei Faktor Authentisierung"}/>
                    <img src={"public/images/IMG_1506.jpg"} alt={"bearbeiten"}/>
                    <img src={"public/images/IMG_1507.jpg"} alt={"auf das Token Feld klicken"}/>
                    <img src={"public/images/IMG_1508.jpeg"} alt={"Base 32 Schlüssel kopieren"}/>
                </li>
                <li> Trage den Schlüssel zusammen mit deinen Zugangsdaten in das Ghosty Formular auf ILIAS ein</li>
                <li> klicke auf Verschlüsselt speichern 🔑</li>
                <li> Du bist jetzt startklar 👻 </li>
            </ol>
        </div>
    )
}

function InstallMobile(){
    return (
        <div>
            <p> Hinweis: Für Iphone/Ipad gibt es bereits eine Beta Version. </p>
            <p> Eine offizielle Integration ist für uns aber mit hohen Kosten verbunden</p>
            <p> Bei genügend Bedarf, würden wir eine Version zur Verfügung stellen </p>
        </div>
    )
}



function CompatibleOS({onMobileActive, mobileActive, selected}) {
    function showMessage() {
        alert(
            "Hinweis: Für iPhone/iPad gibt es bereits eine Beta-Version. " +
            "Eine offizielle Integration ist für uns allerdings mit hohen Kosten verbunden.\n\n" +
            "Bei genügend Interesse würden wir eine entsprechende Version zur Verfügung stellen."
        );
    }
    function onSwitch(){
        if(mobileActive === selected) return;
        onMobileActive();

    }
    return (
        <div>
            <button onClick={onSwitch} className={`${mobileActive === false ? "active" : ""}`}> Windows/Mac </button>
            <button onClick={showMessage} className={`${mobileActive ===  true ? "active" : ""}`}> Mobile </button>
        </div>
    )
}
