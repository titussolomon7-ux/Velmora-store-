import React, { useState } from "react";
import { Card, CardContent } from "./components/ui/card.jsx";
import { Button } from "./components/ui/button.jsx";
import { Input } from "./components/ui/input.jsx";

const WHATSAPP_NUMBER = "2347071986644";

const productsData = [
  { id: 1, name: "Velmora Chrono Watch", price: 25000, img: "https://images.unsplash.com/photo-1519741497674-611481863552" },
  { id: 2, name: "Signature Black Cap", price: 8000, img: "https://images.unsplash.com/photo-1521369909029-2afed882baee" },
  { id: 3, name: "Luxe Aviator Sunglasses", price: 15000, img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083" }
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [showCheckout, setShowCheckout] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", address: "" });

  const addToCart = (product) => setCart([...cart, product]);
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const filteredProducts = productsData.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleWhatsAppOrder = () => {
    const message = `Hello Velmora, I want to order:\n${cart
      .map((item) => `- ${item.name} (₦${item.price})`)
      .join("\n")}\nTotal: ₦${total}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div style={{minHeight:'100vh', background:'#000', color:'#fff', padding:20, fontFamily:'sans-serif'}}>
      <header style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:30}}>
        <div>
          <h1 style={{color:'#facc15'}}>VELMORA</h1>
          <p style={{color:'#aaa'}}>Luxury Watches, Caps & Eyewear</p>
        </div>
        <div style={{display:'flex', gap:10}}>
          <Input placeholder="Search..." value={search} onChange={(e)=>setSearch(e.target.value)} />
          <div onClick={()=>setShowCheckout(true)} style={{background:'#facc15', color:'#000', padding:'10px 14px', borderRadius:10, cursor:'pointer'}}>
            Cart ({cart.length})
          </div>
        </div>
      </header>

      {!showCheckout ? (
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(250px,1fr))', gap:20}}>
          {filteredProducts.map((product)=>(
            <Card key={product.id}>
              <img src={product.img} style={{width:'100%', height:200, objectFit:'cover'}} />
              <CardContent>
                <h3>{product.name}</h3>
                <p style={{color:'#aaa'}}>₦{product.price}</p>
                <Button onClick={()=>addToCart(product)} style={{width:'100%', marginTop:10, background:'#facc15'}}>
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div style={{maxWidth:500, margin:'auto', background:'#111', padding:20, borderRadius:16}}>
          <h2>Checkout</h2>
          {cart.map((item,i)=>(
            <div key={i} style={{display:'flex', justifyContent:'space-between'}}>
              <span>{item.name}</span>
              <span>₦{item.price}</span>
            </div>
          ))}
          <hr />
          <div style={{display:'flex', justifyContent:'space-between', fontWeight:'bold'}}>
            <span>Total</span>
            <span>₦{total}</span>
          </div>

          <div style={{marginTop:10}}>
            <Input placeholder="Full Name" onChange={(e)=>setForm({...form, name:e.target.value})} />
            <Input placeholder="Phone Number" onChange={(e)=>setForm({...form, phone:e.target.value})} />
            <Input placeholder="Address" onChange={(e)=>setForm({...form, address:e.target.value})} />
          </div>

          <Button style={{width:'100%', marginTop:10, background:'#2563eb'}}>Pay with Paystack</Button>
          <Button style={{width:'100%', marginTop:10, background:'#f59e0b'}}>Pay with Flutterwave</Button>
          <Button onClick={handleWhatsAppOrder} style={{width:'100%', marginTop:10, background:'#16a34a'}}>Order on WhatsApp</Button>
          <Button onClick={()=>setShowCheckout(false)} style={{width:'100%', marginTop:10}}>Back</Button>
        </div>
      )}
    </div>
  );
}