"use client";

import { useState } from "react";
import Header from "../components/header";
import "./calculadora.css";

export default function Calculadora() {
    const [n1, setN1] = useState(0);
    const [n2, setN2] = useState(0);
    const [result, setResult] = useState(0);

    function Somar() {
        setResult(n1 + n2);
    }

    function Subtrair() {
        setResult(n1 - n2);
    }

    function Multiplicar() {
        setResult(n1 * n2);
    }

    function Dividir() {
        if (n2 === 0) {
            setResult("Não é possível dividir por zero");
        } else {
            setResult(n1 / n2);
        }
    }

    return (
        <>
            <Header />

            <main className="calculadora-page">
                <div className="calculadora-card">

                    <div className="calculadora-header">
                        <span className="calculadora-icon">＋</span>
                        <h1>Calculadora</h1>
                        <p>Realize operações matemáticas de forma rápida e simples.</p>
                    </div>

                    <div className="inputs-container">

                        <div className="input-group">
                            <label htmlFor="n1">Número 1</label>
                            <input
                                id="n1"
                                type="number"
                                placeholder="Digite o primeiro número"
                                onChange={(e) => setN1(Number(e.target.value))}
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="n2">Número 2</label>
                            <input
                                id="n2"
                                type="number"
                                placeholder="Digite o segundo número"
                                onChange={(e) => setN2(Number(e.target.value))}
                            />
                        </div>

                    </div>

                    <div className="resultado">
                        <span>Resultado</span>
                        <strong>{result}</strong>
                    </div>

                    <div className="operacoes">
                        <button className="btn-somar" onClick={Somar}>
                            <span>＋</span>
                            Somar
                        </button>

                        <button className="btn-subtrair" onClick={Subtrair}>
                            <span>−</span>
                            Subtrair
                        </button>

                        <button className="btn-multiplicar" onClick={Multiplicar}>
                            <span>×</span>
                            Multiplicar
                        </button>

                        <button className="btn-dividir" onClick={Dividir}>
                            <span>÷</span>
                            Dividir
                        </button>
                    </div>

                </div>
            </main>
        </>
    );
}