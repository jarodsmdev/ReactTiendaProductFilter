import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ProductCard from './component/ProductCard.jsx'

  const productos = [
    { id: 1, name: "Auriculares Gamer", price: 1299, description: "Auriculares con micrófono para una experiencia inmersiva en juegos." },
    { id: 2, name: "Teclado Mecánico RGB", price: 2499, description: "Teclado con retroiluminación RGB y teclas mecánicas para mayor durabilidad." },
    { id: 3, name: "Mouse Óptico Gaming", price: 799, description: "Mouse ergonómico con sensor óptico para alta precisión." },
    { id: 4, name: "Monitor 24'' Full HD", price: 3499, description: "Pantalla de 24 pulgadas con resolución Full HD y tasa de refresco de 75Hz." },
    { id: 5, name: "Mochila para Laptop", price: 899, description: "Mochila resistente con compartimientos para laptop y accesorios." },
    { id: 6, name: "Webcam 1080p", price: 1199, description: "Webcam con calidad Full HD para videollamadas claras y nítidas." },
    { id: 7, name: "Bocinas Bluetooth", price: 1499, description: "Bocinas inalámbricas con sonido de alta calidad y conexión Bluetooth." },
    { id: 8, name: "Silla Gaming Ergonomica", price: 4599, description: "Silla con soporte lumbar ajustable y reposabrazos, ideal para largas sesiones de juego." },
    { id: 9, name: "Estabilizador de Voltaje", price: 1599, description: "Protege tus equipos de los picos de voltaje y cortes de energía." },
    { id: 10, name: "Disco Duro Externo 1TB", price: 1999, description: "Disco duro portátil con capacidad de 1TB y conectividad USB 3.0." },
    { id: 11, name: "Cargador Inalámbrico 15W", price: 499, description: "Cargador inalámbrico rápido para dispositivos compatibles con Qi." },
    { id: 12, name: "Ratón Vertical", price: 649, description: "Ratón ergonómico vertical para prevenir el síndrome del túnel carpiano." },
    { id: 13, name: "Auriculares In-Ear", price: 399, description: "Auriculares in-ear con cancelación de ruido y micrófono integrado." },
    { id: 14, name: "Cámara Deportiva 4K", price: 2499, description: "Cámara deportiva con grabación en 4K y resistencia al agua." },
    { id: 15, name: "Hub USB 3.0", price: 699, description: "Hub con 4 puertos USB 3.0 para expandir tu conectividad." },
    { id: 16, name: "Soporte para Laptop", price: 499, description: "Soporte ajustable para elevar tu laptop y mejorar la postura." },
    { id: 17, name: "Lámpara LED Escritorio", price: 799, description: "Lámpara de escritorio con luz regulable y puerto de carga USB." },
    { id: 18, name: "Teclado Inalámbrico", price: 1099, description: "Teclado inalámbrico compacto, ideal para trabajar o navegar." },
    { id: 19, name: "Micrófono USB", price: 999, description: "Micrófono USB de alta calidad para grabaciones y transmisiones en vivo." },
    { id: 20, name: "Hub para Tarjetas SD", price: 349, description: "Hub con lector de tarjetas SD, microSD, y puertos USB." },
    { id: 21, name: "Cable HDMI 2.0", price: 249, description: "Cable HDMI 2.0 de 1.5 metros para una transmisión de video 4K." }
  ];

function App() {
  const [count, setCount] = useState(0)

  const [precioFiltro, setPrecioFiltro] = useState(1000);
  const [productosFiltrados, setProductosFiltrados] = useState(productos);

  const handlePrecio = () => {
    const filtro = productos.filter((item) => item.price < precioFiltro)
    setProductosFiltrados(filtro)
  }

  const handleResetFiltro = () => {
    setProductosFiltrados(productos)
  }

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>

        <div className="app-container">
          <h2>Nuestros productos</h2>
          <input 
          type='number'
          min={0}
          max={999999}
          onChange={ (e) => setPrecioFiltro(e.target.value)}
          />
          
          <button onClick={handlePrecio}>Menores de {precioFiltro}</button>
          <button onClick={handleResetFiltro} style={{ marginLeft: '10px' }}>Mostrar todos</button>
          <div className="products-list">
            {
              productosFiltrados.length > 0 ? (
                productosFiltrados.map((item) => (
                  <ProductCard
                    key={item.id}
                    name={item.name}
                    price={item.price}
                    description={item.description}
                  />
                ))
              ) : (
                <p>No hay productos con ese filtro.</p>
              )
            }
          </div>
        </div>


        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
