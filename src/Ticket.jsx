function Ticket({ticket}){

  return(

    <div className="ticket">

      {ticket.map((num,index)=>(
        <span className="digit" key={index}>
          {num}
        </span>
      ))}

    </div>

  )

}

export default Ticket;