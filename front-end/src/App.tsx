import { type SubmitEvent } from "react"; 
import { useEffect, useState, useRef } from "react";

import { FiTrash } from "react-icons/fi";
import { api } from "./services/Api";

interface CustomerProps {
  id: string;
  name: string;
  email: string;
  status: boolean;
  created_at: string;
}

export default function App() {
  const [customers, setCustomers] = useState<CustomerProps[]>([]);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    async function loadCustomers() {
      try {
        
        const response = await api.get("/customers");
        setCustomers(response.data);
      } catch (error) {
        console.error("Erro ao carregar clientes:", error);
      }
    }

    void loadCustomers();
  }, []);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const name = nameRef.current?.value;
    const email = emailRef.current?.value;

    if (!name || !email) return;

    try {
      
      const response = await api.post("/customer", {
        name: name,
        email: email,
      });

      setCustomers((allCustomers) => [...allCustomers, response.data]);

      if (nameRef.current) nameRef.current.value = "";
      if (emailRef.current) emailRef.current.value = "";

    } catch (error) {
      console.error("Erro ao cadastrar cliente:", error);
    }
  }

  
  async function handleDelete(id: string) {
    
    try {
      
      await api.delete("/customer", {
        params: {
          id: id
        }
      });

      
      setCustomers((allCustomers) => allCustomers.filter((customer) => customer.id !== id));

    } catch (error) {
      console.error("Erro ao deletar cliente:", error);
    }
  }

  return (
    <div className="w-full min-h-screen bg-stone-800 flex justify-center px-4">
      <main className="my-10 w-full md:max-w-2xl">
        <form className="flex flex-col my-6" onSubmit={handleSubmit}>
          <h1 className="text-4xl font-medium text-white mb-4">Clientes</h1>

          <label className="font-medium text-white mb-1">Nome:</label>
          <input
            className="w-full bg-white mb-5 p-2 rounded-2xl" 
            required
            type="text"
            placeholder=" Digite o seu nome completo"
            ref={nameRef}
          />

          <label className="font-medium text-white mb-1">Email:</label>
          <input
            className="w-full bg-white mb-5 p-2 rounded-2xl" 
            required
            type="email"
            placeholder=" Digite o seu email"
            ref={emailRef}
          />

          <input
            type="submit"
            value="Cadastrar"
            className="cursor-pointer w-full p-2 bg-gray-500 text-white rounded font-medium hover:bg-blue-600 transition-colors"
          />
        </form>

        <section className="flex flex-col gap-4">
          {customers.map((customer) => (
            <article
              key={customer.id}
              className="w-full bg-white rounded p-4 relative hover:scale-105 transition duration-200"
            >
              <p>
                <span className="font-medium">&ensp;Nome:</span> {customer.name}
              </p>
              <p>
                <span className="font-medium">&ensp;Email:</span>{" "}
                {customer.email}
              </p>
              <p>
                <span className="font-medium">&ensp;Status:</span>{" "}
                {customer.status ? "ATIVO" : "INATIVO"}
              </p>
              
              <button 
                onClick={() => handleDelete(customer.id)}
                className="bg-red-500 p-2 rounded hover:bg-red-700 w-7 h-7 transition-colors flex items-center justify-center absolute right-4 top-4"
              >
                <FiTrash size={18} color="#fff" />
              </button>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
