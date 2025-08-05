"use client";

import Card_itens from "../../components/Card_itens";
import style from "./home.module.css";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
    const [products, setProducts] = useState([]);
  return (
    <div>
      <div className={style.logo}>
        <Image src="/image.png" alt="Logo do Site de Vendas" width={200} height={200} priority />
      </div>
      <div className={style.Card_itens}>
        <Card_itens />
        <Card_itens />
        <Card_itens />
        <Card_itens />
        <Card_itens />
        <Card_itens />
        <Card_itens />
        <Card_itens />
      </div>
    </div>
  )
}