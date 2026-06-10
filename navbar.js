class EcoNavbar extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <header style="background: rgba(15, 23, 42, 0.8); backdrop-filter: blur(10px); padding: 20px; position: fixed; width: 100%; top: 0; z-index: 1000; border-bottom: 1px solid #1e293b;">
        <nav style="display: flex; justify-content: space-between; align-items: center; max-width: 1200px; margin: 0 auto;">
          <div style="font-size: 24px; font-weight: bold; color: #10b981;">EcoSpy 🛰️</div>
          <div>
            <a href="index.html" style="color: #fff; text-decoration: none; margin-left: 20px; font-weight: 500;">Início</a>
            <a href="dashboard.html" style="color: #fff; text-decoration: none; margin-left: 20px; font-weight: 500;">Monitorização</a>
            <a href="calculadora.html" style="color: #fff; text-decoration: none; margin-left: 20px; font-weight: 500;">Calculadora CO2</a>
          </div>
        </nav>
      </header>
    `;
  }
}
customElements.define('eco-navbar', EcoNavbar);