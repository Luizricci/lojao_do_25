"use client";

import Card_itens from "../../components/Card_itens";
import produtos from "../../data/card_data";
import style from "./home.module.css";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  return (
    <div>
      <div className={style.logo}>
        <Image src="/image.png" alt="Logo do Site de Vendas" width={200} height={200} priority />
      </div>
      <div className={style.Card_itens}>
        {produtos.map((produto) => (
          <Card_itens
            key={produto.id}
            imagem={produto.imagem } 
            modelo={produto.modelo}
            preco={produto.preco}
            descricao={produto.descricao}
            avaliacao_star={produto.avaliacao_star}
            avaliacao_numero={produto.avaliacao_numero}
          />
        ))}
      </div>
    </div>
  )
}