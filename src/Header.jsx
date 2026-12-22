import logo from './assets/investment-calculator-logo.png';

// Displays the main application title and logo at the top of the page
export default function Header() {
    return (
        <header id="header">
            <img src={logo} alt="Investment Calculator" />
            <h1>Investment Calculator</h1>
        </header>
    );
}