import { useState } from "react";
import Ticket from "./Ticket";
import "./Lottery.css";

function Lottery(){

  const [ticket,setTicket] = useState(generateTicket());

  function generateTicket(){
    return [
      Math.floor(Math.random()*10),
      Math.floor(Math.random()*10),
      Math.floor(Math.random()*10)
    ];
  }

  function getSum(arr){
    return arr.reduce((sum,num)=>sum+num,0);
  }

  function getNewTicket(){
    setTicket(generateTicket());
  }

  let isWinning = getSum(ticket) === 15;

  return(

    <div className="lottery-container">

      <h1>🎰 Lottery Game</h1>

      {isWinning && (
        <h2 className="win-msg">
          🎉 Congratulations! You Won!
        </h2>
      )}

      <Ticket ticket={ticket}/>

      <button onClick={getNewTicket}>
        Get New Ticket
      </button>

      <p className="sum">
        Digit Sum : {getSum(ticket)}
      </p>

    </div>

  )
}

export default Lottery;