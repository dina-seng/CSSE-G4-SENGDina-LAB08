import React from "react";

export default function StuffForm({onAddStuff}) { 

  const [stuff, setStuff] = React.useState(''); 
  const [price, setPrice] = React.useState(0); 
 
  const handleSubmit = (e) => {
    e.preventDefault(); 
    onAddStuff({name: stuff, price: price}); 
    setStuff(''); 
    setPrice(0); 
  }

  return (
    <form className="stuff-form" onSubmit={handleSubmit}>
      <p>Stuff name</p>
      <input type="search" placeholder="Banana" value={stuff} onChange={(e) => setStuff(e.target.value)} />

      <p>Stuff price</p>
      <input type="search" placeholder="15" value={price} onChange={(e) => setPrice(Number(e.target.value))}/>

      <button>Add Stuff</button>
    </form>
  );
}
