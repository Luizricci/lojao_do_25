import style from '../styles/Header.module.css';

export default function Header({ totalProdutos }) {
    return (
        <div className={style.header}>
            <div className={style.headerContainer}>
                <h1>Site de Vendas</h1>
                <h2>Este é um site de vendas do Brás</h2>
                <p>Total de produtos: {totalProdutos}</p>
            </div>
        </div>
    )
}