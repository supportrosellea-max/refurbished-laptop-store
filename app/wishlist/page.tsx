"use client";

import { useEffect, useState } from "react";
import { Heart, ShoppingCart, Trash2, ArrowLeft, Laptop } from "lucide-react";

type Product={id:number;brand:string;model:string;cpu:string;ram:string;storage:string;screen:string;price:number;mrp:number;grade:string;warranty:string;image:string};
const products:Product[]=[
{id:1,brand:"Dell",model:"Latitude 5420",cpu:"Intel Core i5 11th Gen",ram:"8GB",storage:"256GB SSD",screen:'14" FHD',price:19999,mrp:35999,grade:"Grade A",warranty:"6 Months",image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700&q=85"},
{id:2,brand:"HP",model:"EliteBook 840 G6",cpu:"Intel Core i5 8th Gen",ram:"8GB",storage:"256GB SSD",screen:'14" FHD',price:17499,mrp:32999,grade:"Grade A",warranty:"6 Months",image:"https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=700&q=85"},
{id:3,brand:"Lenovo",model:"ThinkPad T480",cpu:"Intel Core i5 8th Gen",ram:"8GB",storage:"256GB SSD",screen:'14" FHD',price:16999,mrp:29999,grade:"Grade A",warranty:"6 Months",image:"https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=700&q=85"},
{id:4,brand:"Apple",model:"MacBook Air (2017)",cpu:"Intel Core i5",ram:"8GB",storage:"128GB SSD",screen:'13.3"',price:27999,mrp:49999,grade:"Grade B",warranty:"3 Months",image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=700&q=85"},
{id:5,brand:"Acer",model:"TravelMate P2",cpu:"Intel Core i5 10th Gen",ram:"8GB",storage:"512GB SSD",screen:'15.6" FHD',price:18999,mrp:31999,grade:"Grade A",warranty:"6 Months",image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700&q=85"},
{id:6,brand:"ASUS",model:"ExpertBook B1",cpu:"Intel Core i5 10th Gen",ram:"16GB",storage:"512GB SSD",screen:'14" FHD',price:22999,mrp:39999,grade:"Grade A",warranty:"6 Months",image:"https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=700&q=85"},
{id:7,brand:"Dell",model:"Latitude 7390",cpu:"Intel Core i5 8th Gen",ram:"8GB",storage:"256GB SSD",screen:'13.3" FHD',price:14999,mrp:26999,grade:"Grade B",warranty:"3 Months",image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700&q=85"},
{id:8,brand:"HP",model:"ProBook 440 G7",cpu:"Intel Core i5 10th Gen",ram:"16GB",storage:"512GB SSD",screen:'14" FHD',price:21999,mrp:37999,grade:"Grade A",warranty:"6 Months",image:"https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=700&q=85"}
];
const money=(n:number)=>"₹"+n.toLocaleString("en-IN");
export default function WishlistPage(){
 const [ids,setIds]=useState<number[]>([]);
 const [ready,setReady]=useState(false);
 useEffect(()=>{try{const saved=localStorage.getItem("relaptop-wishlist");if(saved)setIds(JSON.parse(saved));}catch{}setReady(true)},[]);
 const saved=products.filter(p=>ids.includes(p.id));
 const remove=(id:number)=>{const next=ids.filter(x=>x!==id);setIds(next);localStorage.setItem("relaptop-wishlist",JSON.stringify(next))};
 return <main className="wishlist-page"><header className="wishlist-header"><a href="/" className="wishlist-back"><ArrowLeft size={18}/> Back to Store</a><a className="wishlist-brand" href="/">▱ ReLaptop<sup>®</sup></a></header><div className="container wishlist-content"><div className="wishlist-title"><div><span className="wishlist-kicker"><Heart size={16}/> YOUR SAVED COLLECTION</span><h1>My Wishlist</h1><p>Keep your favourite refurbished laptops in one place.</p></div><span className="wishlist-count">{saved.length} {saved.length===1?"item":"items"}</span></div>{!ready?<div className="wishlist-empty">Loading your wishlist…</div>:saved.length===0?<div className="wishlist-empty"><Heart size={38}/><h2>Your wishlist is empty</h2><p>Tap the heart icon on any laptop to save it here.</p><a className="wishlist-shop" href="/">Explore Laptops</a></div>:<div className="wishlist-grid">{saved.map(p=><article className="wishlist-card" key={p.id}><img src={p.image} alt={p.brand+" "+p.model}/><div className="wishlist-info"><span className="tag">Refurbished</span><h2>{p.brand} {p.model}</h2><p>{p.cpu}<br/>{p.ram} RAM · {p.storage} · {p.screen}<br/>{p.grade} · {p.warranty} warranty</p><div className="wishlist-price"><strong>{money(p.price)}</strong><del>{money(p.mrp)}</del></div><div className="wishlist-actions"><button onClick={()=>remove(p.id)} className="wishlist-remove"><Trash2 size={15}/> Remove</button><a href="/#laptops" className="wishlist-cart"><ShoppingCart size={15}/> View Laptop</a></div></div></article>)}</div>}</div><nav className="mobilemenu"><a href="/"><span><Laptop size={19}/></span>Home</a><a href="/#laptops"><span><Laptop size={19}/></span>Laptops</a><a href="/#deals"><span>⌁</span>Deals</a><a href="/wishlist"><span><Heart size={19}/></span>Wishlist</a><a href="/#footer"><span>☏</span>Support</a></nav></main>;
}