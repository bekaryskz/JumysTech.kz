// import React from 'react';
// import axios from "axios";
// import {useState} from 'react'
// function GeminiConsultant() {
//  const[userInput, setUserInput]  = useState('')
//   const[answer, setAnswer] =  useState([])
//  function ask(){
//     axios.post(
// `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyAtOX-Yvymqz8ogViLD1EyzdqLPK85W3wQ`,
//   {
//     contents: [{ parts: [{ text: userInput + "маған тек вакансия жайлы ақпарат керек" }] }]
//   },
//   {
//     headers: { 'Content-Type': 'application/json' }
//   }
// )
// .then(response=> {
//     setAnswer([...answer, {answer: response.data.candidates?.[0]?.content?.parts?.[0]?.text, question: userInput}])
//     console.log(response.data)
// })
//  }

//   return (
//     <div>
//         <input type="text" onChange={(e)=> setUserInput(e.target.value)}/>
//         <button onClick={ask}>ask</button>
//     {
//         answer.map(n=>{

//             return(
//                 <div>
//                      <p><b>Сұрақ: </b>{n.question}</p>
//                      <p><b>Жауап: </b>{n.answer}</p>
//                 </div>
 
//             )
          
//         })
//     }
//     </div>
//   );
// }

// export default GeminiConsultant;
import React, { useState } from "react";
import axios from "axios";

import './GeminiConsultant.css';

function GeminiConsultant() {
  const [userInput, setUserInput] = useState("");
  const [answer, setAnswer] = useState([]);

  const ask = () => {
    if (!userInput.trim()) return;

    axios
      .post(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyAtOX-Yvymqz8ogViLD1EyzdqLPK85W3wQ",
        {
          contents: [
            {
              parts: [
                {
                  text: userInput + "\nМаған тек вакансиялар жайлы және програмироване тұралы ғана ақпарат бер басқа сұрақтарға сұрақ қойғанда тек програмирование және вакансия жайлы ақпарат берем де .",
                },
              ],
            },
          ],
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      )
      .then((response) => {
        setAnswer([
          ...answer,
          {
            answer:
              response.data.candidates?.[0]?.content?.parts?.[0]?.text || "Жауап табылмады.",
            question: userInput,
          },
        ]);
        setUserInput("");
      })
      .catch((error) => {
        console.error("Қате:", error);
        alert("Gemini API сұранысы сәтсіз болды.");
      });
  };

  return (
    <div className="gemini-container">
      <h2>🤖 JumysTech AI-вакансия кеңесшісі</h2>
      <div className="input-area">
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="Мысалы: Алматыда junior frontend вакансия бар ма?"
        />
        <button onClick={ask}>Сұрау</button>
      </div>

      <div className="qa-list">
        {answer.map((n, i) => (
          <div key={i} className="qa-card">
            <p><b>Сұрақ:</b> {n.question}</p>
            <p><b>Жауап:</b> {n.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GeminiConsultant;