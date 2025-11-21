document.addEventListener("DOMContentLoaded", () => {

    let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];

    function guardar() {
        localStorage.setItem("movimientos", JSON.stringify(movimientos));
    }

    function saldo() {
        let t = 0;
        for (let m of movimientos) t += m.tipo === "ahorro" ? m.cantidad : -m.cantidad;
        return t;
    }

    function totalAhorrado() {
        let s = 0;
        for (let m of movimientos) if (m.tipo === "ahorro") s += m.cantidad;
        return s;
    }

    function actualizar() {
        document.getElementById("saldo").textContent = "Saldo: $" + saldo();
        document.getElementById("totalIngresado").textContent = "Total ingresado: $" + totalAhorrado();
        mostrarHistorial();
    }

    function agregarAhorro(cantidad) {
        cantidad = Number(cantidad);
        if (cantidad <= 0 || isNaN(cantidad)) return alert("Cantidad inválida");
        movimientos.push({ tipo: "ahorro", cantidad });
        guardar();
        actualizar();
    }

    function retirar() {
        let v = Number(document.getElementById("montoRetiro").value);
        if (v <= 0 || isNaN(v)) return alert("Cantidad inválida");
        if (v > saldo()) return alert("No tienes esa cantidad");
        movimientos.push({ tipo: "retiro", cantidad: v });
        document.getElementById("montoRetiro").value = "";
        guardar();
        actualizar();
    }

    function mostrarHistorial() {
        let d = document.getElementById("historial");
        if (movimientos.length === 0) {
            d.textContent = "— sin movimientos —";
            return;
        }
        d.innerHTML = "";
        movimientos.forEach(m => {
            let f = document.createElement("div");
            f.classList.add("mov");
            f.innerHTML = `<span class="${m.tipo === "ahorro" ? "ahorro" : "retiroItem"}">${m.tipo === "ahorro" ? "Ahorro" : "Retiro"}</span> <span>$${m.cantidad}</span>`;
            d.appendChild(f);
        });
    }

    document.querySelectorAll("[data-amount]").forEach(b => {
        b.addEventListener("click", () => agregarAhorro(b.dataset.amount));
    });

    document.getElementById("btnRetirar").addEventListener("click", retirar);

    actualizar();
});
