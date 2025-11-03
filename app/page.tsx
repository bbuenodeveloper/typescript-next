"use client";

import { useRef, useState } from 'react';
import { v4 } from "uuid"



export default function Home() {
  const inputRef = useRef<HTMLInputElement>(null)
  const [produtos, setProdutos] = useState<Produto[]>([])


  type Produto = {
    id: string,
    nome: string
  }

  function cliqueiNoBotao(event: any) {
    event.preventDefault();
    if (!inputRef.current || inputRef.current.value === " ") return
    setProdutos([
      {
        id: v4(),
        nome: inputRef.current.value
      }, ...produtos])

    inputRef.current.value = ""

  }

   function deletar(id:any) {
    setProdutos(produtos.
      filter(produto => produto.id !== id))
  }


  return (
    <div>
      <h1 className="text-center font-bold m-5">Todo list typescript e next</h1>

      <form className="text-center">
        <li className="list-non mb-3">Itens da lista</li>
        <input className="bg-gray-300 border rounded-md" ref={inputRef} />
        <button className="ml-1 bg-green-400 rounded-md w-25 cursor-pointer border" onClick={cliqueiNoBotao}>Adicionar</button>
      </form>
      <div className='flex justify-center mt-10'>
      <div className='bg-gray-300 w-100 rounded-md'>
        {produtos.map((produto: any) => (
          <div key={produto.id} className="flex justify-center border-b border-b-gray-400">
            <p className="pr-2">{produto.nome}</p>
            <button className='cursor-pointer' onClick={() => deletar(produto.id)}>🗑️</button>
          </div>
        ))}
      </div>
      </div>
    </div>


  );
}
